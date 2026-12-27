"use client";

interface ClipStickCardProps {
  onOpenPreview: () => void;
  onOpenStory: () => void;
  navItems: Array<{ id: string; name: string }>;
  activeId: string;
  onSelect: (id: string) => void;
}

export function ClipStickCard({
  onOpenPreview,
  onOpenStory,
  navItems,
  activeId,
  onSelect,
}: ClipStickCardProps) {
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
                background: isCurrent ? "#f2611d" : "rgba(255, 255, 255, 0.35)",
              }}
            />
          );
        })}
      </div>

      {/* Card ClipStick — 100% fiel ao clipstick-card.png do Drive (verde floresta, laranja, rosa, creme + mascote SVG) */}
      <div className="zl-card cs-card">
        <div className="zl-content">
          <div className="zl-badges">
            <span className="zl-pill-featured cs-pill-orange">
              Vídeos &amp; Figurinhas
            </span>
            <span className="zl-pill-featured cs-pill-pink">PWA</span>
          </div>

          <h2 className="cs-title">
            <span className="cs-title-clip">Clip</span>
            <span className="cs-title-stick">Stick</span>
          </h2>

          <p className="zl-desc cs-desc">
            <strong className="text-[#f6efe4]">
              Do vídeo à figurinha animada do WhatsApp.
            </strong>{" "}
            Baixe por link ou galeria, corte o trecho e exporte WebP 512×512.
          </p>

          <div className="zl-footer">
            <span className="cs-app-icon" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/projects/clipstick/icon-192.png" alt="" />
            </span>

            <button
              type="button"
              onClick={onOpenPreview}
              className="zl-cta-pill cs-cta-pill"
            >
              Ver Preview ↗
            </button>

            <button
              type="button"
              onClick={onOpenStory}
              className="zl-meta-pill cursor-pointer transition hover:border-white/40 hover:text-white"
            >
              História
            </button>
          </div>
        </div>

        {/* Mascote vetorial oficial do ClipStick saindo livre no topo e cortado rente na base */}
        <div className="zl-art-clip" aria-hidden="true">
          <svg
            className="cs-mascot-svg"
            viewBox="0 0 400 280"
            aria-hidden="true"
          >
            <g
              stroke="#161412"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <circle cx="200" cy="145" r="128" fill="#f5bcc4" stroke="none" />
              <g transform="rotate(-12 70 80)">
                <rect x="24" y="30" width="92" height="112" rx="10" fill="#1f4436" />
                <path d="M55 62l38 23-38 23z" fill="#fffaf2" />
              </g>
              <g transform="rotate(10 335 75)">
                <rect x="292" y="24" width="90" height="106" rx="10" fill="#98a58a" />
                <path d="M322 96V55l32-8v40" fill="none" />
                <circle cx="313" cy="97" r="10" fill="#161412" />
                <circle cx="345" cy="89" r="10" fill="#161412" />
              </g>
              <g transform="rotate(-8 65 220)">
                <rect x="18" y="188" width="92" height="66" rx="10" fill="#fffaf2" />
                <text
                  x="64"
                  y="230"
                  fontSize="26"
                  fontWeight="700"
                  fontStyle="italic"
                  textAnchor="middle"
                  fill="#161412"
                  stroke="none"
                >
                  kkkk
                </text>
              </g>
              <g transform="rotate(8 335 210)">
                <rect x="290" y="178" width="86" height="72" rx="10" fill="#f2611d" />
                <path
                  d="M333 232c-42-26-12-52 0-30 12-22 42 4 0 30z"
                  fill="#fffaf2"
                />
              </g>
              <path
                d="M115 62q0-22 22-22h126q22 0 22 22v105l-68 68h-80q-22 0-22-22z"
                fill="#f2611d"
              />
              <path d="M285 167h-48q-20 0-20 20v48z" fill="#fffaf2" />
              <path
                d="M118 76c5-52 70-58 90-40 38-18 80 8 74 48-28 2-52-8-66-24-22 22-60 30-98 16z"
                fill="#161412"
              />
              <path
                d="M150 104q12-12 24 0M226 104q12-12 24 0"
                fill="none"
                strokeWidth="5"
              />
              <circle cx="140" cy="126" r="11" fill="#f5bcc4" stroke="none" />
              <circle cx="260" cy="126" r="11" fill="#f5bcc4" stroke="none" />
              <path d="M174 124q26 42 52 0z" fill="#fffaf2" />
              <rect
                x="160"
                y="170"
                width="54"
                height="92"
                rx="10"
                fill="#161412"
                transform="rotate(-9 187 216)"
              />
              <path d="M177 201l24 13-23 16z" fill="#fffaf2" stroke="none" />
              <path
                d="M115 170q5 55 49 52M285 130q45 5 40-25"
                fill="none"
                strokeWidth="7"
              />
              <circle cx="167" cy="224" r="12" fill="#fffaf2" />
              <path
                d="M145 24l-8-16M200 20V5M255 24l9-16"
                fill="none"
                stroke="#f2611d"
                strokeWidth="4"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
