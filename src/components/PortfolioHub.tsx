"use client";

import { useEffect, useMemo, useState } from "react";
import {
  STATUS_META,
  fetchGitHubPortfolioClient,
  type GitHubPortfolioData,
} from "@/lib/github";
import {
  siteConfig,
  type ProjectStatus,
  type ShowcaseProject,
} from "@/config/site";
import { ZapWrapCard } from "./ZapWrapCard";
import { ZeloCard } from "./ZeloCard";
import { DeLimaCard } from "./DeLimaCard";
import { ClipStickCard } from "./ClipStickCard";
import { ProjectPreviewModal } from "./ProjectPreviewModal";
import { ProjectStoryModal } from "./ProjectStoryModal";
import { ArchitecturePage } from "./ArchitecturePage";
import { EbooksPage } from "./EbooksPage";

type CategoryFilter = "all" | "app" | "technical";
type PortfolioPage = "home" | "architecture" | "ebooks";

interface PortfolioItem {
  id: string;
  name: string;
  kind: "app" | "technical";
  isPrivate: boolean;
  description: string;
  status: ProjectStatus;
  statusLabel?: string;
  language: string;
  stackTags: string[];
  liveUrl?: string;
  publicRepoUrl?: string;
  why: string;
  challenge: string;
  nextStep: string;
  showcase: ShowcaseProject;
}

function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function PortfolioHub() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Dados públicos do perfil GitHub (apenas avatar/perfil, com cache de 30min)
  const [githubData, setGithubData] = useState<GitHubPortfolioData | null>(
    null
  );

  // Navegação por páginas distintas (Apps Hub | Arquitetura SPC -> DeLima | E-books) e filtros
  const [activePage, setActivePage] = useState<PortfolioPage>("home");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState<string>(
    siteConfig.showcaseProjects[0]?.id ?? "zapwrap"
  );
  const [tilePage, setTilePage] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);

  // Modais internos (Preview Visual do Projeto + História + Contato)
  const [previewProject, setPreviewProject] = useState<PortfolioItem | null>(
    null
  );
  const [storyProject, setStoryProject] = useState<PortfolioItem | null>(null);
  const [showContactModal, setShowContactModal] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("hub_platinum_theme");
      const next = saved === "light" || saved === "dark" ? saved : "dark";
      setTheme(next);
      document.documentElement.dataset.t = next;
    } catch {
      document.documentElement.dataset.t = "dark";
    }

    void fetchGitHubPortfolioClient(siteConfig.githubUsername)
      .then((res) => setGithubData(res))
      .catch(() => {
        // Silencioso: o portfólio funciona 100% mesmo sem resposta do GitHub
      });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewProject(null);
        setStoryProject(null);
        setShowContactModal(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.t = next;
    try {
      localStorage.setItem("hub_platinum_theme", next);
    } catch {
      // ignora
    }
  }

  // Lista curada do portfólio (sem expor links de repositórios privados)
  const allProjects = useMemo<PortfolioItem[]>(() => {
    return siteConfig.showcaseProjects.map((sp) => ({
      id: sp.id,
      name: sp.name,
      kind: sp.kind,
      isPrivate: sp.isPrivate ?? true,
      description: sp.description,
      status: sp.status,
      statusLabel: sp.statusLabel,
      language: sp.language,
      stackTags: sp.stackTags,
      liveUrl: sp.liveUrl,
      publicRepoUrl: sp.publicRepoUrl,
      why: sp.why,
      challenge: sp.challenge,
      nextStep: sp.nextStep,
      showcase: sp,
    }));
  }, []);

  // Rotação automática dos cards do hero a cada 6s (pausa no hover, busca ou modal aberto)
  useEffect(() => {
    if (
      isHeroPaused ||
      previewProject ||
      storyProject ||
      showContactModal ||
      search.trim().length > 0 ||
      allProjects.length <= 1
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setActiveId((current) => {
        const idx = allProjects.findIndex((p) => p.id === current);
        const nextIdx = idx >= 0 ? (idx + 1) % allProjects.length : 0;
        return allProjects[nextIdx]?.id ?? current;
      });
    }, 6000);

    return () => window.clearInterval(id);
  }, [
    isHeroPaused,
    previewProject,
    storyProject,
    showContactModal,
    search,
    allProjects,
    activeId,
  ]);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allProjects.filter((p) => {
      if (category !== "all" && p.kind !== category) return false;
      if (q) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.stackTags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [allProjects, category, search]);

  const activeProject =
    allProjects.find((p) => p.id === activeId) ??
    filteredProjects[0] ??
    allProjects[0];

  const activeShowcase = activeProject?.showcase;

  const TILES_PER_PAGE = 3;
  const totalTilePages = Math.max(
    1,
    Math.ceil(filteredProjects.length / TILES_PER_PAGE)
  );
  const safeTilePage = Math.min(tilePage, totalTilePages - 1);
  const visibleTiles = filteredProjects.slice(
    safeTilePage * TILES_PER_PAGE,
    safeTilePage * TILES_PER_PAGE + TILES_PER_PAGE
  );

  const appCount = allProjects.filter((p) => p.kind === "app").length;
  const techCount = allProjects.filter((p) => p.kind === "technical").length;
  const liveCount = allProjects.filter((p) => p.status === "funciona").length;

  function renderProjectIcon(project: PortfolioItem, sizeClass = "h-10 w-10") {
    if (project.showcase.iconSrc) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.showcase.iconSrc}
          alt={`Ícone ${project.name}`}
          className={`${sizeClass} shrink-0 rounded-xl object-cover shadow-md`}
        />
      );
    }

    return (
      <div
        className={`${sizeClass} flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-950 text-xs font-bold text-white shadow-md`}
      >
        {project.kind === "technical"
          ? "⌘"
          : project.name.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <div className="hub-shell">
      {/* 1. SIDEBAR ESQUERDA (Visitante) */}
      <aside className="hub-rail flex shrink-0 flex-row items-center justify-between px-3 py-2.5 lg:w-[66px] lg:flex-col lg:px-0 lg:py-4">
        <button
          type="button"
          onClick={() => {
            setActivePage("home");
            setCategory("all");
            setSearch("");
            setTilePage(0);
          }}
          title="Portfólio — Início"
          className="flex h-10 w-10 items-center justify-center rounded-2xl text-base font-extrabold tracking-tighter text-[var(--fg)] transition hover:bg-white/10 cursor-pointer"
        >
          {siteConfig.brand}
        </button>

        <nav className="flex flex-row items-center gap-2 lg:flex-col lg:gap-3">
          {(
            [
              { id: "home", icon: "⌂", label: "Apps & PWAs" },
              { id: "architecture", icon: "⌘", label: "Arquitetura · SPC → DeLima" },
              { id: "ebooks", icon: "▤", label: "E-books & Materiais" },
            ] as const
          ).map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={item.label}
                onClick={() => {
                  setActivePage(item.id);
                  setTilePage(0);
                }}
                className={`flex h-10 w-10 items-center justify-center rounded-2xl text-base transition cursor-pointer ${
                  active
                    ? "hub-accent-btn shadow-[0_6px_18px_rgba(0,0,0,0.28)]"
                    : "text-[var(--muted)] hover:bg-white/10 hover:text-[var(--fg)]"
                }`}
              >
                {item.icon}
              </button>
            );
          })}

          <button
            type="button"
            title={
              theme === "dark"
                ? "Mudar para Platinum Claro"
                : "Mudar para Obsidian Platinum"
            }
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-2xl text-base text-[var(--muted)] transition hover:bg-white/10 hover:text-[var(--fg)] cursor-pointer"
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </nav>

        {/* Botão Contato para visitantes */}
        <button
          type="button"
          onClick={() => setShowContactModal(true)}
          title="Entrar em contato"
          className="flex h-10 w-10 items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-white/5 text-base font-medium text-[var(--fg)] transition hover:bg-white/15 cursor-pointer"
        >
          ✉
        </button>
      </aside>

      {/* 2. ÁREA PRINCIPAL */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3 lg:gap-[clamp(10px,1vw,16px)]">
        {/* TOPBAR VOLTADA PARA VISITANTES */}
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="m-0 text-base font-extrabold uppercase tracking-wide text-[var(--fg)] sm:text-lg">
              {siteConfig.ownerName}
            </h1>
            <span className="text-xs text-[var(--muted)] sm:text-sm">
              · {siteConfig.roleSubtitle}
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-2.5 py-0.5 text-[11px] text-[var(--fg-soft)] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {siteConfig.availabilityText}
            </span>
          </div>

          <div className="flex flex-1 flex-wrap items-center justify-end gap-2 sm:flex-initial">
            {/* Seletor visual de páginas/módulos */}
            <div className="hub-pill inline-flex items-center p-0.5 text-[11px]">
              {(
                [
                  { id: "home", label: "Apps" },
                  { id: "architecture", label: "Arquitetura" },
                  { id: "ebooks", label: "E-books" },
                ] as const
              ).map((tab) => {
                const isTab = activePage === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActivePage(tab.id)}
                    className={`rounded-full px-2.5 py-1 font-semibold transition cursor-pointer ${
                      isTab
                        ? "hub-accent-btn shadow"
                        : "text-[var(--muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activePage === "home" && (
              <div className="hub-pill relative flex w-full max-w-[220px] items-center px-3 py-1.5 sm:w-[190px]">
                <span className="mr-2 text-xs text-[var(--muted)]">⌕</span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setTilePage(0);
                  }}
                  placeholder="Buscar projeto..."
                  aria-label="Buscar projeto ou stack"
                  className="w-full bg-transparent text-xs text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="ml-1 text-xs text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowContactModal(true)}
              className="hub-accent-btn shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold shadow transition hover:opacity-90 cursor-pointer"
            >
              Contato
            </button>
          </div>
        </header>

        {/* PÁGINAS DISTINTAS: ARQUITETURA | E-BOOKS | APPS HUB */}
        {activePage === "architecture" ? (
          <ArchitecturePage
            onOpenDeLimaPreview={() => {
              const dl = allProjects.find((p) => p.id === "delima-analytics");
              if (dl) setPreviewProject(dl);
            }}
            onOpenSpcDetails={() => {
              const spc = allProjects.find((p) => p.id === "spc");
              if (spc) setPreviewProject(spc);
            }}
            onOpenDeLimaStory={() => {
              const dl = allProjects.find((p) => p.id === "delima-analytics");
              if (dl) setStoryProject(dl);
            }}
          />
        ) : activePage === "ebooks" ? (
          <EbooksPage
            ebooks={siteConfig.ebooks}
            onOpenContact={() => setShowContactModal(true)}
          />
        ) : (
        /* CORPO PRINCIPAL EM 2 COLUNAS (APPS & PWAS) */
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-[clamp(10px,1.1vw,18px)]">
          {/* COLUNA ESQUERDA */}
          <div className="grid min-h-0 min-w-0 grid-rows-[auto_auto_auto] gap-3 lg:grid-rows-[minmax(0,1.45fr)_minmax(0,1.05fr)_minmax(0,0.62fr)] lg:gap-[clamp(10px,1vw,14px)]">
            {/* A) BANNER SHOWCASE PRINCIPAL */}
            <div
              className="flex min-h-0 min-w-0 flex-col"
              onMouseEnter={() => setIsHeroPaused(true)}
              onMouseLeave={() => setIsHeroPaused(false)}
            >
            {activeProject?.id === "delima-analytics" ? (
              <DeLimaCard
                onOpenPreview={() => setPreviewProject(activeProject)}
                onOpenStory={() => setStoryProject(activeProject)}
                navItems={allProjects.map((p) => ({
                  id: p.id,
                  name: p.name,
                }))}
                activeId={activeProject.id}
                onSelect={(id) => setActiveId(id)}
              />
            ) : activeProject?.id === "zapwrap" ? (
              <ZapWrapCard
                onOpenDetails={() => setPreviewProject(activeProject)}
                onOpenStory={() => setStoryProject(activeProject)}
                navItems={allProjects.map((p) => ({
                  id: p.id,
                  name: p.name,
                }))}
                activeId={activeProject.id}
                onSelect={(id) => setActiveId(id)}
              />
            ) : activeProject?.id === "zelo-app" ? (
              <ZeloCard
                onOpenPreview={() => setPreviewProject(activeProject)}
                onOpenStory={() => setStoryProject(activeProject)}
                navItems={allProjects.map((p) => ({
                  id: p.id,
                  name: p.name,
                }))}
                activeId={activeProject.id}
                onSelect={(id) => setActiveId(id)}
              />
            ) : activeProject?.id === "clipstick" ? (
              <ClipStickCard
                onOpenPreview={() => setPreviewProject(activeProject)}
                onOpenStory={() => setStoryProject(activeProject)}
                navItems={allProjects.map((p) => ({
                  id: p.id,
                  name: p.name,
                }))}
                activeId={activeProject.id}
                onSelect={(id) => setActiveId(id)}
              />
            ) : activeProject?.kind === "technical" ? (
              /* MÓDULO TÉCNICO MONOCROMÁTICO PLATINUM (SPC SCRAPER) */
              <div className="zl-stage-wrap">
                <div className="zl-nav-dots">
                  {allProjects.map((item) => {
                    const isCurrent = item.id === activeProject.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Selecionar ${item.name}`}
                        onClick={() => setActiveId(item.id)}
                        className="h-1.5 rounded-full border-0 transition-all cursor-pointer"
                        style={{
                          width: isCurrent ? "24px" : "10px",
                          background: isCurrent
                            ? "#ffffff"
                            : "rgba(255,255,255,0.35)",
                        }}
                      />
                    );
                  })}
                </div>
                <section className="tech-blueprint flex min-h-0 flex-1 flex-col justify-between overflow-hidden rounded-[24px] border border-white/12 p-5 text-white">
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-tech rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-zinc-100">
                        {activeShowcase.badge}
                      </span>
                      {activeShowcase.platforms.map((p) => (
                        <span
                          key={p}
                          className="font-tech rounded-lg border border-zinc-700 bg-zinc-900/90 px-2 py-0.5 text-[10px] text-zinc-300"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                <div className="relative z-10 my-auto flex flex-col gap-3 py-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="max-w-[54%] space-y-1.5">
                    <h2 className="font-tech m-0 text-[clamp(22px,2.3vw,32px)] font-medium tracking-tight text-white">
                      {activeProject.name}
                    </h2>
                    <p className="m-0 line-clamp-3 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
                      {activeProject.description}
                    </p>
                  </div>

                  {activeShowcase.pipelineSteps && (
                    <div className="font-tech w-full rounded-2xl border border-white/12 bg-black/65 p-3 backdrop-blur-md sm:w-[44%]">
                      <div className="mb-2 flex items-center justify-between border-b border-zinc-800 pb-1.5 text-[10px]">
                        <span className="truncate text-zinc-200">
                          {activeShowcase.terminalCommand}
                        </span>
                        <span className="flex items-center gap-1 text-zinc-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                          CRON
                        </span>
                      </div>
                      <div className="space-y-1.5 text-[11px]">
                        {activeShowcase.pipelineSteps.map((step) => (
                          <div
                            key={step.label}
                            className="flex items-center justify-between gap-2"
                          >
                            <span className="text-zinc-500">{step.label}</span>
                            <span className="truncate text-zinc-100">
                              {step.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {activeShowcase.chips.map((c) => (
                      <span
                        key={c}
                        className="font-tech rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1 text-[10px] text-zinc-200"
                      >
                        {c}
                      </span>
                    ))}
                    <button
                      type="button"
                      onClick={() => setPreviewProject(activeProject)}
                      className="rounded-full bg-gradient-to-r from-white to-zinc-300 px-3.5 py-1.5 text-xs font-bold text-zinc-950 transition hover:brightness-105 cursor-pointer"
                    >
                      Ver arquitetura ↗
                    </button>
                  </div>

                  <span className="font-tech text-[10px] text-zinc-400">
                    🔒 Projeto privado
                  </span>
                </div>
              </section>
              </div>
            ) : (
              /* MÓDULO PLATINUM PADRÃO (ClipStick, Zelo) */
              <section className="relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950 p-5 text-white lg:min-h-0">
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-gradient-to-r from-white to-zinc-300 px-3 py-1 text-xs font-bold text-zinc-950">
                      {activeShowcase.badge}
                    </span>
                    {activeShowcase.platforms.map((p) => (
                      <span
                        key={p}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/50 text-[9px] font-bold text-zinc-200"
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {allProjects.map((item) => {
                      const isCurrent = item.id === activeProject.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-label={`Selecionar ${item.name}`}
                          onClick={() => setActiveId(item.id)}
                          className="h-1.5 rounded-full border-0 transition-all cursor-pointer"
                          style={{
                            width: isCurrent ? "22px" : "9px",
                            background: isCurrent
                              ? "#ffffff"
                              : "rgba(255,255,255,0.35)",
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="relative z-10 my-auto flex items-center justify-between gap-4 py-2">
                  <div className="max-w-[68%] space-y-1.5">
                    <h2 className="m-0 text-[clamp(24px,2.8vw,38px)] font-extrabold tracking-tight text-white">
                      {activeProject.name}
                    </h2>
                    <p className="m-0 line-clamp-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      {activeProject.description}
                    </p>
                  </div>

                  {activeProject.showcase.iconSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={activeProject.showcase.iconSrc}
                      alt={`Ícone ${activeProject.name}`}
                      className="h-24 w-24 shrink-0 rounded-3xl border border-white/15 object-cover shadow-2xl"
                    />
                  ) : (
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-white/15 bg-gradient-to-br from-zinc-700/60 to-zinc-950/90 text-3xl font-extrabold text-white shadow-2xl">
                      {activeProject.name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewProject(activeProject)}
                      className="rounded-full bg-gradient-to-r from-white to-zinc-300 px-4 py-1.5 text-xs font-bold text-zinc-950 shadow-md transition hover:brightness-105 cursor-pointer"
                    >
                      {activeShowcase.pillText} ↗
                    </button>
                    <button
                      type="button"
                      onClick={() => setStoryProject(activeProject)}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-zinc-200 transition hover:border-white/35 hover:text-white cursor-pointer"
                    >
                      História
                    </button>
                  </div>

                  <span className="font-tech text-[10px] text-zinc-400">
                    Início {activeShowcase.startedAt}
                  </span>
                </div>
              </section>
            )}
            </div>

            {/* B) FAIXA "PROJETOS & SISTEMAS" */}
            <section className="flex min-h-0 flex-col gap-2">
              <div className="flex shrink-0 items-center justify-between">
                <h2 className="m-0 text-sm font-bold tracking-tight text-[var(--fg)] sm:text-base">
                  Projetos & Sistemas
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--muted)]">
                    {filteredProjects.length}{" "}
                    {filteredProjects.length === 1 ? "item" : "itens"}
                  </span>
                  {totalTilePages > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setTilePage((p) => (p + 1) % totalTilePages)
                      }
                      className="hub-accent-btn flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold shadow transition hover:scale-105 cursor-pointer"
                      title="Ver próximos projetos"
                    >
                      ›
                    </button>
                  )}
                </div>
              </div>

              <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-3">
                {visibleTiles.map((project) => {
                  const isActive = project.id === activeProject?.id;
                  const isTech = project.kind === "technical";
                  const meta = STATUS_META[project.status];

                  return (
                    <button
                      key={project.id}
                      type="button"
                      data-active={isActive}
                      onClick={() => {
                        if (isActive) {
                          setPreviewProject(project);
                        } else {
                          setActiveId(project.id);
                        }
                      }}
                      className="game-tile relative flex min-h-[125px] flex-col justify-between overflow-hidden rounded-[22px] p-3.5 text-left lg:min-h-0 cursor-pointer"
                    >
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        {project.showcase.iconSrc ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={project.showcase.iconSrc}
                            alt={`Ícone ${project.name}`}
                            className="h-8 w-8 rounded-xl object-cover shadow"
                          />
                        ) : (
                          <span className="hub-accent-btn flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold shadow">
                            {isTech ? "⌘" : "▶"}
                          </span>
                        )}

                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-2 py-0.5 text-[10px] font-medium text-[var(--fg-soft)]">
                          <span
                            className="mr-1 inline-block h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: meta.color }}
                          />
                          {project.statusLabel ?? meta.label}
                        </span>
                      </div>

                      <div className="relative z-10 mt-auto space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="m-0 truncate text-sm font-bold text-[var(--fg)]">
                            {project.name}
                          </h3>
                          <span className="font-tech shrink-0 text-[9.5px] text-[var(--muted)]">
                            {project.showcase.startedAt}
                          </span>
                        </div>
                        <p className="m-0 line-clamp-2 text-[11px] leading-snug text-[var(--muted)]">
                          {project.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* C) FAIXA INFERIOR HORIZONTAL */}
            <section className="flex min-h-0 min-w-0 flex-col gap-1.5">
              <div className="flex shrink-0 items-center justify-between">
                <h2 className="m-0 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  Em foco
                </h2>
                <span className="font-tech text-[11px] text-[var(--muted)]">
                  Preview visual direto no portfólio
                </span>
              </div>

              {activeProject && (
                <div
                  className="relative flex min-h-[68px] min-w-0 flex-1 items-center justify-between gap-3 overflow-hidden rounded-[20px] border border-[var(--border-subtle)] px-4 py-2.5 lg:min-h-0"
                  style={{ background: "var(--bar-bg)" }}
                >
                  <div className="flex min-w-0 shrink items-center gap-3">
                    {renderProjectIcon(activeProject, "h-11 w-11")}
                    <div className="min-w-0">
                      <p className="m-0 truncate text-sm font-bold text-[var(--fg)]">
                        {activeProject.name}
                      </p>
                      <span className="mt-0.5 inline-block max-w-full truncate rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-2.5 py-0.5 text-[10px] text-[var(--muted)]">
                        {activeProject.kind === "technical"
                          ? "Sistema Técnico · Pipeline"
                          : "App / PWA"}{" "}
                        · {activeProject.language} · Início {activeProject.showcase.startedAt}
                      </span>
                    </div>
                  </div>

                  <div className="hidden min-w-0 flex-1 flex-col overflow-hidden text-right sm:flex">
                    <span className="truncate text-xs font-semibold text-[var(--fg)]">
                      {activeProject.stackTags.slice(0, 3).join(" · ")}
                    </span>
                    <span className="truncate text-[11px] text-[var(--muted)]">
                      {activeProject.nextStep}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setStoryProject(activeProject)}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-3 py-2 text-xs font-semibold text-[var(--fg)] transition hover:border-[var(--border-strong)] cursor-pointer"
                    >
                      História
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewProject(activeProject)}
                      className="hub-accent-btn shrink-0 rounded-full px-3.5 py-2 text-xs font-bold shadow transition hover:scale-105 cursor-pointer"
                    >
                      Preview ↗
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* COLUNA DIREITA INTERNA */}
          <div className="grid min-h-0 min-w-0 grid-rows-[auto_auto] gap-3 lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-[clamp(10px,1vw,14px)]">
            {/* 1. DOCK RÁPIDO — SOMENTE ÍCONES DOS PROJETOS */}
            <section className="hub-card flex shrink-0 flex-col gap-3 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="m-0 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  Acesso rápido
                </h2>
                <button
                  type="button"
                  onClick={() => setActivePage("architecture")}
                  className="font-tech text-[10.5px] text-[var(--muted)] transition hover:text-[var(--fg)] cursor-pointer"
                >
                  Diagrama SPC → DeLima
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {allProjects.map((project) => {
                  const isSelected = project.id === activeProject?.id;
                  const meta = STATUS_META[project.status];
                  return (
                    <button
                      key={project.id}
                      type="button"
                      title={`${project.name} · Início ${project.showcase.startedAt}`}
                      aria-label={project.name}
                      onClick={() => setActiveId(project.id)}
                      className={`group relative flex aspect-square items-center justify-center rounded-2xl border p-1.5 transition cursor-pointer ${
                        isSelected
                          ? "border-[var(--border-strong)] bg-white/12 shadow-[0_8px_22px_rgba(0,0,0,0.45)] scale-[1.04]"
                          : "border-[var(--border-subtle)] bg-[var(--pill-bg)] hover:border-[var(--border-strong)] hover:scale-[1.03]"
                      }`}
                    >
                      {renderProjectIcon(project, "h-full w-full")}
                      <span
                        className="absolute right-1 bottom-1 h-2 w-2 rounded-full ring-2 ring-black/80"
                        style={{ backgroundColor: meta.color }}
                      />
                    </button>
                  );
                })}
              </div>

              {activeProject && (
                <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2 text-[11px]">
                  <span className="truncate font-semibold text-[var(--fg)]">
                    {activeProject.name}
                  </span>
                  <span className="font-tech shrink-0 text-[10px] text-[var(--muted)]">
                    Início {activeProject.showcase.startedAt}
                  </span>
                </div>
              )}
            </section>

            {/* 2. CARD "VISÃO GERAL" (Orb Platinum Metálico) */}
            <section className="flex min-h-0 flex-col gap-2">
              <div className="flex shrink-0 items-center justify-between">
                <h2 className="m-0 text-sm font-bold tracking-tight text-[var(--fg)] sm:text-base">
                  Visão geral
                </h2>
                <button
                  type="button"
                  onClick={() => setShowContactModal(true)}
                  className="text-xs text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                >
                  Contato →
                </button>
              </div>

              <div className="hub-card flex min-h-0 flex-1 flex-col items-center justify-between p-4">
                <div className="stat-orb-wrap my-auto">
                  <div className="stat-orb-ring" />
                  <div className="stat-orb-ring-2" />
                  <div className="stat-orb-core">
                    <span className="text-[10px] text-[var(--muted)]">
                      Portfólio
                    </span>
                    <span className="text-lg font-extrabold tracking-tight text-[var(--fg)] sm:text-xl">
                      {allProjects.length} projetos
                    </span>
                  </div>
                </div>

                <div className="grid w-full grid-cols-3 gap-2 pt-2 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-white to-zinc-300 text-xs font-bold text-zinc-950 shadow">
                      ◈
                    </span>
                    <span className="text-xs font-bold text-[var(--fg)]">
                      {appCount} Apps
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-zinc-400 to-zinc-600 text-xs font-bold text-white shadow">
                      ⌘
                    </span>
                    <span className="text-xs font-bold text-[var(--fg)]">
                      {techCount} Tech
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-gradient-to-br from-zinc-800 to-black text-xs font-bold text-white shadow">
                      ★
                    </span>
                    <span className="text-xs font-bold text-[var(--fg)]">
                      {liveCount} Ativos
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
        )}
      </div>

      {/* 3. RAIL DIREITA */}
      <aside className="hub-rail hidden shrink-0 flex-col items-center justify-between py-4 lg:flex lg:w-[66px]">
        <button
          type="button"
          onClick={() => setShowContactModal(true)}
          title={`Sobre ${siteConfig.ownerName}`}
          className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-[var(--border-strong)] bg-[var(--panel-solid)] cursor-pointer"
        >
          {githubData?.user.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={githubData.user.avatar_url}
              alt={siteConfig.ownerName}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-xs font-bold">
              BS
            </span>
          )}
        </button>

        <div className="flex flex-col items-center gap-3">
          {allProjects.slice(0, 4).map((p) => {
            const isActive = p.id === activeProject?.id;
            return (
              <button
                key={p.id}
                type="button"
                title={p.name}
                onClick={() => setActiveId(p.id)}
                className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border text-xs font-bold text-white transition cursor-pointer ${
                  isActive
                    ? "border-white ring-2 ring-white/50"
                    : "border-white/15 opacity-75 hover:opacity-100"
                }`}
              >
                {p.showcase.iconSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.showcase.iconSrc}
                    alt={p.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-600 to-zinc-950">
                    {p.kind === "technical"
                      ? "⌘"
                      : p.name.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div
          title="Projetos no portfólio"
          className="font-tech flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] text-[11px] font-bold text-[var(--fg)]"
        >
          {allProjects.length}
        </div>
      </aside>

      {/* MODAL DE HISTÓRIA DO PROJETO (Por que criei / Por que parei) */}
      {storyProject && (
        <ProjectStoryModal
          project={storyProject}
          onClose={() => setStoryProject(null)}
          onOpenPreview={() => setPreviewProject(storyProject)}
        />
      )}

      {/* MODAL DE CONTATO (para visitantes) */}
      {showContactModal && (
        <div
          className="hub-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowContactModal(false)}
        >
          <div className="hub-modal" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-tech m-0 text-[11px] uppercase text-[var(--muted)]">
                  Contato
                </p>
                <h2 className="mt-1 m-0 text-xl font-extrabold text-[var(--fg)]">
                  Vamos conversar
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowContactModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-sm text-[var(--fg)] cursor-pointer"
              >
                ×
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-soft)]">
              Desenvolvo aplicativos web, PWAs e automações técnicas sob medida.
              Fique à vontade para entrar em contato pelos canais abaixo.
            </p>

            <div className="mt-5 flex flex-col gap-2">
              {siteConfig.contact.github && (
                <a
                  href={siteConfig.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hub-accent-btn rounded-full py-2.5 text-center text-xs font-bold"
                >
                  GitHub (@{siteConfig.githubUsername}) ↗
                </a>
              )}
              {siteConfig.contact.linkedin && (
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[var(--border-strong)] py-2.5 text-center text-xs font-semibold text-[var(--fg)]"
                >
                  LinkedIn ↗
                </a>
              )}
              {siteConfig.contact.email && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="rounded-full border border-[var(--border-strong)] py-2.5 text-center text-xs font-semibold text-[var(--fg)]"
                >
                  {siteConfig.contact.email}
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE PREVIEW INTERATIVO (ZapWrap, Zelo, SPC — 100% interno) */}
      {previewProject && (
        <ProjectPreviewModal
          project={previewProject}
          onClose={() => setPreviewProject(null)}
        />
      )}
    </div>
  );
}
