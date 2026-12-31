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
import { ClubPenguinCard } from "./ClubPenguinCard";
import { AnimeVerseCard } from "./AnimeVerseCard";
import { DiscordProfileCard } from "./DiscordProfileCard";
import { SpotifyMiniPlayer } from "./SpotifyMiniPlayer";
import { NightlineBanner } from "./NightlineBanner";
import { NightlineGamePage } from "./NightlineGamePage";
import { BrandLogo } from "./BrandLogo";
import { ProjectPreviewModal } from "./ProjectPreviewModal";
import { ProjectStoryModal } from "./ProjectStoryModal";
import { ArchitecturePage } from "./ArchitecturePage";
import { EbooksPage } from "./EbooksPage";

type CategoryFilter = "all" | "app" | "technical";
type PortfolioPage = "home" | "architecture" | "ebooks" | "game";
type ThemeId = "dark" | "light" | "pixel-1" | "pixel-2" | "pixel-3" | "pixel-4";
type ThemeMode = "auto" | ThemeId;

function getThemeByLocalHour(hour: number): ThemeId {
  if (hour >= 6 && hour < 16) return "pixel-1"; // Manhã e Dia (06h–15h59)
  if (hour >= 16 && hour < 19) return "pixel-2"; // Fim de Tarde / Pôr do Sol (16h–18h59)
  if (hour >= 19 && hour < 22) return "pixel-4"; // Anoitecer / Aurora (19h–21h59)
  return "pixel-3"; // Noite / Madrugada (22h–05h59)
}

const THEME_OPTIONS: {
  id: ThemeId;
  label: string;
  desc: string;
  swatch?: string;
  thumb?: string;
}[] = [
  {
    id: "dark",
    label: "Preto",
    desc: "Obsidian Clear",
    swatch: "linear-gradient(135deg, #27272e 0%, #050507 70%)",
  },
  {
    id: "light",
    label: "Branco",
    desc: "Platinum Clear",
    swatch: "linear-gradient(135deg, #ffffff 0%, #e4e4ec 70%)",
  },
  {
    id: "pixel-1",
    label: "Pixel Dia",
    desc: "Paisagem 01",
    thumb: "/backgrounds/oga-pixel-1.png?v=2",
  },
  {
    id: "pixel-2",
    label: "Pixel Tarde",
    desc: "Paisagem 02",
    thumb: "/backgrounds/oga-pixel-2.png?v=2",
  },
  {
    id: "pixel-3",
    label: "Pixel Noite",
    desc: "Paisagem 03",
    thumb: "/backgrounds/oga-pixel-3.png?v=2",
  },
  {
    id: "pixel-4",
    label: "Pixel Aurora",
    desc: "Paisagem 04",
    thumb: "/backgrounds/oga-pixel-4.png?v=2",
  },
];

const PROJECT_FOCUS_THEME: Record<
  string,
  { accent: string; accentFg: string; glow: string; pillBg: string }
> = {
  "delima-analytics": {
    accent: "linear-gradient(135deg, #e6e8a5 0%, #cfcbf2 100%)",
    accentFg: "#09090b",
    glow: "radial-gradient(60% 140% at 8% 50%, rgba(230, 232, 165, 0.24) 0%, rgba(207, 203, 242, 0.12) 45%, transparent 78%)",
    pillBg: "rgba(230, 232, 165, 0.16)",
  },
  zapwrap: {
    accent: "linear-gradient(135deg, #f24b22 0%, #ff7a45 100%)",
    accentFg: "#ffffff",
    glow: "radial-gradient(60% 140% at 8% 50%, rgba(242, 75, 34, 0.28) 0%, transparent 75%)",
    pillBg: "rgba(242, 75, 34, 0.18)",
  },
  "zelo-app": {
    accent: "linear-gradient(135deg, #c6f455 0%, #a5e635 100%)",
    accentFg: "#0e100d",
    glow: "radial-gradient(60% 140% at 8% 50%, rgba(198, 244, 85, 0.24) 0%, transparent 75%)",
    pillBg: "rgba(198, 244, 85, 0.16)",
  },
  clipstick: {
    accent: "linear-gradient(135deg, #ff6b1a 0%, #ff944d 100%)",
    accentFg: "#ffffff",
    glow: "radial-gradient(60% 140% at 8% 50%, rgba(255, 107, 26, 0.26) 0%, transparent 75%)",
    pillBg: "rgba(255, 107, 26, 0.18)",
  },
  animeverse: {
    accent: "linear-gradient(135deg, #00c885 0%, #10b981 100%)",
    accentFg: "#061318",
    glow: "radial-gradient(60% 140% at 8% 50%, rgba(0, 200, 133, 0.26) 0%, transparent 75%)",
    pillBg: "rgba(0, 200, 133, 0.18)",
  },
  "club-penguin-foguinho": {
    accent: "linear-gradient(135deg, #1e88ff 0%, #38bdf8 100%)",
    accentFg: "#ffffff",
    glow: "radial-gradient(60% 140% at 8% 50%, rgba(30, 136, 255, 0.28) 0%, rgba(250, 204, 21, 0.1) 50%, transparent 78%)",
    pillBg: "rgba(30, 136, 255, 0.18)",
  },
  watermark: {
    accent: "linear-gradient(135deg, #0084ff 0%, #38bdf8 100%)",
    accentFg: "#ffffff",
    glow: "radial-gradient(60% 140% at 8% 50%, rgba(0, 132, 255, 0.28) 0%, transparent 75%)",
    pillBg: "rgba(0, 132, 255, 0.18)",
  },
  "conversor-excel": {
    accent: "linear-gradient(135deg, #21a366 0%, #34d399 100%)",
    accentFg: "#04120a",
    glow: "radial-gradient(60% 140% at 8% 50%, rgba(33, 163, 102, 0.28) 0%, transparent 75%)",
    pillBg: "rgba(33, 163, 102, 0.18)",
  },
  spc: {
    accent: "linear-gradient(135deg, #ffffff 0%, #d4d4dc 100%)",
    accentFg: "#09090b",
    glow: "radial-gradient(60% 140% at 8% 50%, rgba(228, 228, 236, 0.2) 0%, transparent 75%)",
    pillBg: "rgba(255, 255, 255, 0.12)",
  },
};

interface PortfolioItem {
  id: string;
  name: string;
  kind: "app" | "technical" | "script";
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
  const [themeMode, setThemeMode] = useState<ThemeMode>("auto");
  const [resolvedTheme, setResolvedTheme] = useState<ThemeId>("pixel-3");
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [mobileDockOpen, setMobileDockOpen] = useState(false);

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
      const saved = localStorage.getItem("hub_bg_theme_v2") as ThemeMode | null;
      const valid: ThemeMode[] = [
        "auto",
        "dark",
        "light",
        "pixel-1",
        "pixel-2",
        "pixel-3",
        "pixel-4",
      ];
      const mode: ThemeMode = saved && valid.includes(saved) ? saved : "auto";
      const actual: ThemeId =
        mode === "auto" ? getThemeByLocalHour(new Date().getHours()) : mode;
      setThemeMode(mode);
      setResolvedTheme(actual);
      document.documentElement.dataset.t = actual;
    } catch {
      const actual = getThemeByLocalHour(new Date().getHours());
      setThemeMode("auto");
      setResolvedTheme(actual);
      document.documentElement.dataset.t = actual;
    }

    void fetchGitHubPortfolioClient(siteConfig.githubUsername)
      .then((res) => setGithubData(res))
      .catch(() => {
        // Silencioso: o portfólio funciona 100% mesmo sem resposta do GitHub
      });

    // Pré-carrega os assets leves em WebP (~240 KB ao todo) para troca instantânea entre cards
    const preloadUrls = [
      "/projects/delima/delima-phone-3d.webp",
      "/projects/zapwrap/mascote-clean.webp",
      "/projects/zelo/zelo-phone-3d.webp",
      "/projects/club-penguin-foguinho/mascot-popout.webp",
      "/projects/club-penguin-foguinho/logo-header.webp",
      "/ebooks/soltar-nao-e-fraqueza/book-3d-mockup.webp",
      "/projects/animeverse/animeverse.png",
    ];
    for (const url of preloadUrls) {
      const img = new window.Image();
      img.decoding = "async";
      img.src = url;
    }
  }, []);

  // Atualiza automaticamente o background conforme o relógio local muda de faixa
  useEffect(() => {
    if (themeMode !== "auto") return;
    const syncByClock = () => {
      const next = getThemeByLocalHour(new Date().getHours());
      setResolvedTheme(next);
      document.documentElement.dataset.t = next;
    };
    syncByClock();
    const timer = window.setInterval(syncByClock, 60_000);
    return () => window.clearInterval(timer);
  }, [themeMode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewProject(null);
        setStoryProject(null);
        setShowContactModal(false);
        setShowThemeMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function selectTheme(next: ThemeMode) {
    const actual: ThemeId =
      next === "auto" ? getThemeByLocalHour(new Date().getHours()) : next;
    setThemeMode(next);
    setResolvedTheme(actual);
    document.documentElement.dataset.t = actual;
    setShowThemeMenu(false);
    try {
      localStorage.setItem("hub_bg_theme_v2", next);
    } catch {
      // ignora
    }
  }

  const activeThemeMeta =
    THEME_OPTIONS.find((t) => t.id === resolvedTheme) ?? THEME_OPTIONS[2];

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

  const heroProjects = useMemo(
    () => allProjects.filter((p) => p.kind !== "script"),
    [allProjects]
  );

  // Rotação automática dos cards do hero a cada 6s (apenas Apps & Sistemas — scripts ficam só nos ícones)
  useEffect(() => {
    if (
      isHeroPaused ||
      previewProject ||
      storyProject ||
      showContactModal ||
      search.trim().length > 0 ||
      heroProjects.length <= 1
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setActiveId((current) => {
        const idx = heroProjects.findIndex((p) => p.id === current);
        const nextIdx = idx >= 0 ? (idx + 1) % heroProjects.length : 0;
        return heroProjects[nextIdx]?.id ?? current;
      });
    }, 6000);

    return () => window.clearInterval(id);
  }, [
    isHeroPaused,
    previewProject,
    storyProject,
    showContactModal,
    search,
    heroProjects,
    activeId,
  ]);

  const scriptProjects = useMemo(
    () => allProjects.filter((p) => p.kind === "script"),
    [allProjects]
  );

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return heroProjects.filter((p) => {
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
  }, [heroProjects, category, search]);

  const activeProject =
    heroProjects.find((p) => p.id === activeId) ??
    filteredProjects[0] ??
    heroProjects[0];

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
          className={`${sizeClass} shrink-0 rounded-xl bg-black/40 object-cover shadow-md ring-1 ring-white/15`}
        />
      );
    }

    return (
      <div
        className={`${sizeClass} flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-950 text-xs font-bold text-white shadow-md`}
      >
        {project.kind === "technical"
          ? "⌘"
          : project.name.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <div className="hub-shell">
      {/* Filtro SVG global para refração óptica Liquid Glass */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      >
        <defs>
          <filter
            id="liquid-glass-refraction"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.011 0.011"
              numOctaves="2"
              seed="4"
              result="liquidNoise"
            />
            <feGaussianBlur
              in="liquidNoise"
              stdDeviation="3"
              result="smoothMap"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="smoothMap"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* 1. SIDEBAR ESQUERDA (Desktop apenas — no celular vira o Notch Lateral Preto fundido à borda direita) */}
      <aside className="hub-rail hidden shrink-0 flex-col items-center justify-between rounded-[28px] lg:flex lg:w-[66px] lg:px-0 lg:py-4">
        <button
          type="button"
          onClick={() => {
            setActivePage("home");
            setCategory("all");
            setSearch("");
            setTilePage(0);
          }}
          title="Arquivo — Início"
          aria-label="Início — Arquivo"
          className="flex h-10 w-10 items-center justify-center rounded-2xl text-[var(--fg)] transition hover:scale-105 hover:bg-white/10 cursor-pointer"
        >
          <BrandLogo className="h-7 w-7" />
        </button>

        <nav className="flex flex-col items-center gap-3">
          {/* Botão 1: Início / Apps */}
          <button
            type="button"
            title="Início · Apps & Projetos"
            aria-label="Início · Apps & Projetos"
            onClick={() => {
              setActivePage("home");
              setTilePage(0);
            }}
            className={`flex h-10 w-10 items-center justify-center rounded-2xl transition cursor-pointer ${
              activePage === "home" || activePage === "architecture"
                ? "hub-accent-btn shadow-[0_6px_18px_rgba(0,0,0,0.28)]"
                : "text-[var(--muted)] hover:bg-white/10 hover:text-[var(--fg)]"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-[19px] w-[19px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5.5 9.5V20a1 1 0 0 0 1 1h4v-5.5a1.5 1.5 0 0 1 3 0V21h4a1 1 0 0 0 1-1V9.5" />
            </svg>
          </button>

          {/* Botão 2: NIGHTLINE GT (Jogo) */}
          <button
            type="button"
            title="NIGHTLINE GT · Jogar"
            aria-label="NIGHTLINE GT · Jogar"
            onClick={() => {
              setActivePage("game");
              setTilePage(0);
            }}
            className={`flex h-10 w-10 items-center justify-center rounded-2xl transition cursor-pointer ${
              activePage === "game"
                ? "bg-gradient-to-br from-fuchsia-500 to-cyan-400 text-white shadow-[0_6px_18px_rgba(217,70,239,0.45)]"
                : "text-[var(--muted)] hover:bg-white/10 hover:text-[var(--fg)]"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-[19px] w-[19px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="6" x2="10" y1="12" y2="12" />
              <line x1="8" x2="8" y1="10" y2="14" />
              <line x1="15" x2="15.01" y1="13" y2="13" />
              <line x1="18" x2="18.01" y1="11" y2="11" />
              <rect width="20" height="12" x="2" y="6" rx="6" />
            </svg>
          </button>

          {/* Botão 3: E-books */}
          <button
            type="button"
            title="E-books & Publicações"
            aria-label="E-books & Publicações"
            onClick={() => {
              setActivePage("ebooks");
              setTilePage(0);
            }}
            className={`flex h-10 w-10 items-center justify-center rounded-2xl transition cursor-pointer ${
              activePage === "ebooks"
                ? "hub-accent-btn shadow-[0_6px_18px_rgba(0,0,0,0.28)]"
                : "text-[var(--muted)] hover:bg-white/10 hover:text-[var(--fg)]"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-[19px] w-[19px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 6.5C10.2 5.2 7.5 4.8 4 5.2a1 1 0 0 0-.9 1v12.2a1 1 0 0 0 1.1 1c3.2-.3 5.8.2 7.8 1.6" />
              <path d="M12 6.5c1.8-1.3 4.5-1.7 8-1.3a1 1 0 0 1 .9 1v12.2a1 1 0 0 1-1.1 1c-3.2-.3-5.8.2-7.8 1.6" />
              <path d="M12 6.5V21" />
            </svg>
          </button>

          {/* Botão 3: Temas & Backgrounds */}
          <button
            type="button"
            title={`Tema: ${activeThemeMeta.label} (clique para trocar)`}
            aria-label="Escolher background e tema"
            aria-expanded={showThemeMenu}
            onClick={() => setShowThemeMenu((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-2xl transition hover:bg-white/10 cursor-pointer"
          >
            {activeThemeMeta.thumb ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={activeThemeMeta.thumb}
                alt={activeThemeMeta.label}
                className="h-5 w-5 rounded-full object-cover shadow ring-1 ring-white/25"
              />
            ) : (
              <span
                className="h-5 w-5 rounded-full shadow ring-1 ring-white/25"
                style={{ background: activeThemeMeta.swatch }}
              />
            )}
          </button>
        </nav>

        <div className="h-10 w-10" aria-hidden="true" />
      </aside>

      {/* MENU LATERAL NOTCH PRETO FUNDIDO À BORDA DIREITA DO CELULAR (contents evita gap fantasma no topo do flex) */}
      <div className="contents lg:hidden">
        {(mobileDockOpen || showThemeMenu) && (
          <div
            className="fixed inset-0 z-[90] bg-black/35 backdrop-blur-[1.5px]"
            onClick={() => {
              setShowThemeMenu(false);
              setMobileDockOpen(false);
            }}
          />
        )}

        <nav
          aria-label="Menu lateral rápido"
          className={`mobile-edge-notch flex flex-col items-center ${
            mobileDockOpen
              ? "w-[60px] gap-3.5 rounded-l-[28px] py-4 pl-2 pr-1.5"
              : "w-[20px] rounded-l-[12px] py-4 pl-1 pr-0.5"
          }`}
        >
          {/* Curva côncava superior em SVG vetorial (tangente exata ao segmento reto) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            preserveAspectRatio="none"
            className={`pointer-events-none absolute right-0 transition-all duration-300 ${
              mobileDockOpen
                ? "bottom-[calc(100%-0.5px)] h-6 w-6"
                : "bottom-[calc(100%-0.5px)] h-3.5 w-2"
            }`}
          >
            <path d="M24 0V24H0C13.255 24 24 13.255 24 0Z" fill="#000000" />
          </svg>

          {/* Curva côncava inferior em SVG vetorial (tangente exata ao segmento reto) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            preserveAspectRatio="none"
            className={`pointer-events-none absolute right-0 transition-all duration-300 ${
              mobileDockOpen
                ? "top-[calc(100%-0.5px)] h-6 w-6"
                : "top-[calc(100%-0.5px)] h-3.5 w-2"
            }`}
          >
            <path d="M24 24V0H0C13.255 0 24 10.745 24 24Z" fill="#000000" />
          </svg>
          {!mobileDockOpen ? (
            <button
              type="button"
              onClick={() => setMobileDockOpen(true)}
              aria-label="Abrir menu lateral"
              className="flex h-14 w-full items-center justify-center cursor-pointer"
            >
              <span className="h-9 w-[3.5px] rounded-full bg-white/75" />
            </button>
          ) : (
            <>
              {/* 1. Logo símbolo solto (sem background/container) */}
              <button
                type="button"
                onClick={() => {
                  setActivePage("home");
                  setCategory("all");
                  setSearch("");
                  setTilePage(0);
                  setShowThemeMenu(false);
                  setMobileDockOpen(false);
                }}
                aria-label="Início — Arquivo"
                className="flex h-9 w-9 items-center justify-center text-white transition active:scale-90 cursor-pointer"
              >
                <BrandLogo className="h-6 w-6" />
              </button>

              {/* 2. Apps / Início (ícone solto sem container) */}
              <button
                type="button"
                onClick={() => {
                  setActivePage("home");
                  setTilePage(0);
                  setShowThemeMenu(false);
                  setMobileDockOpen(false);
                }}
                aria-label="Apps & Projetos"
                className={`flex flex-col items-center gap-1 transition active:scale-90 cursor-pointer ${
                  activePage === "home" || activePage === "architecture"
                    ? "text-white"
                    : "text-zinc-500"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 10.5 12 3l9 7.5" />
                  <path d="M5.5 9.5V20a1 1 0 0 0 1 1h4v-5.5a1.5 1.5 0 0 1 3 0V21h4a1 1 0 0 0 1-1V9.5" />
                </svg>
                <span className="font-tech text-[9px]">Apps</span>
              </button>

              {/* 3. E-books (ícone solto sem container) */}
              <button
                type="button"
                onClick={() => {
                  setActivePage("ebooks");
                  setTilePage(0);
                  setShowThemeMenu(false);
                  setMobileDockOpen(false);
                }}
                aria-label="E-books"
                className={`flex flex-col items-center gap-1 transition active:scale-90 cursor-pointer ${
                  activePage === "ebooks" ? "text-[#c4a8e8]" : "text-zinc-500"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 6.5C10.2 5.2 7.5 4.8 4 5.2a1 1 0 0 0-.9 1v12.2a1 1 0 0 0 1.1 1c3.2-.3 5.8.2 7.8 1.6" />
                  <path d="M12 6.5c1.8-1.3 4.5-1.7 8-1.3a1 1 0 0 1 .9 1v12.2a1 1 0 0 1-1.1 1c-3.2-.3-5.8.2-7.8 1.6" />
                  <path d="M12 6.5V21" />
                </svg>
                <span className="font-tech text-[9px]">Livros</span>
              </button>

              {/* 4. Temas & Backgrounds (ícone solto sem container) */}
              <button
                type="button"
                onClick={() => setShowThemeMenu((v) => !v)}
                aria-label="Temas & Backgrounds"
                className={`flex flex-col items-center gap-1 transition active:scale-90 cursor-pointer ${
                  showThemeMenu ? "text-white" : "text-zinc-500"
                }`}
              >
                {activeThemeMeta.thumb ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeThemeMeta.thumb}
                    alt={activeThemeMeta.label}
                    className="h-5 w-5 rounded-full object-cover"
                  />
                ) : (
                  <span
                    className="h-5 w-5 rounded-full"
                    style={{ background: activeThemeMeta.swatch }}
                  />
                )}
                <span className="font-tech text-[9px]">Tema</span>
              </button>

              {/* Recolher dock (chevron solto sem container) */}
              <button
                type="button"
                onClick={() => {
                  setShowThemeMenu(false);
                  setMobileDockOpen(false);
                }}
                aria-label="Recolher menu lateral"
                className="mt-0.5 flex h-6 w-6 items-center justify-center text-sm text-zinc-500 transition active:scale-90 cursor-pointer"
              >
                ›
              </button>
            </>
          )}

          {/* Disco giratório Spotify mantido montado para continuar tocando mesmo ao recolher o menu */}
          <div
            className={
              mobileDockOpen ? "flex flex-col items-center gap-2 pt-0.5" : "hidden"
            }
          >
            <div className="h-px w-6 bg-white/15" aria-hidden="true" />
            <SpotifyMiniPlayer variant="mobile-disc" />
          </div>
        </nav>
      </div>

      {/* Seletor de Temas & Backgrounds (flutua ao lado do notch preto no celular / ao lado da rail no desktop) */}
      {showThemeMenu && (
        <>
          <div
            className="fixed inset-0 z-[90] hidden lg:block"
            onClick={() => setShowThemeMenu(false)}
          />
          <div
            className="fixed right-[68px] top-1/2 z-[100] flex w-[236px] max-w-[calc(100vw-80px)] -translate-y-1/2 flex-col gap-2 rounded-[24px] bg-[#000000] p-3 text-white shadow-[0_20px_56px_rgba(0,0,0,0.85)] ring-1 ring-white/15 lg:hub-card lg:right-auto lg:left-[88px] lg:w-64 lg:gap-1.5 lg:rounded-[26px] lg:bg-[var(--panel-solid)] lg:p-2.5 lg:text-[var(--fg)] lg:ring-0"
          >
            <div className="flex items-center justify-between px-1 pb-1 pt-0.5">
              <p className="font-tech m-0 text-[10px] uppercase tracking-wider text-zinc-400 lg:text-[var(--muted)]">
                Temas &amp; Backgrounds
              </p>
              <button
                type="button"
                onClick={() => setShowThemeMenu(false)}
                aria-label="Fechar temas"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs text-white lg:hidden cursor-pointer"
              >
                ×
              </button>
            </div>

            {/* Modo automático conforme o horário local do visitante */}
            <button
              type="button"
              onClick={() => {
                selectTheme("auto");
                setMobileDockOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-2xl px-2.5 py-2 text-left transition cursor-pointer ${
                themeMode === "auto"
                  ? "bg-white/15 ring-1 ring-white/20 lg:bg-[var(--surface-hover)] lg:ring-0 lg:shadow-[var(--inset-shine)]"
                  : "bg-white/[0.06] opacity-85 hover:opacity-100 lg:bg-[var(--pill-bg)]"
              }`}
            >
              <div className="min-w-0">
                <span className="block truncate text-[11px] font-bold text-white lg:text-[var(--fg)]">
                  Automático (Horário)
                </span>
                <span className="font-tech block truncate text-[9.5px] text-zinc-400 lg:text-[var(--muted)]">
                  Agora: {activeThemeMeta.label}
                </span>
              </div>
              {themeMode === "auto" && (
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              )}
            </button>

            <div className="grid grid-cols-2 gap-1.5">
              {THEME_OPTIONS.map((opt) => {
                const isCur = themeMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      selectTheme(opt.id);
                      setMobileDockOpen(false);
                    }}
                    className={`flex flex-col items-start gap-1 rounded-2xl p-1.5 text-left transition cursor-pointer ${
                      isCur
                        ? "bg-white/15 ring-1 ring-white/25 lg:bg-[var(--surface-hover)] lg:ring-0 lg:shadow-[var(--inset-shine)]"
                        : "bg-white/[0.06] opacity-85 hover:opacity-100 lg:bg-[var(--pill-bg)]"
                    }`}
                  >
                    {opt.thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={opt.thumb}
                        alt={opt.label}
                        className="h-9 w-full rounded-xl object-cover"
                      />
                    ) : (
                      <div
                        className="h-9 w-full rounded-xl ring-1 ring-white/10 lg:ring-0"
                        style={{ background: opt.swatch }}
                      />
                    )}
                    <div className="flex w-full items-center justify-between px-1">
                      <span className="truncate text-[10.5px] font-bold text-white lg:text-[var(--fg)]">
                        {opt.label}
                      </span>
                      {isCur && (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* 2. ÁREA PRINCIPAL */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2.5 lg:gap-[clamp(10px,1vw,16px)]">
        {/* PERFIL DISCORD COMPACTO NO TOPO DE TUDO NO CELULAR (com busca + Steam/Discord/Spotify sobre a capa) */}
        {activePage === "home" && (
          <DiscordProfileCard
            variant="mobile-top"
            avatarUrl={githubData?.user.avatar_url}
            steamUrl={siteConfig.contact.steam}
            spotifyUrl={siteConfig.contact.spotify}
            topBarOverlay={
              <div className="flex w-full items-center justify-between gap-2">
                <div className="relative flex min-w-0 flex-1 items-center rounded-full bg-black/45 px-3 py-1.5 backdrop-blur-md ring-1 ring-white/15">
                  <span className="mr-1.5 text-[11px] text-white/70">⌕</span>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setTilePage(0);
                    }}
                    placeholder="Buscar projeto..."
                    aria-label="Buscar projeto ou stack"
                    className="w-full bg-transparent text-[11px] text-white placeholder:text-white/65 focus:outline-none"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="ml-1 text-xs text-white/70 hover:text-white cursor-pointer"
                    >
                      ×
                    </button>
                  )}
                </div>

                <div className="inline-flex shrink-0 items-center gap-2.5 pl-0.5">
                  <a
                    href={siteConfig.contact.steam}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Steam"
                    aria-label="Steam"
                    className="text-white/85 drop-shadow transition hover:scale-110 hover:text-[#66c0f4]"
                  >
                    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor">
                      <path d="M11.98 2a10 10 0 0 0-9.66 7.45l5.39 2.22a2.84 2.84 0 0 1 1.6-.49l2.4-3.47v-.05a3.79 3.79 0 1 1 3.79 3.79h-.09l-3.41 2.44a2.84 2.84 0 0 1-5.61.56l-3.92-1.62A10 10 0 1 0 11.98 2Zm-3.6 13.79-1.22-.5a2.14 2.14 0 0 0 3.92.19 2.13 2.13 0 0 0-1.15-2.79l-1.26-.52a1.6 1.6 0 0 1 2.1 2.11 1.61 1.61 0 0 1-2.39.51Zm7.12-5.65a2.53 2.53 0 1 0-2.53-2.53 2.53 2.53 0 0 0 2.53 2.53Zm0-4.42a1.89 1.89 0 1 1-1.89 1.89 1.89 1.89 0 0 1 1.89-1.89Z" />
                    </svg>
                  </a>

                  <a
                    href={siteConfig.contact.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Discord"
                    aria-label="Discord"
                    className="text-white/85 drop-shadow transition hover:scale-110 hover:text-[#5865F2]"
                  >
                    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor">
                      <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.02.06.03.09.02 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02ZM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12Zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12Z" />
                    </svg>
                  </a>

                  <a
                    href={siteConfig.contact.spotify}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Spotify"
                    aria-label="Spotify"
                    className="text-white/85 drop-shadow transition hover:scale-110 hover:text-[#1DB954]"
                  >
                    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor">
                      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.58 14.42a.62.62 0 0 1-.86.21c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 1 1-.28-1.22c3.81-.87 7.09-.5 9.73 1.11a.62.62 0 0 1 .21.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 0 1-.45-1.49c3.63-1.1 8.15-.57 11.23 1.33a.78.78 0 0 1 .26 1.07Zm.11-2.83c-3.23-1.92-8.56-2.1-11.64-1.16a.94.94 0 1 1-.54-1.8c3.54-1.07 9.42-.86 13.13 1.34a.94.94 0 0 1-.95 1.62Z" />
                    </svg>
                  </a>
                </div>
              </div>
            }
          />
        )}

        {/* TOPBAR COMPACTA NO MOBILE (escondida na home pois subiu para a capa do Discord) E OCULTA NO MODO JOGO */}
        {activePage !== "game" && (
        <header
          className={`shrink-0 items-center justify-between gap-2 lg:flex lg:flex-wrap lg:gap-3 ${
            activePage === "home" ? "hidden" : "flex"
          }`}
        >
          <div className="hidden flex-wrap items-center gap-2.5 lg:flex">
            <h1 className="m-0 text-base font-extrabold uppercase tracking-wide text-[var(--fg)] sm:text-lg">
              {siteConfig.ownerName}
            </h1>
            <span className="text-xs text-[var(--muted)] sm:text-sm">
              · {siteConfig.roleSubtitle}
            </span>
          </div>

          <div className="flex w-full items-center justify-between gap-2 lg:w-auto lg:justify-end lg:gap-2.5">
            {activePage === "home" ? (
              <div className="hub-pill relative flex min-w-0 flex-1 items-center px-2.5 py-1 lg:order-3 lg:w-[190px] lg:flex-initial lg:px-3 lg:py-1.5">
                <span className="mr-1.5 text-[11px] text-[var(--muted)] lg:mr-2 lg:text-xs">
                  ⌕
                </span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setTilePage(0);
                  }}
                  placeholder="Buscar projeto..."
                  aria-label="Buscar projeto ou stack"
                  className="w-full bg-transparent text-[11px] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none lg:text-xs"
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
            ) : (
              <span className="font-tech text-[10px] uppercase tracking-wider text-[var(--muted)] lg:hidden">
                {activePage === "ebooks" ? "E-books" : "Arquitetura"}
              </span>
            )}

            {/* Ícones sociais soltos: Steam, Discord e Spotify */}
            <div className="inline-flex shrink-0 items-center gap-2 lg:order-1 lg:gap-2.5">
              <a
                href={siteConfig.contact.steam}
                target="_blank"
                rel="noopener noreferrer"
                title="Steam"
                aria-label="Steam"
                className="text-[var(--muted)] transition hover:scale-110 hover:text-[#66c0f4]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 lg:h-[18px] lg:w-[18px]" fill="currentColor">
                  <path d="M11.98 2a10 10 0 0 0-9.66 7.45l5.39 2.22a2.84 2.84 0 0 1 1.6-.49l2.4-3.47v-.05a3.79 3.79 0 1 1 3.79 3.79h-.09l-3.41 2.44a2.84 2.84 0 0 1-5.61.56l-3.92-1.62A10 10 0 1 0 11.98 2Zm-3.6 13.79-1.22-.5a2.14 2.14 0 0 0 3.92.19 2.13 2.13 0 0 0-1.15-2.79l-1.26-.52a1.6 1.6 0 0 1 2.1 2.11 1.61 1.61 0 0 1-2.39.51Zm7.12-5.65a2.53 2.53 0 1 0-2.53-2.53 2.53 2.53 0 0 0 2.53 2.53Zm0-4.42a1.89 1.89 0 1 1-1.89 1.89 1.89 1.89 0 0 1 1.89-1.89Z" />
                </svg>
              </a>

              <a
                href={siteConfig.contact.discord}
                target="_blank"
                rel="noopener noreferrer"
                title="Discord"
                aria-label="Discord"
                className="text-[var(--muted)] transition hover:scale-110 hover:text-[#5865F2]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 lg:h-[18px] lg:w-[18px]" fill="currentColor">
                  <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.02.06.03.09.02 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02ZM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12Zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12Z" />
                </svg>
              </a>

              <a
                href={siteConfig.contact.spotify}
                target="_blank"
                rel="noopener noreferrer"
                title="Spotify"
                aria-label="Spotify"
                className="text-[var(--muted)] transition hover:scale-110 hover:text-[#1DB954]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 lg:h-[18px] lg:w-[18px]" fill="currentColor">
                  <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.58 14.42a.62.62 0 0 1-.86.21c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 1 1-.28-1.22c3.81-.87 7.09-.5 9.73 1.11a.62.62 0 0 1 .21.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 0 1-.45-1.49c3.63-1.1 8.15-.57 11.23 1.33a.78.78 0 0 1 .26 1.07Zm.11-2.83c-3.23-1.92-8.56-2.1-11.64-1.16a.94.94 0 1 1-.54-1.8c3.54-1.07 9.42-.86 13.13 1.34a.94.94 0 0 1-.95 1.62Z" />
                </svg>
              </a>
            </div>

            {/* Seletor visual de páginas/módulos (Apps | E-books) — desktop apenas (no mobile já está na barra compacta) */}
            <div className="hub-pill hidden items-center p-0.5 text-[11px] lg:order-2 lg:inline-flex">
              {(
                [
                  { id: "home", label: "Apps" },
                  { id: "ebooks", label: "E-books" },
                ] as const
              ).map((tab) => {
                const isTab =
                  activePage === tab.id ||
                  (tab.id === "home" && activePage === "architecture");
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActivePage(tab.id)}
                    className={`rounded-full px-3 py-1 font-semibold transition cursor-pointer ${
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
          </div>
        </header>
        )}

        {/* PÁGINAS DISTINTAS: JOGO NIGHTLINE GT | ARQUITETURA | E-BOOKS | APPS HUB */}
        {activePage === "game" ? (
          <NightlineGamePage onBack={() => setActivePage("home")} />
        ) : activePage === "architecture" ? (
          <ArchitecturePage
            onBack={() => setActivePage("home")}
            onOpenDeLimaPreview={() => {
              const dl = allProjects.find((p) => p.id === "delima-analytics");
              if (dl) setPreviewProject(dl);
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
        /* CORPO PRINCIPAL EM 2 COLUNAS (Esquerda: Projetos + E-book | Direita: Spotify Mini + Perfil Discord em vidro) */
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(310px,355px)] xl:grid-cols-[minmax(0,1fr)_minmax(335px,375px)] lg:gap-[clamp(10px,1.1vw,18px)]">
          {/* COLUNA ESQUERDA */}
          <div className="grid min-h-0 min-w-0 grid-rows-[auto_auto_auto_auto] gap-2.5 lg:grid-rows-[auto_minmax(0,1.06fr)_minmax(0,0.58fr)_auto] lg:gap-[clamp(8px,0.9vw,12px)]">
            {/* 0) BANNER PROFISSIONAL NIGHTLINE GT (acima do card de Projetos e E-book, somente na sessão esquerda) */}
            <NightlineBanner onPlay={() => setActivePage("game")} />

            {/* A) BANNER SHOWCASE PRINCIPAL + CARD E-BOOK DO MESMO TAMANHO (50% / 50% NO DESKTOP) */}
            <div className="contents lg:grid lg:min-h-0 lg:min-w-0 lg:grid-cols-2 lg:gap-[clamp(10px,1vw,14px)]">
            <div
              className="order-1 flex min-h-0 min-w-0 flex-col lg:order-none"
              onMouseEnter={() => setIsHeroPaused(true)}
              onMouseLeave={() => setIsHeroPaused(false)}
            >
            {activeProject?.id === "delima-analytics" ? (
              <DeLimaCard
                onOpenPreview={() => setPreviewProject(activeProject)}
                onOpenStory={() => setStoryProject(activeProject)}
                navItems={heroProjects.map((p) => ({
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
                navItems={heroProjects.map((p) => ({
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
                navItems={heroProjects.map((p) => ({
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
                navItems={heroProjects.map((p) => ({
                  id: p.id,
                  name: p.name,
                }))}
                activeId={activeProject.id}
                onSelect={(id) => setActiveId(id)}
              />
            ) : activeProject?.id === "club-penguin-foguinho" ? (
              <ClubPenguinCard
                onOpenPreview={() => setPreviewProject(activeProject)}
                onOpenStory={() => setStoryProject(activeProject)}
                navItems={heroProjects.map((p) => ({
                  id: p.id,
                  name: p.name,
                }))}
                activeId={activeProject.id}
                onSelect={(id) => setActiveId(id)}
              />
            ) : activeProject?.id === "animeverse" ? (
              <AnimeVerseCard
                onOpenPreview={() => setPreviewProject(activeProject)}
                onOpenStory={() => setStoryProject(activeProject)}
                navItems={heroProjects.map((p) => ({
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
                  {heroProjects.map((item) => {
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
                <section className="tech-blueprint flex min-h-[168px] max-h-[196px] flex-1 flex-col justify-between overflow-hidden rounded-[20px] p-3.5 text-white shadow-[0_22px_52px_rgba(0,0,0,0.45)] sm:min-h-0 sm:max-h-none sm:rounded-[24px] sm:p-5">
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-tech rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-zinc-100 backdrop-blur-md sm:px-3 sm:py-1 sm:text-[11px]">
                        {activeShowcase.badge}
                      </span>
                      {activeShowcase.platforms.map((p) => (
                        <span
                          key={p}
                          className="font-tech hidden rounded-lg bg-white/[0.06] px-2 py-0.5 text-[10px] text-zinc-300 backdrop-blur-md sm:inline-flex"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                <div className="relative z-10 my-auto flex flex-col gap-2 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-2">
                  <div className="w-full space-y-1 sm:max-w-[54%] sm:space-y-1.5">
                    <h2 className="font-tech m-0 text-xl font-medium tracking-tight text-white sm:text-[clamp(22px,2.3vw,32px)]">
                      {activeProject.name}
                    </h2>
                    <p className="m-0 line-clamp-2 text-[11px] leading-snug text-zinc-300 sm:line-clamp-3 sm:text-[13px] sm:leading-relaxed">
                      {activeProject.description}
                    </p>
                  </div>

                  {activeShowcase.pipelineSteps && (
                    <div className="font-tech hidden w-full rounded-2xl bg-black/45 p-3 backdrop-blur-xl sm:block sm:w-[44%]">
                      <div className="mb-2 flex items-center justify-between pb-1 text-[10px]">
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
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {activeShowcase.chips.map((c) => (
                      <span
                        key={c}
                        className="font-tech hidden rounded-md bg-white/[0.07] px-2 py-1 text-[10px] text-zinc-200 backdrop-blur-md sm:inline-flex"
                      >
                        {c}
                      </span>
                    ))}
                    <button
                      type="button"
                      onClick={() => setActivePage("architecture")}
                      className="rounded-full bg-gradient-to-r from-white to-zinc-300 px-3 py-1 text-[10.5px] font-bold text-zinc-950 transition hover:brightness-105 cursor-pointer sm:px-3.5 sm:py-1.5 sm:text-xs"
                    >
                      Ver arquitetura ↗
                    </button>
                  </div>

                  <span className="font-tech text-[9.5px] text-zinc-400 sm:text-[10px]">
                    🔒 Privado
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

            {/* A2) DESTAQUE EDITORIAL E-BOOK AO LADO DO CARD DE PROJETOS (mesmo tamanho 50/50 no desktop; no mobile fica abaixo de Projetos & Sistemas) */}
            {siteConfig.ebooks[0] && (
              <div className="order-3 relative flex min-h-0 min-w-0 flex-col pt-3 lg:order-none lg:pt-[clamp(22px,3.8vh,46px)]">
                <section
                  onClick={() => setActivePage("ebooks")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ")
                      setActivePage("ebooks");
                  }}
                  className="group relative flex min-h-[176px] flex-1 flex-col justify-between overflow-visible rounded-[24px] p-4 text-white shadow-[0_22px_50px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-0.5 lg:min-h-0 lg:rounded-[26px] lg:p-5 cursor-pointer"
                  style={{
                    background:
                      "radial-gradient(circle at 86% 20%, rgba(196, 168, 232, 0.24) 0%, transparent 50%), radial-gradient(circle at 14% 92%, rgba(232, 192, 112, 0.16) 0%, transparent 48%), linear-gradient(132deg, #170d29 0%, #0d0916 58%, #08060d 100%)",
                  }}
                >
                  {/* Conteúdo à esquerda */}
                  <div className="relative z-10 flex h-full w-[58%] min-w-0 flex-col justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8c070] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0f0d14]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0f0d14]" />
                        E-book
                      </span>
                      <span className="font-tech text-[9.5px] text-[#c4a8e8]">
                        29 págs · 2026
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h2
                        className="m-0 text-xl font-black leading-[1.03] text-white lg:text-[clamp(20px,1.7vw,26px)]"
                        style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                      >
                        {siteConfig.ebooks[0].title}
                        <br />
                        <em className="italic text-[#c4a8e8]">
                          {siteConfig.ebooks[0].titleHighlight}
                        </em>
                      </h2>
                      <p className="m-0 line-clamp-2 text-[11px] leading-snug text-[#f7f3ee]/80 lg:text-[11.5px]">
                        Guia em 3 fases de neurociência e psicologia com
                        Checklist Diário e Guia SOS em PDF.
                      </p>
                    </div>

                    <div>
                      <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-[10.5px] font-extrabold text-[#0f0d14] transition group-hover:bg-[#e8c070]">
                        Abrir Estante ↗
                      </span>
                    </div>
                  </div>

                  {/* Mockup 3D saindo suavemente do card à direita */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/ebooks/soltar-nao-e-fraqueza/book-3d-mockup.webp"
                    alt={`${siteConfig.ebooks[0].title} ${siteConfig.ebooks[0].titleHighlight ?? ""}`}
                    fetchPriority="high"
                    decoding="async"
                    className="pointer-events-none absolute right-2 bottom-1 z-20 h-[106%] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.78)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03] lg:right-3 lg:bottom-1.5 lg:h-[104%]"
                  />
                </section>
              </div>
            )}
            </div>

            {/* B) FAIXA "PROJETOS & SISTEMAS" (no mobile fica entre os cards principais e o card de E-book) */}
            <section className="order-2 flex min-h-0 flex-col gap-2 lg:order-none">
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
                      className="hub-accent-btn hidden h-7 w-7 items-center justify-center rounded-full text-xs font-bold shadow transition hover:scale-105 sm:flex cursor-pointer"
                      title="Ver próximos projetos"
                    >
                      ›
                    </button>
                  )}
                </div>
              </div>

              {/* Mobile: ícones menores e compactos de Apps + linha de Scripts logo abaixo */}
              <div className="space-y-2.5 py-0.5 sm:hidden">
                <div className="grid grid-cols-5 gap-2.5">
                  {filteredProjects.map((project) => {
                    const isActive = project.id === activeProject?.id;
                    const meta = STATUS_META[project.status];
                    return (
                      <button
                        key={project.id}
                        type="button"
                        aria-label={project.name}
                        title={project.name}
                        onClick={() => {
                          if (isActive) {
                            if (project.id === "spc") {
                              setActivePage("architecture");
                            } else {
                              setPreviewProject(project);
                            }
                          } else {
                            setActiveId(project.id);
                          }
                        }}
                        className={`relative mx-auto flex h-11 w-11 items-center justify-center rounded-xl p-0.5 transition-all duration-200 cursor-pointer ${
                          isActive
                            ? "opacity-100 scale-[1.08] drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
                            : "opacity-65 hover:opacity-100"
                        }`}
                      >
                        {renderProjectIcon(project, "h-full w-full")}
                        <span
                          className="absolute right-0 bottom-0 h-1.5 w-1.5 rounded-full shadow-[0_0_6px_rgba(0,0,0,0.75)]"
                          style={{ backgroundColor: meta.color }}
                        />
                      </button>
                    );
                  })}
                </div>

                {scriptProjects.length > 0 && (
                  <div className="flex items-center gap-2 pt-0.5">
                    <span className="font-tech shrink-0 text-[9px] uppercase tracking-wider text-[var(--muted)]">
                      Scripts:
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {scriptProjects.map((script) => (
                          <button
                            key={script.id}
                            type="button"
                            aria-label={script.name}
                            title={`${script.name} · Testar & Baixar`}
                            onClick={() => setPreviewProject(script)}
                            className="relative flex h-9 w-9 items-center justify-center rounded-xl p-0.5 opacity-90 transition-all hover:scale-[1.06] hover:opacity-100 cursor-pointer"
                          >
                            {renderProjectIcon(script, "h-full w-full")}
                            <span className="absolute -right-0.5 -bottom-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-[#0084ff] text-[7.5px] font-bold text-white">
                              ↓
                            </span>
                          </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Tablet / Desktop: 4 cards compactos no design HubSpot com recorte côncavo no canto superior direito + botão circular ↗ */}
              <div className="hidden min-h-0 flex-1 gap-2 sm:grid sm:grid-cols-4">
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
                          if (project.id === "spc") {
                            setActivePage("architecture");
                          } else {
                            setPreviewProject(project);
                          }
                        } else {
                          setActiveId(project.id);
                        }
                      }}
                      className="scoop-card group relative flex min-h-[82px] flex-col justify-between p-2 text-left lg:min-h-0 cursor-pointer"
                    >
                      {/* Camada Liquid Glass com recorte côncavo + toque sutil da cor tema do projeto */}
                      <span
                        className="scoop-surface"
                        style={{
                          backgroundImage: `${
                            (PROJECT_FOCUS_THEME[project.id] ?? PROJECT_FOCUS_THEME.spc).glow
                          }, var(--tile-bg)`,
                        }}
                        aria-hidden="true"
                      />

                      {/* Botão circular flutuante encaixado no recorte côncavo */}
                      <span className="scoop-orb" aria-hidden="true">
                        ↗
                      </span>

                      {/* Ícone no topo esquerdo */}
                      <div className="relative z-10 pr-8">
                        {project.showcase.iconSrc ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={project.showcase.iconSrc}
                            alt={`Ícone ${project.name}`}
                            className="h-7 w-7 rounded-full bg-black/45 object-cover shadow-md ring-1 ring-white/20"
                          />
                        ) : (
                          <span className="hub-accent-btn flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold shadow-md">
                            {isTech ? "⌘" : "▶"}
                          </span>
                        )}
                      </div>

                      {/* Título + subtítulo curto */}
                      <div className="relative z-10 my-auto space-y-0.5 pt-1">
                        <h3 className="m-0 truncate text-[12px] font-bold leading-tight text-[var(--fg)]">
                          {project.name}
                        </h3>
                        <p className="m-0 truncate text-[9.5px] text-[var(--muted)]">
                          {project.language} · {project.showcase.startedAt}
                        </p>
                      </div>

                      {/* Rodapé estilo HubSpot: pill de origem/stack + indicador de status */}
                      <div className="relative z-10 flex items-center justify-between gap-1 pt-1">
                        <span className="hub-pill truncate px-1.5 py-0.5 text-[9px] font-medium text-[var(--fg-soft)]">
                          {project.stackTags[0] ?? project.language}
                        </span>
                        <span
                          title={project.statusLabel ?? meta.label}
                          className="flex shrink-0 items-center gap-0.5"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: meta.color }}
                          />
                          <span
                            className="h-1.5 w-1.5 rounded-full opacity-40"
                            style={{ backgroundColor: meta.color }}
                          />
                        </span>
                      </div>
                    </button>
                  );
                })}

                {/* 4º slot da faixa: Card Scripts compacto no mesmo design côncavo com botão ↓ */}
                <div className="scoop-card relative flex min-h-[82px] flex-col justify-between p-2 text-left lg:min-h-0">
                  <span
                    className="scoop-surface"
                    style={{
                      backgroundImage:
                        "radial-gradient(65% 130% at 12% 20%, rgba(0, 132, 255, 0.24) 0%, rgba(33, 163, 102, 0.16) 55%, transparent 85%), var(--tile-bg)",
                    }}
                    aria-hidden="true"
                  />
                  <span className="scoop-orb" aria-hidden="true">
                    ↓
                  </span>

                  <div className="relative z-10 pr-8">
                    <span className="font-tech text-[8.5px] font-bold uppercase tracking-wider text-[var(--muted)]">
                      Scripts
                    </span>
                    <h3 className="m-0 truncate text-[12px] font-bold leading-tight text-[var(--fg)]">
                      Ferramentas
                    </h3>
                  </div>

                  <div className="relative z-10 my-auto flex items-center gap-1.5 pt-1">
                    {scriptProjects.map((script) => (
                      <button
                        key={script.id}
                        type="button"
                        title={`${script.name} (${script.language}) · Testar & Baixar`}
                        aria-label={script.name}
                        onClick={() => setPreviewProject(script)}
                        className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 cursor-pointer"
                      >
                        {renderProjectIcon(script, "h-full w-full !rounded-full shadow-md")}
                      </button>
                    ))}
                  </div>

                  <div className="relative z-10 flex items-center justify-between gap-1 pt-1">
                    <span className="hub-pill truncate px-1.5 py-0.5 text-[9px] font-medium text-[var(--fg-soft)]">
                      Python · ZIP
                    </span>
                    <span className="font-tech text-[9px] text-[var(--muted)]">
                      {scriptProjects.length} apps
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* C) FAIXA INFERIOR HORIZONTAL (Desktop apenas, compacta e com cor tema de cada app) */}
            {activeProject && (() => {
              const ft =
                PROJECT_FOCUS_THEME[activeProject.id] ??
                PROJECT_FOCUS_THEME.spc;
              return (
                <section className="hidden min-w-0 flex-col gap-1 lg:flex">
                  <div
                    className="hub-card relative flex min-w-0 items-center justify-between gap-3 overflow-hidden px-3.5 py-2.5"
                    style={{ backgroundImage: `${ft.glow}, var(--panel-bg)` }}
                  >
                    <div className="relative z-10 flex min-w-0 items-center gap-2.5">
                      {renderProjectIcon(activeProject, "h-9 w-9")}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="m-0 truncate text-[13px] font-extrabold text-[var(--fg)]">
                            {activeProject.name}
                          </p>
                          <span
                            className="font-tech rounded-full px-2 py-0.5 text-[9.5px] font-semibold text-[var(--fg)]"
                            style={{ background: ft.pillBg }}
                          >
                            {activeProject.showcase.startedAt}
                          </span>
                        </div>
                        <p className="mt-0.5 m-0 truncate text-[11px] text-[var(--muted)]">
                          {activeProject.stackTags.slice(0, 3).join(" · ")}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex shrink-0 items-center gap-1.5">
                      {activeProject.showcase.downloadUrl && (
                        <a
                          href={activeProject.showcase.downloadUrl}
                          download
                          className="hub-pill px-2.5 py-1.5 text-[11px] font-semibold text-[var(--fg)] no-underline transition hover:bg-[var(--surface-hover)] cursor-pointer"
                        >
                          Baixar ↓
                        </a>
                      )}
                      {(activeProject.id === "spc" ||
                        activeProject.id === "delima-analytics") && (
                        <button
                          type="button"
                          onClick={() => setActivePage("architecture")}
                          className="hub-pill px-2.5 py-1.5 text-[11px] font-semibold text-[var(--fg)] transition hover:bg-[var(--surface-hover)] cursor-pointer"
                        >
                          Arquitetura ⌘
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setStoryProject(activeProject)}
                        className="hub-pill px-2.5 py-1.5 text-[11px] font-semibold text-[var(--fg)] transition hover:bg-[var(--surface-hover)] cursor-pointer"
                      >
                        História
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          activeProject.id === "spc"
                            ? setActivePage("architecture")
                            : setPreviewProject(activeProject)
                        }
                        className="shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold shadow transition hover:scale-105 cursor-pointer"
                        style={{
                          background: ft.accent,
                          color: ft.accentFg,
                        }}
                      >
                        {activeProject.id === "spc"
                          ? "Arquitetura ↗"
                          : "Preview ↗"}
                      </button>
                    </div>
                  </div>
                </section>
              );
            })()}
          </div>

          {/* COLUNA DIREITA INTERNA (Desktop apenas: Spotify Mini Player + Perfil Discord em vidro) */}
          <div className="hidden min-h-0 min-w-0 lg:grid lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-[clamp(8px,0.9vw,12px)]">
            {/* 1. MINI TOCADOR SPOTIFY DIRETO (Cita - Diabi & Me Gustas Tú Slowed + Reverb) */}
            <SpotifyMiniPlayer />

            {/* 2. CARD DE APRESENTAÇÃO ESTILO PERFIL DISCORD EM VIDRO */}
            <DiscordProfileCard
              avatarUrl={githubData?.user.avatar_url}
              steamUrl={siteConfig.contact.steam}
              spotifyUrl={siteConfig.contact.spotify}
            />
          </div>
        </div>
        )}
      </div>

      {/* 3. RAIL DIREITA (Acesso rápido de ícones no desktop — oculta no modo jogo para dar tela máxima ao arcade) */}
      <aside
        className={`hub-rail hidden shrink-0 flex-col items-center justify-between py-4 lg:w-[66px] ${
          activePage === "game" ? "lg:hidden" : "lg:flex"
        }`}
      >
        <div
          title={siteConfig.ownerName}
          className="relative h-11 w-11 overflow-hidden rounded-full bg-[var(--pill-bg)] shadow-[0_8px_22px_rgba(0,0,0,0.35)]"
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
        </div>

        <div className="flex flex-col items-center gap-2.5">
          {allProjects.map((p) => {
            const isActive = p.id === activeProject?.id && activePage === "home";
            return (
              <button
                key={p.id}
                type="button"
                title={p.name}
                onClick={() => {
                  setActiveId(p.id);
                  setActivePage("home");
                }}
                className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full text-xs font-bold text-white transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "opacity-100 scale-110 shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
                    : "opacity-55 hover:opacity-100 hover:scale-105"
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
          title="Obras no arquivo"
          className="hub-pill font-tech flex h-10 w-10 items-center justify-center text-[11px] font-bold text-[var(--fg)]"
        >
          {allProjects.length + siteConfig.ebooks.length}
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
                className="hub-pill flex h-8 w-8 items-center justify-center text-sm text-[var(--fg)] transition hover:bg-[var(--surface-hover)] cursor-pointer"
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
                  className="hub-pill py-2.5 text-center text-xs font-semibold text-[var(--fg)] transition hover:bg-[var(--surface-hover)]"
                >
                  LinkedIn ↗
                </a>
              )}
              {siteConfig.contact.email && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hub-pill py-2.5 text-center text-xs font-semibold text-[var(--fg)] transition hover:bg-[var(--surface-hover)]"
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
