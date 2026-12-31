"use client";

import { useEffect, useState, type ReactNode } from "react";

interface DiscordProfileCardProps {
  avatarUrl?: string;
  steamUrl: string;
  spotifyUrl: string;
  /** "mobile-top": versão compacta no topo de tudo no celular | "desktop": card completo na coluna direita */
  variant?: "mobile-top" | "desktop";
  /** Barra de busca + ícones sociais sobrepostos no topo da capa no celular */
  topBarOverlay?: ReactNode;
}

const DISCORD_USER_ID = "278961913277448192";
const LIVE_DISCORD_AVATAR = `https://api.krokss.com/get_avatar/${DISCORD_USER_ID}`;

const DISCORD_BADGES = [
  {
    id: "brilliance",
    label: "Brilliance do HypeSquad",
    src: "/discord/brilliance.png",
  },
  {
    id: "dev",
    label: "Desenvolvedor(a) Ativo(a)",
    src: "/discord/active-dev.png",
  },
  {
    id: "nitro",
    label: "Assinante desde 10 de jan. de 2024.",
    src: "/discord/nitro.webp",
  },
  {
    id: "boost",
    label: "Impulsionando o servidor desde 30 de out. de 2023.",
    src: "/discord/boost.png",
  },
];

export function DiscordProfileCard({
  avatarUrl,
  steamUrl,
  spotifyUrl,
  variant = "desktop",
  topBarOverlay,
}: DiscordProfileCardProps) {
  const [note, setNote] = useState("");
  const [avatarSrc, setAvatarSrc] = useState(LIVE_DISCORD_AVATAR);

  // api.krokss.com envia Cache-Control: max-age=31536000 (1 ano) — o query param força o navegador a puxar o avatar novo
  useEffect(() => {
    setAvatarSrc(`${LIVE_DISCORD_AVATAR}?v=${Math.floor(Date.now() / 60000)}`);
  }, []);

  const handleAvatarError = () => {
    if (avatarUrl && avatarSrc !== avatarUrl) {
      setAvatarSrc(avatarUrl);
    }
  };

  if (variant === "mobile-top") {
    return (
      <section
        aria-label="Perfil Discord"
        className="mobile-discord-top relative -mx-3 -mt-3 flex flex-col overflow-hidden text-[var(--fg)] lg:hidden"
      >
        {/* Banner compacto vindo direto do topo da tela (edge-to-edge atrás da status bar no PWA) */}
        <div
          className="relative min-h-[126px] w-full shrink-0 overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: "url('/discord/banner.webp')",
            backgroundColor: "rgba(15, 18, 28, 0.55)",
            paddingTop: "env(safe-area-inset-top, 0px)",
          }}
        >
          {/* Gradiente superior sutil para destacar busca e ícones sociais sobre a capa */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/55 to-transparent" />
          {topBarOverlay && (
            <div className="relative z-20 px-3 pt-2.5">{topBarOverlay}</div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        {/* Avatar ao vivo sobreposto + bolha compacta de status (nikelean.gif) */}
        <div className="relative z-10 -mt-10 flex items-end gap-2.5 px-4">
          <div className="relative h-[72px] w-[72px] shrink-0 rounded-full bg-black/50 p-[3.5px] shadow-[0_8px_22px_rgba(0,0,0,0.48)] backdrop-blur-md ring-1 ring-white/25">
            <div className="h-full w-full overflow-hidden rounded-full bg-black/50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={avatarSrc}
                alt="bre (@brendo.zs)"
                onError={handleAvatarError}
                className="h-full w-full object-cover"
              />
            </div>
            <span
              title="Online"
              className="absolute right-0.5 bottom-0.5 h-4 w-4 rounded-full bg-[#23a45a] ring-[3px] ring-black/75"
            />
          </div>

          {/* Bolha compacta igual ao modelo de referência */}
          <div className="mb-1 flex items-center gap-1.5 rounded-[16px] bg-black/45 px-2.5 py-1.5 shadow-[0_6px_18px_rgba(0,0,0,0.38)] backdrop-blur-md ring-1 ring-white/15">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/discord/nikelean.gif"
              alt="just the lean"
              className="h-6 w-6 shrink-0 object-contain"
            />
            <span className="text-[11px] font-medium text-[var(--fg-soft)]">
              just the lean
            </span>
          </div>
        </div>

        {/* Nome + @brendo.zs na mesma linha das 4 badges reais */}
        <div className="relative z-10 px-4 pt-2 pb-3.5">
          <h2 className="m-0 text-[19px] font-extrabold leading-tight tracking-tight text-[var(--fg)]">
            bre
          </h2>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="text-[12.5px] font-medium text-[var(--muted)]">
              brendo.zs
            </span>
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-black/35 px-2.5 py-1 shadow-inner backdrop-blur-md ring-1 ring-white/12">
              {DISCORD_BADGES.map((b) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={b.id}
                  src={b.src}
                  alt={b.label}
                  title={b.label}
                  className="h-[17px] w-[17px] object-contain"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="hub-card relative hidden min-h-0 w-full flex-1 flex-col overflow-hidden rounded-[26px] text-[var(--fg)] lg:flex">
      {/* Banner superior real com fade suave para o vidro */}
      <div
        className="relative h-[92px] shrink-0 overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/discord/banner.webp')",
          backgroundColor: "rgba(15, 18, 28, 0.55)",
        }}
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/45 to-transparent" />
      </div>

      {/* Avatar ao vivo direto do Discord + bolinha Online (#23a45a) + 4 badges reais */}
      <div className="relative z-10 -mt-10 flex items-end justify-between px-4">
        <div className="relative h-[74px] w-[74px] shrink-0 rounded-full bg-black/40 p-[4px] shadow-[0_8px_22px_rgba(0,0,0,0.45)] backdrop-blur-md ring-1 ring-white/25">
          <div className="h-full w-full overflow-hidden rounded-full bg-black/50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarSrc}
              alt="bre (@brendo.zs)"
              onError={handleAvatarError}
              className="h-full w-full object-cover"
            />
          </div>
          <span
            title="Online"
            className="absolute right-0.5 bottom-0.5 h-4 w-4 rounded-full bg-[#23a45a] ring-[3px] ring-black/65"
          />
        </div>

        {/* 4 badges oficiais reais em pílula de vidro */}
        <div className="mb-1 flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1.5 shadow-sm backdrop-blur-md ring-1 ring-white/15">
          {DISCORD_BADGES.map((b) => (
            <div key={b.id} className="group relative flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={b.src}
                alt={b.label}
                className="h-[18px] w-[18px] cursor-pointer object-contain transition-transform hover:scale-110"
              />
              <span className="pointer-events-none absolute bottom-[calc(100%+8px)] right-0 z-30 hidden w-max max-w-[190px] rounded-lg bg-[#0d0f17]/95 px-2.5 py-1 text-center text-[10px] font-medium text-white shadow-lg ring-1 ring-white/15 group-hover:block">
                {b.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bloco de informações em vidro translúcido */}
      <div className="relative z-10 mx-3 my-3 flex min-h-0 flex-1 flex-col justify-between gap-2.5 rounded-[18px] bg-black/20 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ring-1 ring-white/10">
        {/* Nome + Tag + Pronome com nikelean.gif */}
        <div className="border-b border-white/10 pb-2.5">
          <h3 className="m-0 text-[16px] font-extrabold leading-tight text-[var(--fg)]">
            bre
          </h3>
          <p className="mt-0.5 m-0 text-[12px] text-[var(--muted)]">
            @brendo.zs
          </p>
          <div className="mt-1 flex items-center gap-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/discord/nikelean.gif"
              alt=""
              className="h-4 w-4 object-contain"
            />
            <span className="text-[11.5px] text-[var(--fg-soft)]">
              just the lean
            </span>
          </div>
        </div>

        {/* INFORMAÇÕES DO USUÁRIO + MEMBRO DISCORD DESDE + NOTA */}
        <div className="space-y-2.5 border-b border-white/10 pb-2.5">
          <div>
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wide text-[var(--fg)]">
              INFORMAÇÕES DO USUÁRIO
            </p>
            <p className="mt-1 m-0 text-[11.5px] leading-snug text-[var(--fg-soft)]">
              “Quanto mais o tempo passa
              <br />
              mais eu perco o interesse...”
            </p>
          </div>

          <div>
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wide text-[var(--fg)]">
              MEMBRO DISCORD DESDE
            </p>
            <p className="mt-0.5 m-0 text-[11.5px] text-[var(--fg-soft)]">
              8 de fev. de 2017
            </p>
          </div>

          <div>
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wide text-[var(--fg)]">
              NOTA
            </p>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Clique para adicionar uma nota"
              aria-label="Adicionar uma nota"
              className="mt-0.5 w-full bg-transparent text-[11.5px] text-[var(--fg-soft)] placeholder:text-[var(--muted)]/75 focus:outline-none"
            />
          </div>
        </div>

        {/* Conexões verificadas reais: Steam (Brendo.zs) + Spotify (bre) */}
        <div className="grid grid-cols-2 gap-2">
          <a
            href={steamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-1.5 rounded-[12px] bg-white/[0.06] px-2.5 py-2 text-[var(--fg)] no-underline ring-1 ring-white/10 transition hover:bg-white/[0.12] hover:ring-white/20"
          >
            <div className="flex min-w-0 items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0 text-[var(--muted)] transition group-hover:text-[#66c0f4]"
                fill="currentColor"
              >
                <path d="M11.98 2a10 10 0 0 0-9.66 7.45l5.39 2.22a2.84 2.84 0 0 1 1.6-.49l2.4-3.47v-.05a3.79 3.79 0 1 1 3.79 3.79h-.09l-3.41 2.44a2.84 2.84 0 0 1-5.61.56l-3.92-1.62A10 10 0 1 0 11.98 2Zm-3.6 13.79-1.22-.5a2.14 2.14 0 0 0 3.92.19 2.13 2.13 0 0 0-1.15-2.79l-1.26-.52a1.6 1.6 0 0 1 2.1 2.11 1.61 1.61 0 0 1-2.39.51Zm7.12-5.65a2.53 2.53 0 1 0-2.53-2.53 2.53 2.53 0 0 0 2.53 2.53Zm0-4.42a1.89 1.89 0 1 1-1.89 1.89 1.89 1.89 0 0 1 1.89-1.89Z" />
              </svg>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="truncate text-[11.5px] font-bold leading-tight text-[var(--fg)]">
                    Brendo.zs
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/discord/verified.webp"
                    alt="Verificado"
                    className="h-3.5 w-3.5 shrink-0 object-contain"
                  />
                </div>
                <span className="block truncate text-[9px] text-[var(--muted)]">
                  Membro desde 23/03/2017
                </span>
              </div>
            </div>
            <span className="text-xs leading-none text-[var(--muted)] group-hover:text-[var(--fg)]">
              ↗
            </span>
          </a>

          <a
            href={spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-1.5 rounded-[12px] bg-white/[0.06] px-2.5 py-2 text-[var(--fg)] no-underline ring-1 ring-white/10 transition hover:bg-white/[0.12] hover:ring-white/20"
          >
            <div className="flex min-w-0 items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0 text-[#1DB954]"
                fill="currentColor"
              >
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.58 14.42a.62.62 0 0 1-.86.21c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 1 1-.28-1.22c3.81-.87 7.09-.5 9.73 1.11a.62.62 0 0 1 .21.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 0 1-.45-1.49c3.63-1.1 8.15-.57 11.23 1.33a.78.78 0 0 1 .26 1.07Zm.11-2.83c-3.23-1.92-8.56-2.1-11.64-1.16a.94.94 0 1 1-.54-1.8c3.54-1.07 9.42-.86 13.13 1.34a.94.94 0 0 1-.95 1.62Z" />
              </svg>
              <div className="min-w-0 flex items-center gap-1">
                <span className="truncate text-[11.5px] font-bold leading-tight text-[var(--fg)]">
                  bre
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/discord/verified.webp"
                  alt="Verificado"
                  className="h-3.5 w-3.5 shrink-0 object-contain"
                />
              </div>
            </div>
            <span className="text-xs leading-none text-[var(--muted)] group-hover:text-[var(--fg)]">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
