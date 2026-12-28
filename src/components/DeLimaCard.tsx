"use client";

interface DeLimaCardProps {
  onOpenPreview: () => void;
  onOpenStory: () => void;
  navItems: Array<{ id: string; name: string }>;
  activeId: string;
  onSelect: (id: string) => void;
}

export function DeLimaCard({
  onOpenPreview,
  onOpenStory,
  navItems,
  activeId,
  onSelect,
}: DeLimaCardProps) {
  return (
    <div className="zl-stage-wrap">
      {/* Barrinhas de navegação acima da borda direita */}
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
                background: isCurrent ? "#e6e8a5" : "rgba(255, 255, 255, 0.35)",
              }}
            />
          );
        })}
      </div>

      {/* Card DeLima Analytics — mesmo padrão de altura/layout do ZeloCard com paleta real do app (#030201, #e6e8a5, #cfcbf2, #9ed698) */}
      <div className="zl-card dl-card">
        <div className="zl-content">
          <div className="zl-badges">
            <span className="zl-pill-featured dl-pill-featured">
              <span className="zl-pill-dot" aria-hidden="true" />
              Maior Projeto
            </span>

            <span
              className="zl-icon-circle dl-icon-circle"
              title="PWA · Web Push"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 3v18h18" />
                <path d="m19 9-5 5-4-4-3 3" />
              </svg>
            </span>

            <span
              className="zl-icon-circle dl-icon-circle"
              title="Conectado ao SPC Scraper"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                <path d="M3 12a9 3 0 0 0 18 0" />
              </svg>
            </span>
          </div>

          {/* Wordmark oficial DeLima ANALYTICS */}
          <div className="dl-wordmark">
            <span className="dl-wordmark-main">DeLima</span>
            <span className="dl-wordmark-sub">A N A L Y T I C S</span>
          </div>

          <p className="zl-desc">
            Plataforma PWA alimentada pelo SPC Scraper para análise de lotes
            automotivos, consulta FIPE, viabilidade, Watchlist, AutoParts e IA.
          </p>

          <div className="zl-footer">
            <button
              type="button"
              onClick={onOpenPreview}
              className="zl-cta-pill dl-cta-pill"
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
              className="zl-meta-pill cursor-pointer transition hover:border-white/30 hover:text-white"
            >
              História
            </button>
          </div>
        </div>

        {/* Mockup 3D Modern Black saindo livre acima do topo e cortado rente na base */}
        <div className="zl-art-clip" aria-hidden="true">
          <div className="zl-phone-anchor">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="zl-phone-3d"
              src="/projects/delima/delima-phone-3d.webp"
              alt=""
              fetchPriority="high"
              decoding="async"
              draggable={false}
            />

            <div className="zl-float-chip">
              <div className="zl-float-icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/projects/delima/delima-icon-192.webp" alt="" decoding="async" />
              </div>
              <div>
                <div className="zl-float-title">DeLima</div>
                <div className="zl-float-sub dl-float-sub">
                  12.480+ lotes · FIPE
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
