"use client";

interface AnimeVerseCardProps {
  onOpenPreview: () => void;
  onOpenStory: () => void;
  navItems: Array<{ id: string; name: string }>;
  activeId: string;
  onSelect: (id: string) => void;
}

export function AnimeVerseCard({
  onOpenPreview,
  onOpenStory,
  navItems,
  activeId,
  onSelect,
}: AnimeVerseCardProps) {
  return (
    <div className="zl-stage-wrap">
      {/* Barrinhas de navegação acima da borda esquerda */}
      <div className="zl-nav-dots">
        {navItems.map((item) => {
          const isCurrent = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={`Selecionar ${item.name}`}
              onClick={() => onSelect(item.id)}
              className="h-1.5 rounded-full border-0 transition-all cursor-pointer"
              style={{
                width: isCurrent ? "24px" : "10px",
                background: isCurrent ? "#00c885" : "rgba(255, 255, 255, 0.35)",
              }}
            />
          );
        })}
      </div>

      {/* Card AnimeVerse claro (branco, cinza suave e toque de verde-menta) para máxima leitura do logo + katakana */}
      <div
        className="zl-card overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 86% 18%, rgba(0, 200, 133, 0.24) 0%, transparent 46%), radial-gradient(circle at 12% 88%, rgba(0, 200, 133, 0.14) 0%, transparent 44%), linear-gradient(118deg, #ffffff 0%, #f1f5f7 46%, #e4eceb 74%, #d6e7e3 100%)",
          color: "#0e1120",
        }}
      >
        <div className="zl-content">
          <div className="zl-badges">
            <span
              className="zl-pill-featured"
              style={{ background: "#00c885", color: "#061318" }}
            >
              <span
                className="zl-pill-dot"
                style={{ background: "#061318" }}
                aria-hidden="true"
              />
              Arquivo · 2024
            </span>

            <span
              className="zl-icon-circle"
              title="HTML5 · CSS3 · JS"
              aria-hidden="true"
              style={{
                background: "rgba(14, 17, 32, 0.08)",
                color: "#0e1120",
                borderColor: "rgba(14, 17, 32, 0.12)",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </span>

            <span
              className="zl-icon-circle"
              title="Visualização Desktop"
              aria-hidden="true"
              style={{
                background: "rgba(0, 200, 133, 0.14)",
                color: "#047857",
                borderColor: "rgba(0, 200, 133, 0.28)",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </span>
          </div>

          {/* Logo oficial AnimeVerse com texto japonês em cinza 100% visível sobre o fundo claro */}
          <div className="flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/projects/animeverse/animeverse.png"
              alt="AnimeVerse アニメバース"
              className="h-[clamp(28px,4.6vh,44px)] w-auto object-contain"
            />
          </div>

          <p className="zl-desc" style={{ color: "#334155" }}>
            Vitrine interativa de animes feita em HTML, CSS, JavaScript puro e
            Swiper.js — com carrossel hero, catálogo e página de episódios.
          </p>

          <div className="zl-footer">
            <button
              type="button"
              onClick={onOpenPreview}
              className="zl-cta-pill cursor-pointer"
              style={{ background: "#0e1120", color: "#ffffff" }}
            >
              Ver Preview
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </button>
            <button
              type="button"
              onClick={onOpenStory}
              className="zl-meta-pill cursor-pointer transition hover:opacity-80"
              style={{
                background: "rgba(14, 17, 32, 0.08)",
                color: "#0e1120",
                borderColor: "rgba(14, 17, 32, 0.15)",
              }}
            >
              História
            </button>
          </div>
        </div>

        {/* Leque visual de capas reais do catálogo AnimeVerse */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-[8] flex w-[45%] items-center justify-center overflow-hidden pr-3 sm:pr-5"
          aria-hidden="true"
        >
          <div className="relative h-[82%] w-full max-w-[230px]">
            {/* Poster traseiro esquerdo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/previews/animeverse/image/anime/cowboy-bebpo/card-cowboy-bebop.webp"
              alt=""
              className="absolute left-0 bottom-3 h-[76%] w-[52%] -rotate-8 rounded-2xl object-cover opacity-85 shadow-[0_14px_26px_rgba(14,17,32,0.28)] ring-1 ring-black/10"
            />
            {/* Poster traseiro direito */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/previews/animeverse/image/anime/ergo-proxy/card-ergo-proxy.webp"
              alt=""
              className="absolute right-0 bottom-3 h-[76%] w-[52%] rotate-8 rounded-2xl object-cover opacity-90 shadow-[0_14px_26px_rgba(14,17,32,0.28)] ring-1 ring-black/10"
            />
            {/* Poster principal central (Deadman Wonderland) */}
            <div className="absolute left-1/2 top-1/2 h-[88%] w-[60%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl shadow-[0_20px_38px_rgba(14,17,32,0.38)] ring-2 ring-[#00c885]/70">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/previews/animeverse/image/anime/deadman-w/card-deadman.jpe"
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070a14]/95 via-[#070a14]/55 to-transparent p-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#00c885]/25 px-2 py-0.5 text-[8.5px] font-bold text-[#00e699] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00e699]" />
                  EP 01 · HD
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
