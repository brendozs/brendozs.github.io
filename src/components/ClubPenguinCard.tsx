"use client";

interface ClubPenguinCardProps {
  onOpenPreview: () => void;
  onOpenStory: () => void;
  navItems: Array<{ id: string; name: string }>;
  activeId: string;
  onSelect: (id: string) => void;
}

export function ClubPenguinCard({
  onOpenPreview,
  onOpenStory,
  navItems,
  activeId,
  onSelect,
}: ClubPenguinCardProps) {
  return (
    <div className="zl-stage-wrap">
      {/* Navegação no topo esquerdo (padrão dos demais cards) */}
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
                background: isCurrent ? "#ffffff" : "rgba(255,255,255,0.35)",
              }}
            />
          );
        })}
      </div>

      <article
        className="zl-card cursor-pointer"
        style={{
          background:
            "radial-gradient(circle at 82% 22%, rgba(251, 146, 60, 0.24) 0%, transparent 48%), radial-gradient(circle at 18% 88%, rgba(34, 197, 94, 0.22) 0%, transparent 46%), linear-gradient(124deg, #0c3b5e 0%, #092c2e 52%, #071d14 100%)",
        }}
        onClick={onOpenPreview}
      >
        {/* Coluna esquerda: badges, SOMENTE o logo (sem ícone), descrição e botões */}
        <div className="zl-content">
          <div className="zl-badges">
            <span
              className="zl-pill-featured"
              style={{ background: "#fb923c", color: "#0b1410" }}
            >
              <span
                className="zl-pill-dot"
                style={{ background: "#0b1410" }}
                aria-hidden="true"
              />
              Origem · 2012
            </span>
          </div>

          <div className="zl-logo-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/projects/club-penguin-foguinho/logo-header.webp"
              alt="Club Penguin Foguinho"
              decoding="async"
              className="h-[clamp(34px,min(7cqi,6.4vh),62px)] w-auto object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
            />
          </div>

          <p className="zl-desc">
            Inspirado no Portal Club Penguin em 2012 — nascido na época dos
            blogs com chat da UOL e recriado em HTML/CSS mais de 10 anos depois
            para matar a vontade de infância.
          </p>

          <div className="zl-footer">
            <button
              type="button"
              className="zl-cta-pill"
              onClick={(e) => {
                e.stopPropagation();
                onOpenPreview();
              }}
            >
              Abrir arquivo ↗
            </button>
            <span className="zl-meta-pill">Início 2012 · Desktop</span>
            <button
              type="button"
              className="zw-details-btn"
              title="História do projeto (2012)"
              aria-label="História do Club Penguin Foguinho"
              onClick={(e) => {
                e.stopPropagation();
                onOpenStory();
              }}
            >
              i
            </button>
          </div>
        </div>

        {/* Coluna direita: T28Dise29 (1).png saltando acima do topo e recortado rente na base */}
        <div className="zl-art-clip" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/projects/club-penguin-foguinho/mascot-popout.webp"
            alt="Club Penguin Foguinho"
            decoding="async"
            className="zw-mascot"
            style={{
              right: "2%",
              bottom: "-10%",
              height: "130%",
              maxWidth: "46%",
            }}
          />
        </div>
      </article>
    </div>
  );
}
