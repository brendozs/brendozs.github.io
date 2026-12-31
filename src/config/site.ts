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

export interface EbookComponentItem {
  tag: string;
  title: string;
  detail: string;
}

export interface EbookPreviewSlide {
  label: string;
  heading: string;
  body: string;
  quote?: string;
}

export interface EbookItem {
  id: string;
  title: string;
  titleHighlight?: string;
  kicker: string;
  subtitle: string;
  description: string;
  year: string;
  format: string;
  coverSrc: string;
  portraitSrc?: string;
  tags: string[];
  components: EbookComponentItem[];
  previewSlides: EbookPreviewSlide[];
}

export interface ShowcaseProject {
  id: string;
  name: string;
  kind: "app" | "technical" | "script";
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
  /** Quando true, abre sempre em tela cheia Desktop (sem opção de celular / iPhone no canto) */
  desktopOnly?: boolean;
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
  /** Arquivo local pronto para download direto (ex: /downloads/watermark-gerador-v2.zip) */
  downloadUrl?: string;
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
    steam: "https://steamcommunity.com/profiles/76561198374575623/",
    discord: "https://discord.com/users/278961913277448192",
    spotify: "https://open.spotify.com/user/bkwla0ydm26wezcemyrmid3x7",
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
      iconSrc: "/projects/delima/delima-icon-192.webp",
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
      iconSrc: "/projects/zapwrap-icon.webp",
      previewHtmlSrc: "/previews/zapwrap.html",
      previewImageSrc: "/projects/zapwrap-portfolio-card.jpg",
      mascoteSrc: "/projects/zapwrap/mascote-clean.webp",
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
      iconSrc: "/projects/clipstick/icon-192.webp",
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
      iconSrc: "/projects/zelo/zelo-icone-app-192.webp",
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
    {
      id: "watermark",
      name: "Watermark",
      kind: "script",
      isPrivate: true,
      badge: "Desktop · v2",
      platforms: ["Windows", "Python"],
      stackTags: ["Python", "Tkinter", "Pillow", "Desktop"],
      description:
        "Utilitário desktop em Python (Tkinter + Pillow) para aplicar marca d'água em lote (até 5 fotos) com prévia ao vivo de opacidade, ângulo, espaçamento e tamanho do logo.",
      pillText: "Testar preview",
      chips: ["💧", "🐍", "↓ ZIP"],
      gradient: "linear-gradient(128deg, #0c1626 0%, #09101c 56%, #060911 100%)",
      accentGlow: "rgba(0, 132, 255, 0.24)",
      iconSrc: "/projects/watermark/icon-192.webp",
      previewHtmlSrc: "/previews/watermark.html",
      downloadUrl: "/downloads/watermark-gerador-v2.zip",
      status: "finalizado",
      statusLabel: "Finalizado · Download",
      startedAt: "10/01/2025",
      language: "Python",
      why: "Aplicar marca d'água diagonal em lote com controle preciso de opacidade, rotação, espaçamento e prévia instantânea antes de salvar as fotos.",
      whyCreated:
        "Criei primeiro uma versão simples em 07/01/2025 (apply watermark) que processava apenas 1 foto por vez sem prévia. Três dias depois (10/01/2025), evoluí para esta versão v2 completa (app.py) com processamento em lote de até 5 imagens, prévia ao vivo no canvas, escolha da pasta de destino e ícone próprio (BS).",
      builtHighlights: [
        "Processamento em lote de até 5 fotos simultâneas (PNG, JPG e JPEG) com sufixo automático -w.",
        "Prévia em tempo real no Tkinter Canvas atualizando instantaneamente ao mexer em opacidade, ângulo, espaçamento e largura do logo.",
        "Seletor de pasta de saída e conversão automática RGBA → RGB ao salvar JPEG.",
        "Disponível para download direto (.zip) com app.py, ico.ico, requirements.txt e guia de execução.",
      ],
      challenge:
        "Manter a transparência alfa do logo preservada durante o redimensionamento, ajuste de opacidade e rotação diagonal repetida sobre imagens de diferentes proporções.",
      nextStep: "Versão v2 finalizada e disponibilizada para download direto no arquivo.",
    },
    {
      id: "conversor-excel",
      name: "Conversor Excel",
      kind: "script",
      isPrivate: true,
      badge: "Desktop · Excel",
      platforms: ["Windows", "Python"],
      stackTags: ["Python", "Tkinter", "OpenPyXL", "Metrologia"],
      description:
        "Utilitário desktop em Python (Tkinter + OpenPyXL) para conversão de 13 unidades de pressão, cálculo de sinal (4–20mA / 0–10V / 0–5V) e geração de pontos de calibração exportados direto em .xlsx.",
      pillText: "Testar preview",
      chips: ["📊", "🐍", "↓ ZIP"],
      gradient: "linear-gradient(128deg, #0b1f15 0%, #08150f 56%, #050c08 100%)",
      accentGlow: "rgba(33, 163, 102, 0.24)",
      iconSrc: "/projects/conversor-excel/icon-192.webp",
      previewHtmlSrc: "/previews/conversor-excel.html",
      downloadUrl: "/downloads/conversor-excel-v2.zip",
      status: "finalizado",
      statusLabel: "Finalizado · Download",
      startedAt: "20/06/2024",
      language: "Python",
      why: "Automatizar conversões técnicas de pressão e geração de tabelas de pontos de temperatura/sinal (4–20mA, 0–10V e 0–5V) exportando direto para planilhas Excel (.xlsx).",
      whyCreated:
        "Desenvolvi este utilitário em junho de 2024 para agilizar cálculos recorrentes de instrumentação e calibração. Comecei com o Conversor.py puro em Tkinter, testei exportação com pandas/CSV (teste.py) e finalizei na última versão (teste2.py, 20/06/2024) usando OpenPyXL para gerar arquivos Excel (.xlsx) limpos e leves.",
      builtHighlights: [
        "Conversão instantânea entre 13 unidades de pressão (Pa, atm, bar, psi, mmHg, kgf/cm², kPa, mmca, mca, mbar, mmH2O, kgf e kgf/mm²) com botão Inverter.",
        "Cálculo de ângulo de referência / escala secundária e conversão Faixa × Sinal (4–20mA, 0–10V e 0–5V).",
        "Gerador de pontos de calibração de temperatura com exportação direta para Excel (.xlsx) via OpenPyXL.",
        "Disponível para download direto (.zip) pronto para rodar em Python.",
      ],
      challenge:
        "Substituir a dependência pesada de pandas por OpenPyXL puro mantendo precisão nas fórmulas de conversão e geração direta da planilha .xlsx.",
      nextStep: "Última versão (OpenPyXL) finalizada e disponível para download direto.",
    },
    {
      id: "animeverse",
      name: "AnimeVerse",
      kind: "app",
      isPrivate: true,
      badge: "Arquivo · 2024",
      platforms: ["Web", "HTML/CSS"],
      stackTags: ["HTML5", "CSS3", "JavaScript", "Swiper.js"],
      description:
        "Um dos meus primeiros projetos web: catálogo e vitrine interativa de animes com carrossel hero animado, sliders de populares/clássicos e páginas de episódios.",
      pillText: "Ver preview",
      chips: ["🎬", "⚡", "2024"],
      gradient: "linear-gradient(124deg, #1b1138 0%, #0e0e25 55%, #080918 100%)",
      accentGlow: "rgba(0, 202, 142, 0.2)",
      iconSrc: "/projects/animeverse/icon-192.webp",
      previewHtmlSrc: "/previews/animeverse/animes/deadman-wonderland/1.html",
      status: "aposentado",
      statusLabel: "Arquivo · 2024",
      startedAt: "24/04/2024",
      language: "JavaScript",
      why: "Um dos primeiros projetos que construí para praticar front-end puro (HTML, CSS, JavaScript e Swiper.js), montando um catálogo visual de animes com sliders e páginas de episódios.",
      whyCreated:
        "O AnimeVerse nasceu em abril de 2024 quando eu estava explorando front-end na prática: criar uma interface completa de catálogo de animes do zero com HTML, CSS e JavaScript puro, carrossel hero interativo e listas de episódios.",
      builtHighlights: [
        "Barra de navegação flutuante com identidade visual própria (logo AnimeVerse).",
        "Carrossel hero interativo com sinopses e troca dinâmica de slides em JavaScript puro.",
        "Sliders responsivos de animes populares e clássicos com Swiper.js + layout de página de episódios.",
      ],
      stoppedTitle: "Arquivo histórico · Evolução (2024 → 2026)",
      whyStopped:
        "Guardo o AnimeVerse no portfólio como marco de evolução técnica — foi a base de front-end puro antes de evoluir para React 19, TypeScript, PWAs completos, Docker e arquiteturas full-stack como o DeLima Analytics.",
      challenge:
        "Estruturar responsividade, sliders com Swiper.js e múltiplas páginas de episódios usando apenas HTML, CSS e JavaScript vanilla.",
      nextStep: "Mantido como arquivo histórico de 2024 no portfólio.",
    },
    {
      id: "club-penguin-foguinho",
      name: "Club Penguin Foguinho",
      kind: "app",
      isPrivate: true,
      badge: "Origem · 2012",
      platforms: ["Desktop", "HTML/CSS"],
      stackTags: ["HTML5", "CSS3", "Blogger", "Arquivo 2012"],
      description:
        "Inspirado no clássico Portal Club Penguin em 2012 — comecei na infância com um amigo que manjava muito e, mais de 10 anos depois, já adulto, matei a vontade de refazer o layout do zero.",
      pillText: "Abrir arquivo",
      chips: ["🐧", "🔥", "2012"],
      gradient: "linear-gradient(124deg, #0b3a17 0%, #072310 55%, #05130a 100%)",
      accentGlow: "rgba(251, 146, 60, 0.24)",
      iconSrc: "/projects/club-penguin-foguinho/icon-192.webp",
      previewHtmlSrc: "/previews/club-penguin-foguinho/index.html",
      liveUrl: "https://foguinho-do-cp.blogspot.com/",
      status: "aposentado",
      statusLabel: "Arquivo · 2012",
      startedAt: "2012",
      language: "HTML/CSS",
      why: "Inspirado no Portal Club Penguin em 2012 — a primeira versão saiu com ajuda de um amigo, e mais de 10 anos depois voltei já adulto só para matar a vontade de infância e montar o layout do jeito que eu sempre quis.",
      whyCreated:
        "Eu jogava muito Club Penguin na infância, e naquela época existiam vários blogs da comunidade com aqueles clássicos chats da UOL onde a galera se reunia. Bateu a vontade de ter o meu próprio blog também — e a minha grande inspiração lá em 2012 era o Portal Club Penguin (portalclubp.blogspot.com).\n\nComo eu ainda não tinha capacidade de montar um layout daqueles sozinho, tirei a primeira versão do papel (a do vídeo!) junto com um amigo que manjava muito. Depois de uns bons anos — mais de uma década na real — já maior de idade, bateu a nostalgia e resolvi matar a vontade de infância: sentei para recriar aquele layout inspirado no Portal do zero em HTML e CSS.",
      builtHighlights: [
        "Identidade visual autoral (Logo Club Penguin Foguinho + banners de Guias, Senhas, Jogos e Spoiler).",
        "Layout clássico desktop inspirado na era de ouro dos blogs de Club Penguin (2012), com barra de navegação e widget de Pin da Semana.",
        "Recriação nostálgica em HTML5 e CSS3 puro (maio de 2024) + player reservado para o vídeo da primeira versão.",
      ],
      stoppedTitle: "Arquivo Histórico · Vontade de Infância Realizada",
      whyStopped:
        "Não era para virar produto nem nada sério — foi pura nostalgia e diversão para fechar um ciclo de infância. Guardo aqui no arquivo pessoal porque foi literalmente onde a faísca de criar coisas na web começou.",
      challenge:
        "Resgatar a estética clássica de 2012 dos blogs de Club Penguin e finalmente construir o layout que eu não conseguia fazer na infância.",
      nextStep: "Preservado como relíquia histórica (somente Desktop) no arquivo pessoal.",
    },
  ] as ShowcaseProject[],

  /**
   * E-books autorais exibidos na estante editorial dedicada de E-books.
   */
  ebooks: [
    {
      id: "soltar-nao-e-fraqueza",
      title: "Soltar Não",
      titleHighlight: "É Fraqueza",
      kicker: "ABSTINÊNCIA EMOCIONAL · MÉTODO 3 FASES",
      subtitle:
        "Como parar de pensar em quem viciou seu cérebro — e retomar o controle de verdade",
      description:
        "Guia editorial em 3 fases de neurociência e psicologia para superar a abstinência emocional — com página de vendas, checklist diário e guia SOS em PDF.",
      year: "2026",
      format: "HTML → PDF · 3 Fases · +2 Bônus",
      coverSrc: "/ebooks/soltar-nao-e-fraqueza/capa-abstinencia-emocional.jpg",
      portraitSrc: "/ebooks/soltar-nao-e-fraqueza/capa-retrato-limpo.jpg",
      tags: ["Psicologia", "Neurociência", "HTML → PDF", "Editorial"],
      components: [
        {
          tag: "E-BOOK PRINCIPAL",
          title: "Método 3 Fases (PDF)",
          detail:
            "Explicação neurobiológica do apego, protocolo de desmame dopaminérgico e reconstrução emocional passo a passo.",
        },
        {
          tag: "BÔNUS 01 · PDF",
          title: "Checklist Diário",
          detail:
            "Folha de acompanhamento diário para mapear gatilhos, registrar vitórias silenciosas e quebrar o ciclo de checagem.",
        },
        {
          tag: "BÔNUS 02 · PDF",
          title: "Guia SOS de Crise",
          detail:
            "Protocolo rápido de bolso para os momentos de recaída aguda e impulso de mandar mensagem de madrugada.",
        },
        {
          tag: "EXPERIÊNCIA WEB",
          title: "Página de Vendas Editorial",
          detail:
            "Landing page autoral desenhada na mesma paleta ameixa, dourado e lilás com tipografia editorial.",
        },
      ],
      previewSlides: [
        {
          label: "PÁGINA 01 · ABERTURA",
          heading: "Você não está fraca. Você está em abstinência.",
          body: "Quando um vínculo intenso se rompe, o cérebro não reage apenas com tristeza — ele dispara os mesmos circuitos de recompensa e urgência associados à abstinência química. Entender isso tira o peso da culpa e devolve clareza para agir.",
          quote:
            "“Parar de olhar para trás não apaga o que você sentiu — apenas devolve o volante da sua mente para você.”",
        },
        {
          label: "PÁGINA 02 · FASE 01",
          heading: "Descompressão & Corte de Gatilhos",
          body: "Antes de tentar esquecer, é preciso interromper as micro-doses diárias que reativam o circuito: checar redes, reler conversas antigas e alimentar cenários hipotéticos. A Fase 1 organiza um protocolo limpo para baixar o ruído mental.",
          quote:
            "Checklist prático + mapa de gatilhos incluídos no material completo.",
        },
        {
          label: "PÁGINA 03 · FASES 02 & 03",
          heading: "Reprogramação & Retomada de Controle",
          body: "Com a urgência sob controle, a Fase 2 substitui o vazio por novas âncoras de dopamina saudável e a Fase 3 consolida limites claros para não repetir o mesmo padrão afetivo no futuro.",
          quote:
            "Amostra de preview editorial — o conteúdo completo e os 2 bônus em PDF acompanham a edição integral.",
        },
      ],
    },
  ] as EbookItem[],

  /**
   * Notas personalizadas por nome exato de repositório público do GitHub (opcional).
   */
  repoNotes: {} as Record<string, RepoNote>,
};
