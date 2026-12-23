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

function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function GarageBento() {
  // Tema claro/escuro
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Relógio ao vivo
  const [dayText, setDayText] = useState("");
  const [clockText, setClockText] = useState("");

  // GitHub state
  const [username, setUsername] = useState(siteConfig.githubUsername);
  const [userDraft, setUserDraft] = useState(siteConfig.githubUsername);
  const [showUserEditor, setShowUserEditor] = useState(false);
  const [data, setData] = useState<GitHubPortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Avatar mode: 0 = foto real do GitHub, >0 = estilos minimalistas locais
  const [avatarMode, setAvatarMode] = useState(0);

  // Filtros
  const [search, setSearch] = useState("");
  const [selectedLang, setSelectedLang] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortMode>("updated");
  const [showForks, setShowForks] = useState(false);

  // Modal do projeto selecionado
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);

  // Inicializa tema salvo + query string ?user=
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

  // Relógio ao vivo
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

  // Fechar modal com ESC
  useEffect(() => {
    if (!selectedRepo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedRepo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedRepo]);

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
      setAvatarMode(0);

      const url = new URL(window.location.href);
      if (result.user.login.toLowerCase() === siteConfig.githubUsername.toLowerCase()) {
        url.searchParams.delete("user");
      } else {
        url.searchParams.set("user", result.user.login);
      }
      window.history.replaceState({}, "", url.toString());
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erro ao conectar com o GitHub."
      );
    } finally {
      setLoading(false);
    }
  }

  // Repositórios visíveis (respeitando forks)
  const visibleRepos = useMemo(() => {
    if (!data) return [];
    return data.repos.filter((repo) => (showForks ? true : !repo.fork));
  }, [data, showForks]);

  // Resumo de situação para o card "Situação"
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

  // Stack extraída automaticamente dos repositórios do GitHub
  const detectedStack = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of visibleRepos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [visibleRepos]);

  // Repositórios filtrados e ordenados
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

  const currentFallbackAvatar =
    AVATAR_STYLES[(avatarMode - 1) % AVATAR_STYLES.length];

  return (
    <div className="bx-wrap">
      <main className="bx">
        {/* 1. HERO (2 cols x 2 rows no desktop) */}
        <section className="bx-card bx-w2 bx-hero">
          <div className="flex items-start justify-between gap-2">
            <span className="text-[26px] font-medium tracking-[-0.15em]">
              {siteConfig.brand}
            </span>
            <div className="text-right">
              <div className="text-xs">{dayText || "\u00A0"}</div>
              <div className="text-2xl leading-tight">{clockText || "--:--"}</div>
            </div>
          </div>

          <h1 className="bx-h1 mt-auto whitespace-pre-line">
            {siteConfig.headline}
          </h1>

          {/* Rodapé GitHub status + troca rápida */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <small className="bx-muted uppercase">
              {loading
                ? `GITHUB · CONECTANDO @${username}...`
                : error
                  ? `GITHUB · ERRO AO CONECTAR`
                  : `GITHUB · @${data?.user.login ?? username} · ${visibleRepos.length} ${visibleRepos.length === 1 ? "APP" : "APPS"}`}
            </small>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                className="bx-pill-btn"
                onClick={() => setShowUserEditor((v) => !v)}
              >
                {showUserEditor ? "Fechar" : "Trocar @"}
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

          {showUserEditor && (
            <form
              className="mt-2 flex gap-1.5"
              onSubmit={(e) => {
                e.preventDefault();
                setShowUserEditor(false);
                void loadGitHub(userDraft, true);
              }}
            >
              <input
                type="text"
                className="bx-input"
                value={userDraft}
                onChange={(e) => setUserDraft(e.target.value)}
                placeholder="usuario-github"
                aria-label="Usuário do GitHub"
              />
              <button type="submit" className="bx-pill-btn shrink-0 px-3">
                Ir
              </button>
            </form>
          )}

          {error && (
            <small className="text-xs text-red-600 dark:text-red-400">
              {error}
            </small>
          )}
        </section>

        {/* 2. AVATAR */}
        <section
          className="bx-card relative min-h-[190px] items-center justify-center overflow-hidden !p-0"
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
              className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center"
              style={{
                color:
                  avatarMode === 0
                    ? "var(--mut)"
                    : currentFallbackAvatar.fg,
              }}
            >
              <span className="text-3xl font-medium tracking-widest">
                {avatarMode === 0 ? "G/P" : currentFallbackAvatar.face}
              </span>
              <small className="text-xs opacity-75">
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

        {/* 3. SITUAÇÃO */}
        <section className="bx-card justify-between">
          <div>
            <small className="bx-muted">Situação</small>
            <h2 className="bx-h2 mt-1 flex items-center">
              <i
                className="bx-dot"
                style={{ backgroundColor: situationSummary.dot }}
              />
              {situationSummary.headline}
            </h2>
            <small className="bx-muted mt-1 block">
              {situationSummary.sub}
            </small>
          </div>
          {data?.user.html_url && (
            <a
              href={data.user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="bx-muted mt-2 inline-block underline underline-offset-4"
            >
              github.com/{data.user.login} ↗
            </a>
          )}
        </section>

        {/* 4. SWITCH DE TEMA */}
        <button
          type="button"
          onClick={toggleTheme}
          className="bx-card bx-switch"
        >
          <span className="text-[28px] leading-none">
            {theme === "dark" ? "☾" : "☀"}
          </span>
          <small className="text-xs uppercase">
            {theme === "dark" ? "MODO CLARO" : "MODO ESCURO"}
          </small>
        </button>

        {/* 5. CARDS DOS PROJETOS DO GITHUB */}
        {loading && !data ? (
          <>
            <div className="bx-card min-h-[140px] justify-between opacity-70">
              <small className="bx-muted">Carregando...</small>
              <h2 className="bx-h2">Buscando repositórios</h2>
            </div>
            <div className="bx-card min-h-[140px] justify-between opacity-50">
              <small className="bx-muted">GitHub API</small>
              <h2 className="bx-h2">@{username}</h2>
            </div>
          </>
        ) : (
          filteredRepos.map((repo, idx) => {
            const note = siteConfig.repoNotes[repo.name];
            const status = inferRepoStatus(repo, note);
            const meta = STATUS_META[status];
            const isHighlighted = note?.highlight || idx === 0;

            return (
              <button
                key={repo.id}
                type="button"
                onClick={() => setSelectedRepo(repo)}
                className={`bx-card min-h-[148px] ${
                  isHighlighted ? "bx-light" : ""
                }`}
              >
                <small className="bx-muted flex items-center justify-between gap-2 w-full">
                  <span className="flex items-center truncate">
                    <i
                      className="bx-dot"
                      style={{ backgroundColor: meta.color }}
                    />
                    {note?.statusLabel ?? meta.label}
                  </span>
                  {repo.stargazers_count > 0 && (
                    <span className="shrink-0">
                      ★ {formatCompactNumber(repo.stargazers_count)}
                    </span>
                  )}
                </small>

                <h2 className="bx-h2">{repo.name}</h2>

                <small className="bx-muted line-clamp-2">
                  {note?.nextStep ||
                    repo.description ||
                    `${repo.language ? `${repo.language} · ` : ""}${formatRelativeDate(repo.pushed_at || repo.updated_at)}`}
                </small>

                <div className="mt-auto flex w-full items-end justify-between pt-2">
                  <small className="bx-muted text-[11px]">
                    {repo.language || "—"}
                  </small>
                  <span className="bx-go" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </button>
            );
          })
        )}

        {/* 6. PRÓXIMA IDEIA (VAGA LIVRE) */}
        <a
          href="https://github.com/new"
          target="_blank"
          rel="noopener noreferrer"
          className="bx-card min-h-[148px]"
        >
          <small className="bx-muted">Próxima ideia</small>
          <h2 className="bx-h2">Vaga livre</h2>
          <small className="bx-muted">Criar novo repositório no GitHub</small>
          <span className="bx-go" aria-hidden="true">
            +
          </span>
        </a>

        {/* 7. DIÁRIO (2 cols) */}
        <section className="bx-card bx-w2 bx-light">
          <small className="bx-muted">{siteConfig.diaryLabel}</small>
          <h2 className="bx-h2">{siteConfig.diaryTitle}</h2>
          <small className="bx-muted">{siteConfig.diaryText}</small>
        </section>

        {/* 8. FERRAMENTAS / MINHA STACK (2 cols - clicável para filtrar!) */}
        <section className="bx-card bx-w2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <small className="bx-muted">Ferramentas</small>
              <h2 className="bx-h2">Minha stack</h2>
            </div>
            {selectedLang !== "all" && (
              <button
                type="button"
                className="bx-pill-btn"
                onClick={() => setSelectedLang("all")}
              >
                Limpar ({selectedLang})
              </button>
            )}
          </div>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {detectedStack.length > 0
              ? detectedStack.map(([lang, count]) => (
                  <button
                    key={lang}
                    type="button"
                    data-active={selectedLang === lang}
                    onClick={() =>
                      setSelectedLang((curr) => (curr === lang ? "all" : lang))
                    }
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

        {/* 9. BARRA DE BUSCA E ORDENAÇÃO (integrada no Bento) */}
        <section className="bx-card bx-w4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar app por nome, descrição, linguagem ou tag..."
              aria-label="Buscar projetos"
              className="bx-input flex-1"
            />
            <div className="flex flex-wrap items-center gap-1.5">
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
                  onClick={() => setSortBy(mode)}
                  className="bx-pill-btn"
                  style={
                    sortBy === mode
                      ? {
                          background: "var(--fg)",
                          color: "var(--card)",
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
                onClick={() => setShowForks((v) => !v)}
                className="bx-pill-btn"
                style={
                  showForks
                    ? {
                        background: "var(--fg)",
                        color: "var(--card)",
                        borderColor: "var(--fg)",
                      }
                    : undefined
                }
              >
                Forks: {showForks ? "sim" : "não"}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* MODAL DETALHADO DO PROJETO (mesmo visual do dialog do garagem.html) */}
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
