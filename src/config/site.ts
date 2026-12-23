export type ProjectStatus = "funciona" | "obras" | "travado" | "aposentado";

export interface RepoNote {
  status?: ProjectStatus;
  statusLabel?: string;
  why?: string;
  stuck?: string;
  nextStep?: string;
  highlight?: boolean;
}

export const siteConfig = {
  /**
   * Usuário padrão do GitHub (pode ser trocado na interface ou via ?user=...)
   */
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "brendozs",

  /**
   * Identidade da Garagem de Projetos
   */
  brand: "G/P",
  headline:
    "Olá 👋\nEsta é a minha garagem de apps: o que fiz, por quê e onde travou.",

  /**
   * Card de Diário
   */
  diaryLabel: "Diário",
  diaryTitle: "O que mais me trava",
  diaryText: "Login, envio de fotos e escopo grande demais.",

  /**
   * Stack padrão exibida caso o perfil ainda tenha poucas linguagens detectadas
   */
  fallbackStack: ["TS", "JS", "Py", "Dart"],

  /**
   * Notas personalizadas por nome exato do repositório do GitHub (opcional).
   * Qualquer repositório público do GitHub aparece automaticamente mesmo sem nota aqui.
   */
  repoNotes: {} as Record<string, RepoNote>,
};
