"use client";

import { useEffect, useMemo, useState } from "react";
import {
  STATUS_META,
  abbreviateLanguage,
  daysSince,
  fetchGitHubPortfolioClient,
  inferRepoStatus,
  type GitHubPortfolioData,
  type GitHubRepo,
} from "@/lib/github";
import { siteConfig, type ProjectStatus } from "@/config/site";
import { formatCompactNumber, formatRelativeDate } from "@/lib/languages";

type SortMode = "updated" | "stars" | "name";

const AVATAR_STYLES = [
  { bg: "#d9e2ec", fg: "#102a43", face: "◔ ‿ ◔" },
  { bg: "#fde8d7", fg: "#5c2b0e", face: "• ◡ •" },
  { bg: "#dcfce7", fg: "#14532d", face: "ˆ ᴗ ˆ" },
  { bg: "#ede9fe", fg: "#3b0764", face: "◉ ‿ ◉" },
  { bg: "#fee2e2", fg: "#7f1d1d", face: "◕ ᴗ ◕" },
];

const DESKTOP_SLOTS = 4;

function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function GarageBento() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [dayText, setDayText] = useState("");
  const [clockText, setClockText] = useState("");

  // GitHub
  const [username, setUsername] = useState(siteConfig.githubUsername);
  const [userDraft, setUserDraft] = useState(siteConfig.githubUsername);
  const [showControls, setShowControls] = useState(false);
  const [data, setData] = useState<GitHubPortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Avatar (0 = foto real do GitHub, >0 = estilos minimalistas)
  const [avatarMode, setAvatarMode] = useState(0);

  // Filtros + paginação para manter 100vh no desktop sem scroll
  const [search, setSearch] = useState("");
  const [selectedLang, setSelectedLang] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortMode>("updated");
  const [showForks, setShowForks] = useState(false);
  const [page, setPage] = useState(0);

  // Modal de detalhe
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("gp_theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
        document.documentElement.dataset.t = savedTheme;
      }
    } catch {
      // ignora
    }

    const params = new URLSearchParams(window.location.search);
    const paramUser = params.get("user")?.trim().replace(/^@/, "");
    const targetUser = paramUser || siteConfig.githubUsername;
    setUsername(targetUser);
    setUserDraft(targetUser);
    void loadGitHub(targetUser, false);
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setDayText(now.toLocaleDateString("pt-BR", { weekday: "long" }));
      setClockText(
        now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
      );
    };
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedRepo(null);
        setShowControls(false);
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
      localStorage.setItem("gp_theme", next);
    } catch {
      // ignora
    }
  }

  async function loadGitHub(target: string, bypassCache = false) {
    const clean = target.trim().replace(/^@/, "");
    if (!clean) return;
    setLoading(true);
    setError(null);
    try {
      const result = await fetchGitHubPortfolioClient(clean, { bypassCache });
      setData(result);
      setUsername(result.user.login);
      setUserDraft(result.user.login);
      setSelectedLang("all");
      setPage(0);
      setAvatarMode(0);

      const url = new URL(window.location.href);
      if (
        result.user.login.toLowerCase() ===
        siteConfig.githubUsername.toLowerCase()
      ) {
        url.searchParams.delete("user");
      } else {
        url.searchParams.set("user", result.user.login);
      }
      window.history.replaceState({}, "", url.toString());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erro ao conectar com o GitHub."
      );
    } finally {
      setLoading(false);
    }
  }

  const visibleRepos = useMemo(() => {
    if (!data) return [];
    return data.repos.filter((repo) => (showForks ? true : !repo.fork));
  }, [data, showForks]);

  const situationSummary = useMemo(() => {
    if (visibleRepos.length === 0) {
      return {
        dot: "#3fbf6f",
        headline: "0 projetos",
        sub: "Nenhum repositório público ainda",
      };
    }

    const counts: Record<ProjectStatus, GitHubRepo[]> = {
      travado: [],
      obras: [],
      funciona: [],
      aposentado: [],
    };

    for (const repo of visibleRepos) {
      const st = inferRepoStatus(repo, siteConfig.repoNotes[repo.name]);
      counts[st].push(repo);
    }

    if (counts.travado.length > 0) {
      const first = counts.travado[0];
      const days = daysSince(first.pushed_at || first.updated_at);
      return {
        dot: STATUS_META.travado.color,
        headline: `${counts.travado.length} travado${counts.travado.length > 1 ? "s" : ""}`,
        sub: `${first.name}, há ${days} dias`,
      };
    }

    if (counts.obras.length > 0) {
      const first = counts.obras[0];
      return {
        dot: STATUS_META.obras.color,
        headline: `${counts.obras.length} em obras`,
        sub: `${first.name} · ${formatRelativeDate(first.pushed_at || first.updated_at)}`,
      };
    }

    return {
      dot: STATUS_META.funciona.color,
      headline: `${visibleRepos.length} no ar`,
      sub: `${formatCompactNumber(data?.totalStars ?? 0)} estrelas no GitHub`,
    };
  }, [visibleRepos, data?.totalStars]);

  const detectedStack = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of visibleRepos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [visibleRepos]);

  const filteredRepos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return visibleRepos
      .filter((repo) => {
        if (selectedLang !== "all" && repo.language !== selectedLang) {
          return false;
        }
        if (q) {
          const inName = repo.name.toLowerCase().includes(q);
          const inDesc = (repo.description ?? "").toLowerCase().includes(q);
          const inLang = (repo.language ?? "").toLowerCase().includes(q);
          const inTopics = repo.topics.some((t) => t.toLowerCase().includes(q));
          return inName || inDesc || inLang || inTopics;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "stars") return b.stargazers_count - a.stargazers_count;
        if (sortBy === "name") return a.name.localeCompare(b.name);
        return (
          new Date(b.pushed_at || b.updated_at).getTime() -
          new Date(a.pushed_at || a.updated_at).getTime()
        );
      });
  }, [visibleRepos, search, selectedLang, sortBy]);

  // Paginação fixa em 4 slots no Bento 4x4 (mantém 100vh no desktop sem scroll)
  const totalPages = Math.max(1, Math.ceil(filteredRepos.length / DESKTOP_SLOTS));
  const safePage = Math.min(page, totalPages - 1);
  const pageRepos = filteredRepos.slice(
    safePage * DESKTOP_SLOTS,
    safePage * DESKTOP_SLOTS + DESKTOP_SLOTS
  );

  // Preenche os 4 slots fixos de projeto do grid 4x4 (1 na linha 2 + 3 na linha 3)
  const slots: Array<GitHubRepo | null> = Array.from(
    { length: DESKTOP_SLOTS },
    (_, i) => pageRepos[i] ?? null
  );

  const currentFallbackAvatar =
    AVATAR_STYLES[(avatarMode - 1) % AVATAR_STYLES.length];

  function renderProjectSlot(repo: GitHubRepo | null, slotIndex: number) {
    const isFeaturedSlot = slotIndex === 0;

    if (!repo) {
      return (
        <a
          key={`empty-${slotIndex}`}
          href="https://github.com/new"
          target="_blank"
          rel="noopener noreferrer"
          className={`bx-card bx-slot ${isFeaturedSlot ? "bx-light" : ""}`}
        >
          <small className="bx-muted">
            {loading ? "Sincronizando..." : "Espaço na garagem"}
          </small>
          <h2 className="bx-h2">{loading ? "Carregando" : "Vaga livre"}</h2>
          <small className="bx-muted truncate">
            {loading ? `@${username}` : "Novo projeto no GitHub"}
          </small>
          <span className="bx-go" aria-hidden="true">
            +
          </span>
        </a>
      );
    }

    const note = siteConfig.repoNotes[repo.name];
    const status = inferRepoStatus(repo, note);
    const meta = STATUS_META[status];

    return (
      <button
        key={repo.id}
        type="button"
        onClick={() => setSelectedRepo(repo)}
        className={`bx-card bx-slot ${
          isFeaturedSlot || note?.highlight ? "bx-light" : ""
        }`}
      >
        <small className="bx-muted flex w-full items-center justify-between gap-2">
          <span className="flex items-center truncate">
            <i className="bx-dot" style={{ backgroundColor: meta.color }} />
            <span className="truncate">{note?.statusLabel ?? meta.label}</span>
          </span>
          {repo.stargazers_count > 0 && (
            <span className="shrink-0">
              ★ {formatCompactNumber(repo.stargazers_count)}
            </span>
          )}
        </small>

        <h2 className="bx-h2 truncate">{repo.name}</h2>

        <small className="bx-muted line-clamp-2">
          {note?.nextStep ||
            repo.description ||
            `${repo.language ? `${repo.language} · ` : ""}${formatRelativeDate(repo.pushed_at || repo.updated_at)}`}
        </small>

        <div className="mt-auto flex w-full items-end justify-between gap-2 pt-1">
          <small className="bx-muted truncate">{repo.language || "—"}</small>
          <span className="bx-go" aria-hidden="true">
            ↗
          </span>
        </div>
      </button>
    );
  }

  return (
    <div className="bx-wrap">
      <main className="bx">
        {/* LINHA 1-2, COL 1-2: HERO */}
        <section className="bx-card bx-w2 bx-hero">
          <div className="flex items-start justify-between gap-2">
            <span className="text-[clamp(20px,2vw,26px)] font-medium tracking-[-0.15em]">
              {siteConfig.brand}
            </span>
            <div className="text-right">
              <div className="bx-muted">{dayText || "\u00A0"}</div>
              <div className="text-[clamp(18px,1.8vw,24px)] leading-tight">
                {clockText || "--:--"}
              </div>
            </div>
          </div>

          <h1 className="bx-h1 mt-auto whitespace-pre-line">
            {siteConfig.headline}
          </h1>

          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <small className="bx-muted truncate uppercase">
              {loading
                ? `GITHUB · CONECTANDO @${username}...`
                : error
                  ? `GITHUB · ERRO`
                  : `GITHUB · @${data?.user.login ?? username} · ${visibleRepos.length} ${visibleRepos.length === 1 ? "APP" : "APPS"}`}
            </small>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                className="bx-pill-btn"
                onClick={() => setShowControls(true)}
              >
                Filtrar / @
              </button>
              <button
                type="button"
                className="bx-pill-btn"
                onClick={() => void loadGitHub(username, true)}
                disabled={loading}
                title="Atualizar dados do GitHub"
              >
                ↻
              </button>
            </div>
          </div>
        </section>

        {/* LINHA 1, COL 3: AVATAR */}
        <section
          className="bx-card relative items-center justify-center overflow-hidden !p-0"
          style={{
            background:
              avatarMode === 0 ? "var(--hi)" : currentFallbackAvatar.bg,
          }}
        >
          {avatarMode === 0 && data?.user.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={data.user.avatar_url}
              alt={`Avatar de @${data.user.login}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-3 text-center"
              style={{
                color:
                  avatarMode === 0 ? "var(--mut)" : currentFallbackAvatar.fg,
              }}
            >
              <span className="text-2xl font-medium tracking-widest">
                {avatarMode === 0 ? "G/P" : currentFallbackAvatar.face}
              </span>
              <small className="text-[11px] opacity-75">
                @{data?.user.login ?? username}
              </small>
            </div>
          )}

          <button
            type="button"
            onClick={() =>
              setAvatarMode((m) => (m + 1) % (AVATAR_STYLES.length + 1))
            }
            className="bx-pill-btn absolute right-2 bottom-2"
          >
            Outro
          </button>
        </section>

        {/* LINHA 1, COL 4: SITUAÇÃO */}
        <section className="bx-card justify-between">
          <div className="min-w-0">
            <small className="bx-muted">Situação</small>
            <h2 className="bx-h2 mt-1 flex items-center truncate">
              <i
                className="bx-dot"
                style={{ backgroundColor: situationSummary.dot }}
              />
              <span className="truncate">{situationSummary.headline}</span>
            </h2>
            <small className="bx-muted mt-1 block truncate">
              {error || situationSummary.sub}
            </small>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            {data?.user.html_url ? (
              <a
                href={data.user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="bx-muted truncate underline underline-offset-4"
              >
                @{data.user.login} ↗
              </a>
            ) : (
              <span />
            )}

            {totalPages > 1 && (
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  className="bx-pill-btn !px-2"
                  disabled={safePage === 0}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  aria-label="Página anterior"
                >
                  ‹
                </button>
                <small className="bx-muted">
                  {safePage + 1}/{totalPages}
                </small>
                <button
                  type="button"
                  className="bx-pill-btn !px-2"
                  disabled={safePage >= totalPages - 1}
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  aria-label="Próxima página"
                >
                  ›
                </button>
              </div>
            )}
          </div>
        </section>

        {/* LINHA 2, COL 3: SWITCH DE TEMA */}
        <button
          type="button"
          onClick={toggleTheme}
          className="bx-card bx-switch"
        >
          <span className="text-[clamp(22px,2.2vw,28px)] leading-none">
            {theme === "dark" ? "☾" : "☀"}
          </span>
          <small className="text-xs uppercase">
            {theme === "dark" ? "MODO CLARO" : "MODO ESCURO"}
          </small>
        </button>

        {/* LINHA 2, COL 4: PROJETO SLOT #1 (DESTAQUE) */}
        {renderProjectSlot(slots[0], 0)}

        {/* LINHA 3, COL 1-3: PROJETOS SLOTS #2, #3, #4 */}
        {renderProjectSlot(slots[1], 1)}
        {renderProjectSlot(slots[2], 2)}
        {renderProjectSlot(slots[3], 3)}

        {/* LINHA 3, COL 4: PRÓXIMA IDEIA (VAGA LIVRE) */}
        <a
          href="https://github.com/new"
          target="_blank"
          rel="noopener noreferrer"
          className="bx-card bx-slot"
        >
          <small className="bx-muted">Próxima ideia</small>
          <h2 className="bx-h2">Vaga livre</h2>
          <small className="bx-muted truncate">
            Criar novo repo no GitHub
          </small>
          <span className="bx-go" aria-hidden="true">
            +
          </span>
        </a>

        {/* LINHA 4, COL 1-2: DIÁRIO */}
        <section className="bx-card bx-w2 bx-light justify-center">
          <small className="bx-muted">{siteConfig.diaryLabel}</small>
          <h2 className="bx-h2 truncate">{siteConfig.diaryTitle}</h2>
          <small className="bx-muted line-clamp-2">{siteConfig.diaryText}</small>
        </section>

        {/* LINHA 4, COL 3-4: FERRAMENTAS / MINHA STACK */}
        <section className="bx-card bx-w2 justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <small className="bx-muted">Ferramentas</small>
              <h2 className="bx-h2 truncate">Minha stack</h2>
            </div>
            {selectedLang !== "all" && (
              <button
                type="button"
                className="bx-pill-btn"
                onClick={() => {
                  setSelectedLang("all");
                  setPage(0);
                }}
              >
                × {selectedLang}
              </button>
            )}
          </div>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {detectedStack.length > 0
              ? detectedStack.slice(0, 6).map(([lang, count]) => (
                  <button
                    key={lang}
                    type="button"
                    data-active={selectedLang === lang}
                    onClick={() => {
                      setSelectedLang((curr) => (curr === lang ? "all" : lang));
                      setPage(0);
                    }}
                    title={`${lang} (${count} ${count === 1 ? "repo" : "repos"})`}
                    className="bx-stack-btn"
                  >
                    {abbreviateLanguage(lang)}
                  </button>
                ))
              : siteConfig.fallbackStack.map((item) => (
                  <span key={item} className="bx-stack-btn cursor-default">
                    {item}
                  </span>
                ))}
          </div>
        </section>
      </main>

      {/* MODAL DE FILTROS & TROCA DE USUÁRIO (mantém tela principal 100vh limpa) */}
      {showControls && (
        <div
          className="bx-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ctrl-title"
          onClick={() => setShowControls(false)}
        >
          <div className="bx-modal" onClick={(e) => e.stopPropagation()}>
            <small className="bx-muted">CONFIGURAÇÃO RÁPIDA</small>
            <h2 id="ctrl-title" className="bx-h2 mt-1 text-lg">
              GitHub & Filtros
            </h2>

            <form
              className="mt-4 space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (userDraft.trim() && userDraft.trim() !== username) {
                  void loadGitHub(userDraft, true);
                }
                setShowControls(false);
              }}
            >
              <div>
                <small className="bx-muted mb-1 block">USUÁRIO DO GITHUB</small>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    className="bx-input"
                    value={userDraft}
                    onChange={(e) => setUserDraft(e.target.value)}
                    placeholder="brendozs"
                  />
                  <button type="submit" className="bx-pill-btn px-3">
                    Carregar
                  </button>
                </div>
              </div>

              <div>
                <small className="bx-muted mb-1 block">BUSCAR PROJETO</small>
                <input
                  type="text"
                  className="bx-input"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(0);
                  }}
                  placeholder="Nome, descrição, linguagem ou tag..."
                />
              </div>

              <div>
                <small className="bx-muted mb-1.5 block">ORDENAR POR</small>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ["updated", "Recentes"],
                      ["stars", "Estrelas"],
                      ["name", "A–Z"],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setSortBy(mode);
                        setPage(0);
                      }}
                      className="bx-pill-btn"
                      style={
                        sortBy === mode
                          ? {
                              background: "var(--fg)",
                              color: "var(--hi)",
                              borderColor: "var(--fg)",
                            }
                          : undefined
                      }
                    >
                      {label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setShowForks((v) => !v);
                      setPage(0);
                    }}
                    className="bx-pill-btn"
                    style={
                      showForks
                        ? {
                            background: "var(--fg)",
                            color: "var(--hi)",
                            borderColor: "var(--fg)",
                          }
                        : undefined
                    }
                  >
                    Forks: {showForks ? "sim" : "não"}
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowControls(false)}
                className="bx-pill-btn mt-4 w-full py-2.5"
              >
                Fechar
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DETALHADO DO PROJETO */}
      {selectedRepo && (
        <div
          className="bx-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dlg-title"
          onClick={() => setSelectedRepo(null)}
        >
          <div className="bx-modal" onClick={(e) => e.stopPropagation()}>
            {(() => {
              const note = siteConfig.repoNotes[selectedRepo.name];
              const status = inferRepoStatus(selectedRepo, note);
              const meta = STATUS_META[status];
              return (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <small className="bx-muted flex items-center">
                        <i
                          className="bx-dot"
                          style={{ backgroundColor: meta.color }}
                        />
                        {note?.statusLabel ?? meta.label}
                        {selectedRepo.language
                          ? ` · ${selectedRepo.language}`
                          : ""}
                      </small>
                      <h2 id="dlg-title" className="bx-h2 mt-1 text-lg">
                        {selectedRepo.name}
                      </h2>
                    </div>
                    <small className="bx-muted shrink-0">
                      ★ {formatCompactNumber(selectedRepo.stargazers_count)} · ⑂{" "}
                      {formatCompactNumber(selectedRepo.forks_count)}
                    </small>
                  </div>

                  <p className="mt-4">
                    <small className="bx-muted block">POR QUE FIZ</small>
                    <span>
                      {note?.why ||
                        selectedRepo.description ||
                        "Projeto publicado no GitHub sem descrição detalhada ainda."}
                    </span>
                  </p>

                  <p className="mt-3">
                    <small className="bx-muted block">ONDE TRAVOU / STATUS</small>
                    <span>
                      {note?.stuck ||
                        (selectedRepo.open_issues_count > 0
                          ? `${selectedRepo.open_issues_count} issue(s) aberta(s). Último push ${formatRelativeDate(selectedRepo.pushed_at || selectedRepo.updated_at)}.`
                          : `Última atualização ${formatRelativeDate(selectedRepo.pushed_at || selectedRepo.updated_at)}.`)}
                    </span>
                  </p>

                  <p className="mt-3">
                    <small className="bx-muted block">PRÓXIMO PASSO</small>
                    <span>
                      {note?.nextStep ||
                        (selectedRepo.topics.length > 0
                          ? `Tags: ${selectedRepo.topics.join(", ")}`
                          : "Adicionar detalhes em src/config/site.ts ou tags no GitHub.")}
                    </span>
                  </p>

                  <div className="mt-5 flex flex-col gap-2">
                    <div className="flex gap-2">
                      <a
                        href={selectedRepo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bx-pill-btn flex-1 py-2.5 text-center font-medium"
                        style={{
                          background: "var(--fg)",
                          color: "var(--hi)",
                          borderColor: "var(--fg)",
                        }}
                      >
                        Abrir no GitHub ↗
                      </a>
                      {selectedRepo.homepage && (
                        <a
                          href={normalizeUrl(selectedRepo.homepage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bx-pill-btn flex-1 py-2.5 text-center"
                        >
                          Demo ao vivo ↗
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedRepo(null)}
                      className="bx-pill-btn w-full py-2.5"
                    >
                      Fechar
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
