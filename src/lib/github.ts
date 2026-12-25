import type { ProjectStatus, RepoNote } from "@/config/site";

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  topics: string[];
  fork: boolean;
  archived: boolean;
  updated_at: string;
  pushed_at: string;
  created_at: string;
}

export interface GitHubPortfolioData {
  user: GitHubUser;
  repos: GitHubRepo[];
  totalStars: number;
  fetchedAt: string;
}

export const STATUS_META: Record<
  ProjectStatus,
  { label: string; color: string }
> = {
  funciona: { label: "Funciona", color: "#3fbf6f" },
  finalizado: { label: "Finalizado · Pausado", color: "#a1a1aa" },
  obras: { label: "Em obras", color: "#e0a100" },
  travado: { label: "Travado", color: "#ff7a6b" },
  aposentado: { label: "Aposentado", color: "#8b6fe8" },
};

const LANG_ABBR: Record<string, string> = {
  TypeScript: "TS",
  JavaScript: "JS",
  Python: "Py",
  Dart: "Dart",
  Rust: "Rs",
  Go: "Go",
  Java: "Java",
  "C#": "C#",
  "C++": "C++",
  HTML: "HTML",
  CSS: "CSS",
  Swift: "Sw",
  Kotlin: "Kt",
  PHP: "PHP",
  Ruby: "Rb",
  Shell: "Sh",
  Vue: "Vue",
  Svelte: "Sv",
};

export function abbreviateLanguage(lang: string): string {
  return LANG_ABBR[lang] ?? lang.slice(0, 4);
}

export function inferRepoStatus(
  repo: GitHubRepo,
  note?: RepoNote
): ProjectStatus {
  if (note?.status) return note.status;
  if (repo.archived) return "aposentado";

  const topics = repo.topics.map((t) => t.toLowerCase());
  if (topics.some((t) => ["travado", "blocked", "stuck", "pausado"].includes(t))) {
    return "travado";
  }
  if (topics.some((t) => ["wip", "em-obras", "building", "draft"].includes(t))) {
    return "obras";
  }
  if (topics.some((t) => ["archived", "aposentado", "deprecated"].includes(t))) {
    return "aposentado";
  }

  // Se teve commit recente nos últimos 21 dias e ainda não tem homepage, marca como "Em obras"
  const daysSincePush =
    (Date.now() - new Date(repo.pushed_at || repo.updated_at).getTime()) /
    (1000 * 60 * 60 * 24);
  if (daysSincePush <= 21 && !repo.homepage) {
    return "obras";
  }

  return "funciona";
}

export function daysSince(isoDate: string): number {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

const CACHE_TTL_MS = 30 * 60 * 1000;

export async function fetchGitHubPortfolioClient(
  rawUsername: string,
  options?: { bypassCache?: boolean }
): Promise<GitHubPortfolioData> {
  const username = rawUsername.trim().replace(/^@/, "");
  if (!username || !/^[a-zA-Z0-9-]+$/.test(username)) {
    throw new Error("Nome de usuário do GitHub inválido.");
  }

  const cacheKey = `gp_github_${username.toLowerCase()}`;

  if (!options?.bypassCache && typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as GitHubPortfolioData;
        const age = Date.now() - new Date(parsed.fetchedAt).getTime();
        if (age < CACHE_TTL_MS) {
          return parsed;
        }
      }
    } catch {
      // ignora erro de storage
    }
  }

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
  };

  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers,
    }),
    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&direction=desc&per_page=100&type=owner`,
      { headers }
    ),
  ]);

  if (userRes.status === 404) {
    throw new Error(`Usuário "@${username}" não encontrado no GitHub.`);
  }
  if (userRes.status === 403 || reposRes.status === 403) {
    throw new Error(
      "Limite da API pública do GitHub atingido (60 req/h). Tente novamente em alguns minutos."
    );
  }
  if (!userRes.ok || !reposRes.ok) {
    throw new Error("Não foi possível carregar os dados do GitHub agora.");
  }

  const user = (await userRes.json()) as GitHubUser;
  const rawRepos = (await reposRes.json()) as GitHubRepo[];

  const repos = rawRepos.map((repo) => ({
    ...repo,
    topics: Array.isArray(repo.topics) ? repo.topics : [],
  }));

  const totalStars = repos
    .filter((r) => !r.fork)
    .reduce((sum, r) => sum + r.stargazers_count, 0);

  const result: GitHubPortfolioData = {
    user,
    repos,
    totalStars,
    fetchedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(cacheKey, JSON.stringify(result));
    } catch {
      // ignora se storage estiver cheio
    }
  }

  return result;
}
