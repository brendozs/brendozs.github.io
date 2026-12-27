export type ProjectStatus =
  | "funciona"
  | "finalizado"
  | "obras"
  | "travado"
  | "aposentado";

export interface RepoNote {
  status?: ProjectStatus;
  statusLabel?: string;
  why?: string;
  stuck?: string;
  nextStep?: string;
  highlight?: boolean;
}

export interface PipelineStep {
  label: string;
  value: string;
  tone?: "cyan" | "emerald" | "amber" | "zinc";
}

export interface EbookItem {
  id: string;
  title: string;
  description: string;
  year: string;
  pages?: string;
  tags: string[];
  coverSrc?: string;
  previewUrl?: string;
}

export interface ShowcaseProject {
  id: string;
  name: string;
  kind: "app" | "technical";
  isPrivate?: boolean;
  badge: string;
  platforms: string[];
  stackTags: string[];
  description: string;
  pillText: string;
  chips: string[];
  gradient: string;
  accentGlow: string;
  /** Ícone oficial do app (ex: /projects/zapwrap-icon.png) */
  iconSrc?: string;
  /** Cópia HTML estática da tela inicial real do app (abre em tela cheia com toggle Desktop/Celular) */
  previewHtmlSrc?: string;
  /** Imagem de preview exibida dentro do modal visual interno */
  previewImageSrc?: string;
  mascoteSrc?: string;
  mascoteAlt?: string;
  /** Usado quando kind === "technical" para renderizar painel de arquitetura/pipeline */
  terminalCommand?: string;
  pipelineSteps?: PipelineStep[];
  status: ProjectStatus;
  statusLabel?: string;
  /** Data de início do projeto (ex: 21/12/2026) */
  startedAt: string;
  language: string;
  /** Deixe vazio para não expor nenhum link externo */
  liveUrl?: string;
  /** Preencha apenas para repositórios públicos que você queira expor */
  publicRepoUrl?: string;
  why: string;
  /** História pessoal: por que criei este projeto */
  whyCreated?: string;
  /** Lista do que foi construído no projeto */
  builtHighlights?: string[];
  /** História pessoal: por que parei ou encerrei o projeto (opcional) */
  whyStopped?: string;
  /** Título opcional da seção de parada/limitações */
  stoppedTitle?: string;
  /** Lista estruturada de motivos/limitações que levaram à pausa */
  stoppedPoints?: Array<{ title: string; detail: string }>;
  challenge: string;
  nextStep: string;
}

export const siteConfig = {
  /**
   * Usuário do GitHub usado apenas para avatar e métricas públicas
   */
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "brendozs",

  /**
   * Identidade pública do portfólio (visão para visitantes)
   */
  brand: "G/P",
  ownerName: "Brendo",
  roleSubtitle: "Apps, PWAs & Automações",
  availabilityText: "Disponível para projetos",

  /**
   * Canais de contato (exibidos no modal Contato — deixe vazio os que não quiser mostrar)
   */
  contact: {
    email: "",
    linkedin: "",
    github: "https://github.com/brendozs",
  },

  /**
   * Projetos exibidos no portfólio (sem expor links de repositórios privados).
   */
  showcaseProjects: [
    {
      id: "delima-analytics",
      name: "DeLima Analytics",
      kind: "app",
      isPrivate: true,
      badge: "Maior Projeto · Em Produção",
      platforms: ["PWA", "IA", "WEB"],
      stackTags: [
        "React 19",
        "TypeScript",
        "Express 5",
        "Supabase",
        "Gemini AI",
        "AWS S3",
        "Web Push",
      ],
      description:
        "Meu maior projeto: plataforma web (PWA) para análise de lotes automotivos alimentada pelo pipeline do SPC Scraper — com consulta FIPE, cálculo de viabilidade, Watchlist, AutoParts, Gemini AI, Web Push e relatórios PDF/Excel.",
      pillText: "Ver preview",
      chips: ["📊", "🤖", "🔔"],
      gradient:
        "linear-gradient(135deg, #0b141a 0%, #090d11 55%, #040507 100%)",
      accentGlow: "rgba(34, 211, 238, 0.16)",
      iconSrc: "/projects/delima/delima-icon-192.png",
      previewHtmlSrc: "/previews/delima.html",
      terminalCommand: "$ delima-analytics --pipeline spc -> supabase -> pwa",
      pipelineSteps: [
        {
          label: "INGESTÃO (SPC)",
          value: "Lotes coletados pelo SPC Scraper → Supabase",
          tone: "cyan",
        },
        {
          label: "ANÁLISE & FIPE",
          value: "Viabilidade, histórico, AutoParts e Gemini AI",
          tone: "emerald",
        },
        {
          label: "PWA & ALERTAS",
          value: "Watchlist, Widgets, Pregões e Web Push",
          tone: "emerald",
        },
        {
          label: "BACKEND & EXPORT",
          value: "Express 5 + AWS S3 + PDF / ExcelJS",
          tone: "amber",
        },
      ],
      status: "funciona",
      statusLabel: "Em Produção",
      startedAt: "25/02/2026",
      language: "TypeScript",
      why: "Plataforma central onde chegam e são analisados todos os dados coletados pelo SPC Scraper — reunindo consulta FIPE, viabilidade financeira, Watchlist, catálogo de peças (AutoParts), IA e relatórios completos em um PWA instalável.",
      whyCreated:
        "O DeLima Analytics é o meu maior projeto: nasceu para transformar os dados brutos coletados pelo SPC Scraper em uma plataforma completa de decisão e análise automotiva — com cálculo de viabilidade/FIPE, acompanhamento de pregões, Watchlist, catálogo AutoParts, alertas em tempo real via Web Push e análise assistida por IA.",
      builtHighlights: [
        "Integração ponta a ponta com o SPC Scraper via Supabase, centralizando histórico de veículos e lotes em tempo real.",
        "Consulta de Tabela FIPE, cálculo de viabilidade/margem, gráficos interativos (Recharts) e análise assistida com Gemini AI.",
        "PWA instalável com atalhos nativos (Watchlist, FIPE, AutoParts, Explorar Lotes), Widgets (Pregões de Hoje e Radar DeLima) e notificações Web Push.",
        "Backend próprio em Express 5 com mídia em AWS S3 e exportação profissional de relatórios em PDF (jsPDF) e planilhas Excel (ExcelJS).",
      ],
      challenge:
        "Orquestrar um ecossistema completo (ingestão automatizada do SPC Scraper, banco Supabase, backend Express 5, mídia em S3, IA e PWA offline-first com Web Push) mantendo a interface rápida e responsiva no celular e no desktop.",
      nextStep:
        "Evoluir automações de análise com IA, novos widgets de acompanhamento e refinamento contínuo de performance.",
    },
    {
      id: "zapwrap",
      name: "ZapWrap",
      kind: "app",
      isPrivate: true,
      badge: "Destaque",
      platforms: ["PWA", "WEB"],
      stackTags: ["TypeScript", "PWA", "Canvas 2D", "Tone.js", "100% Offline"],
      description:
        "Wrapped animado, Quiz \"Quem disse isso?!\", Raio-X, Cápsula do Tempo, Busca Turbinada e 20 perfis automáticos de conversa — 100% offline no celular.",
      pillText: "Ver preview",
      chips: ["🔒", "✨", "🎮"],
      gradient: "linear-gradient(135deg, #27272e 0%, #18181d 55%, #0e0e12 100%)",
      accentGlow: "rgba(228, 228, 236, 0.14)",
      iconSrc: "/projects/zapwrap-icon.png",
      previewHtmlSrc: "/previews/zapwrap.html",
      previewImageSrc: "/projects/zapwrap-portfolio-card.jpg",
      mascoteSrc: "/projects/zapwrap/mascote-clean.png",
      mascoteAlt: "Mascote do ZapWrap",
      status: "finalizado",
      statusLabel: "Finalizado · Pausado",
      startedAt: "23/12/2026",
      language: "TypeScript",
      why: "O Wrapped interativo do seu grupo ou conversa do WhatsApp: 20 perfis automáticos, trilha sonora procedural com Tone.js e Pôster PNG em alta resolução (9:16 e 1:1) em Canvas 2D — zero servidores e zero cadastro.",
      whyCreated:
        "Na verdade, o ZapWrap nem começou como um grande projeto — era só uma ideia vaga num tempo livre. Decidi tirar do papel sem nem saber ao certo se seria possível criar uma experiência no estilo Spotify Wrapped para conversas do WhatsApp rodando 100% no próprio aparelho (PWA estático, sem servidor e com custo zero). Conforme fui avançando, acabei esbarrando em várias limitações reais da web móvel que aprendi na prática durante o caminho. No fim, funcionou, rendeu bastante aprendizado e foi muito divertido montar.",
      builtHighlights: [
        "Parser local de exportações do WhatsApp (Android e iOS, com ou sem mídia).",
        "Classificação automática de perfil da conversa/grupo (casal, paquera, família, rapaziada, negócios/clientes, igreja, rivais, games, estudos, etc.).",
        "Entrega interativa em 8 slides estilo Stories com paletas dinâmicas, ilustrações exclusivas do mascote, trilha sonora procedural no navegador (Tone.js) e exportação em PNG (9:16 e 1:1).",
        "Painel extra com Quiz \"Quem disse isso?!\", Raio-X (horários, heatmap, esforço vs. vácuo), Cápsula do Tempo e Busca Turbinada.",
      ],
      stoppedTitle:
        "Por que parei · Limitações reais por ser um PWA 100% local (custo zero)",
      whyStopped:
        "O projeto funciona e está finalizado, mas decidi encerrar novas evoluções ao esbarrar nas barreiras naturais de um PWA estático sem backend:",
      stoppedPoints: [
        {
          title: "Sem integração direta com o WhatsApp",
          detail:
            "Um PWA não consegue ler conversas direto do app nem abrir a tela exata de exportação automaticamente — o usuário precisa exportar o arquivo manualmente e subir no site.",
        },
        {
          title: "Sem exportação confiável de vídeo animado (MP4/Reels) com música",
          detail:
            "Navegadores móveis (especialmente iOS/Safari) impõem fortes limitações para gravar canvas animado + áudio sincronizado no cliente, travando o compartilhável final em imagens PNG estáticas.",
        },
        {
          title: "Trilha sonora sem músicas reais",
          detail:
            "Sem backend, licenciamento ou biblioteca de áudio hospedada, a música precisa ser sintetizada em tempo real no navegador, o que não entrega o mesmo impacto de uma faixa comercial.",
        },
        {
          title: "Inteligência sem IA na nuvem (LLM)",
          detail:
            "Rodando 100% offline/local, a leitura do \"clima\" da conversa depende de regras e palavras-chave — não entende sarcasmo profundo, contexto complexo, nem transcreve áudios ou analisa o conteúdo das fotos.",
        },
        {
          title: "Limite de memória no navegador (.zip com mídia)",
          detail:
            "Arquivos grandes com muitas fotos/vídeos estouram facilmente a RAM do Safari no celular, obrigando a limitar o processamento de mídia.",
        },
        {
          title: "Compartilhamento nativo restrito",
          detail:
            "No iPhone (PWA), não dá para jogar o resultado direto nos Stories do Instagram ou Status do WhatsApp com um clique — depende de baixar a imagem ou usar a folha padrão de compartilhamento.",
        },
      ],
      challenge:
        "Processar arquivos .zip e .txt grandes de conversas direto no navegador do celular em menos de 1 segundo, mantendo 100% de privacidade sem backend.",
      nextStep:
        "Novos troféus interativos e polimento das animações do redesign.",
    },
    {
      id: "spc",
      name: "SPC Scraper",
      kind: "technical",
      isPrivate: true,
      badge: "⌘ PIPELINE · ESTUDO",
      platforms: ["NODE", "DOCKER", "CRON"],
      stackTags: ["Node.js", "TypeScript", "Puppeteer", "Supabase", "Docker", "GH Actions"],
      description:
        "Automação técnica em TypeScript que coleta e normaliza dados públicos de lotes de veículos em 6 fontes, alimentando o Supabase consumido pelo DeLima Analytics com agendamento via GitHub Actions.",
      pillText: "Ver preview",
      chips: ["TS", "PUP", "SQL"],
      gradient:
        "linear-gradient(135deg, #0b1320 0%, #111827 55%, #070b12 100%)",
      accentGlow: "rgba(228, 228, 236, 0.14)",
      terminalCommand: "$ spc-scraper --schedule",
      pipelineSteps: [
        { label: "FONTES", value: "6 scrapers modulares", tone: "cyan" },
        { label: "ENGINE", value: "Node + TS + Puppeteer", tone: "emerald" },
        { label: "BANCO", value: "Supabase Postgres", tone: "emerald" },
        { label: "EXECUÇÃO", value: "Docker + GH Actions", tone: "amber" },
      ],
      status: "funciona",
      statusLabel: "Pipeline",
      startedAt: "04/11/2026",
      language: "TypeScript",
      why: "Projeto privado de estudo para praticar automação, web scraping responsável (apenas dados públicos com pausas entre requisições) e modelagem de dados.",
      challenge:
        "Manter parsers e seletores resilientes entre 6 estruturas HTML distintas, com execução containerizada em Docker e rotina agendada.",
      nextStep:
        "Evoluir logs estruturados e alertas de saúde por fonte de coleta.",
    },
    {
      id: "clipstick",
      name: "ClipStick",
      kind: "app",
      isPrivate: true,
      badge: "Finalizado · Pausado",
      platforms: ["PWA", "DOCKER"],
      stackTags: ["Python", "SQLite", "FFmpeg", "yt-dlp", "PWA", "Docker"],
      description:
        "Do vídeo à figurinha animada do WhatsApp: baixe vídeos via link ou suba da galeria, corte o trecho e exporte em WebP 512×512 (<= 500 KB) direto do celular.",
      pillText: "Ver preview",
      chips: ["🎬", "✂️", "🎨"],
      gradient: "linear-gradient(124deg, #21493a 0%, #173429 55%, #10251d 100%)",
      accentGlow: "rgba(242, 97, 29, 0.18)",
      iconSrc: "/projects/clipstick/icon-192.png",
      previewHtmlSrc: "/previews/clipstick.html",
      status: "finalizado",
      statusLabel: "Finalizado · Pausado",
      startedAt: "21/12/2026",
      language: "Python",
      why: "Baixar vídeos rápidos da internet ou subir da galeria e transformar qualquer trecho em figurinha animada do WhatsApp (WebP 512×512 até 500 KB) direto pelo navegador/PWA.",
      whyCreated:
        "O ClipStick nasceu para resolver um problema prático do dia a dia: baixar vídeos rápidos da internet (YouTube, Instagram, TikTok, X, Vimeo) ou subir vídeos da galeria do celular e transformar qualquer trecho em figurinha animada do WhatsApp (WebP 512×512 até 500 KB) direto pelo navegador/PWA, sem depender de apps cheios de anúncios invasivos.",
      builtHighlights: [
        "Backend em Python + SQLite + FFmpeg empacotado em Docker (pronto para rodar local ou grátis no Hugging Face Spaces).",
        "Download de vídeos via URL (yt-dlp) e upload direto da galeria do celular (até 100 MB).",
        "Recorte de trecho e conversão automática para figurinha animada no padrão do WhatsApp (WebP 512×512, otimizado para <= 500 KB).",
        "Sistema de conta, créditos de download, tela de apresentação editorial e suporte a PWA instalável no iPhone/Android.",
        "Identidade visual autoral (verde floresta, laranja figurinha, creme papel, mascote próprio e logos em SVG/PNG).",
      ],
      stoppedTitle: "Por que parei · Limitações reais (por ser PWA / Web)",
      whyStopped:
        "O projeto está finalizado e funciona bem, mas decidi encerrar novas evoluções por conta das barreiras práticas do ecossistema web/PWA para figurinhas:",
      stoppedPoints: [
        {
          title: "Sem envio direto para o pacote de figurinhas do WhatsApp",
          detail:
            "O WhatsApp só aceita importação direta de packs de figurinhas via apps nativos (Android/iOS SDK); um PWA só consegue baixar o arquivo .webp ou abrir a folha padrão de compartilhamento do celular.",
        },
        {
          title: "Sem figurinhas com áudio",
          detail:
            "O formato WebP animado padrão de figurinhas não suporta faixa de áudio embutida no fluxo web/PWA.",
        },
        {
          title: "Instabilidade em downloads de redes sociais",
          detail:
            "Plataformas como YouTube, Instagram e TikTok bloqueiam IPs de servidores compartilhados com frequência, exigindo manutenção constante de cookies/yt-dlp.",
        },
      ],
      challenge:
        "Orquestrar download via yt-dlp, corte e compressão com FFmpeg para WebP 512×512 <= 500 KB dentro de um container Docker gratuito mantendo uma interface PWA rápida no iPhone.",
      nextStep: "Projeto finalizado e arquivado com aprendizado completo em FFmpeg, yt-dlp e Docker.",
    },
    {
      id: "zelo-app",
      name: "Zelo",
      kind: "app",
      isPrivate: true,
      badge: "Em Produção",
      platforms: ["PWA", "IA"],
      stackTags: ["React", "Vite", "TypeScript", "IA", "Neon Postgres"],
      description:
        "Workspace pessoal minimalista para notas, agenda, ponto, treinos e planos de rotina guiados por IA — rápido, offline-first e com banco Neon PostgreSQL.",
      pillText: "Ver preview",
      chips: ["📝", "✅", "🏆"],
      gradient: "linear-gradient(124deg, #121417 0%, #0b0d0f 55%, #08090b 100%)",
      accentGlow: "rgba(198, 244, 85, 0.16)",
      iconSrc: "/projects/zelo/zelo-icone-app-192.png",
      previewHtmlSrc: "/previews/zelo.html",
      status: "funciona",
      statusLabel: "Em Produção",
      startedAt: "21/12/2026",
      language: "TypeScript",
      why: "Centralizar notas, agenda, controle de ponto, treinos e rotina guiada por IA em um workspace pessoal minimalista e offline-first.",
      challenge:
        "Integrar múltiplos módulos (ponto, tarefas, treinos, notas e IA) mantendo o PWA ultra-rápido no iPhone e desktop com Neon PostgreSQL.",
      nextStep: "Evoluir planos semanais adaptativos de rotina com IA.",
    },
  ] as ShowcaseProject[],

  /**
   * E-books autorais exibidos na página dedicada de E-books.
   */
  ebooks: [] as EbookItem[],

  /**
   * Notas personalizadas por nome exato de repositório público do GitHub (opcional).
   */
  repoNotes: {} as Record<string, RepoNote>,
};
