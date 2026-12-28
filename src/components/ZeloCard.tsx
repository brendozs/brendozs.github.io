"use client";

interface ZeloCardProps {
  onOpenPreview: () => void;
  onOpenStory: () => void;
  navItems: Array<{ id: string; name: string }>;
  activeId: string;
  onSelect: (id: string) => void;
}

export function ZeloCard({
  onOpenPreview,
  onOpenStory,
  navItems,
  activeId,
  onSelect,
}: ZeloCardProps) {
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
                background: isCurrent ? "#c6f455" : "rgba(255, 255, 255, 0.35)",
              }}
            />
          );
        })}
      </div>

      {/* Card Zelo — 100% fiel ao card-zelo.html, responsivo em desktop e compacto no celular */}
      <div className="zl-card">
        <div className="zl-content">
          <div className="zl-badges">
            <span className="zl-pill-featured">
              <span className="zl-pill-dot" aria-hidden="true" />
              Em Produção
            </span>

            <span className="zl-icon-circle" title="PWA iOS & Desktop" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="6" y="2" width="12" height="20" rx="3" />
                <line x1="11" y1="18" x2="13" y2="18" />
              </svg>
            </span>

            <span className="zl-icon-circle" title="Rotina & IA" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15.5 14" />
              </svg>
            </span>
          </div>

          <div className="zl-logo-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="zl-logo-img"
              src="/projects/zelo/zelo-logo.svg"
              alt="Zelo"
            />
          </div>

          <p className="zl-desc">
            Workspace pessoal minimalista para notas, agenda, ponto, treinos e
            planos de rotina guiados por IA — rápido, offline-first e com banco
            Neon PostgreSQL.
          </p>

          <div className="zl-footer">
            <button
              type="button"
              onClick={onOpenPreview}
              className="zl-cta-pill"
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
              src="/projects/zelo/zelo-phone-3d.webp"
              alt=""
              decoding="async"
              draggable={false}
            />

            <div className="zl-float-chip">
              <div className="zl-float-icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/projects/zelo/zelo-icone-app-192.webp" alt="" decoding="async" />
              </div>
              <div>
                <div className="zl-float-title">Zelo Studio</div>
                <div className="zl-float-sub">PWA Instalável</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
