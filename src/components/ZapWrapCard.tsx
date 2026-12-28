"use client";

interface ZapWrapCardProps {
  onOpenDetails: () => void;
  onOpenStory: () => void;
  navItems: Array<{ id: string; name: string }>;
  activeId: string;
  onSelect: (id: string) => void;
}

export function ZapWrapCard({
  onOpenDetails,
  onOpenStory,
  navItems,
  activeId,
  onSelect,
}: ZapWrapCardProps) {
  return (
    <div className="zw-stage-wrap">
      {/* Barrinhas de navegação acima da borda direita do card (igual IMG_3682) */}
      <div className="zw-nav-dots">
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
                background: isCurrent ? "#ffffff" : "rgba(255, 255, 255, 0.35)",
              }}
            />
          );
        })}
      </div>

      {/* Card vermelho ocupando 100% da largura e altura disponíveis */}
      <div className="zw-card">
        {/* Conteúdo à esquerda — 100% fiel à arte original */}
        <div className="zw-content">
          <div className="zw-badges">
            <span className="zw-pill-featured">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2c.5 3.5-2 5.5-2 8.5a4 4 0 0 0 8 0c0-2.5-1.5-4.5-3-6 .5 2-1 3-1.5 3.5C13.5 5.5 13 3.5 12 2z" />
                <path d="M12 22a7 7 0 0 1-7-7c0-3.5 2.5-6.5 5-8.5" />
              </svg>
              Destaque
            </span>

            <span className="zw-icon-circle" title="PWA Mobile">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
                <line x1="11" y1="18" x2="13" y2="18" />
              </svg>
            </span>

            <span className="zw-icon-circle" title="WhatsApp Wrapped">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </span>
          </div>

          <h2 className="zw-title">ZapWrap</h2>

          <p className="zw-desc">
            O Wrapped interativo das suas conversas do WhatsApp. Quiz, Raio-X,
            Cápsula do Tempo e 20 vibes — 100% offline no seu aparelho.
          </p>

          <div className="zw-footer">
            <div className="zw-avatars" aria-hidden="true">
              <span className="zw-ava">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/projects/zapwrap/img-1.webp" alt="" />
              </span>
              <span className="zw-ava">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/projects/zapwrap/img-2.webp" alt="" />
              </span>
              <span className="zw-ava">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/projects/zapwrap/img-3.webp" alt="" />
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenDetails}
              className="zw-cta-pill cursor-pointer border-0"
            >
              100% Offline • PWA
            </button>

            <button
              type="button"
              onClick={onOpenStory}
              title="História: por que criei e por que parei"
              aria-label="Ver história do ZapWrap"
              className="zw-details-btn"
            >
              i
            </button>
          </div>
        </div>

        {/* Camada do mascote: sai livre acima do topo e corta rente na base/canto inferior direito */}
        <div className="zw-art-clip" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="zw-mascot"
            src="/projects/zapwrap/mascote-clean.webp"
            alt=""
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}
