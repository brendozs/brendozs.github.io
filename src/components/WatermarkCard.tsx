"use client";

interface WatermarkCardProps {
  onOpenPreview: () => void;
  onOpenStory: () => void;
  navItems: Array<{ id: string; name: string }>;
  activeId: string;
  onSelect: (id: string) => void;
}

export function WatermarkCard({
  onOpenPreview,
  onOpenStory,
  navItems,
  activeId,
  onSelect,
}: WatermarkCardProps) {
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
                background: isCurrent ? "#0084ff" : "rgba(255, 255, 255, 0.35)",
              }}
            />
          );
        })}
      </div>

      {/* Card Watermark v2 nas cores do ícone oficial BS (#0084ff azul elétrico + grafite escuro) */}
      <div
        className="zl-card overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 84% 20%, rgba(0, 132, 255, 0.32) 0%, transparent 48%), radial-gradient(circle at 12% 92%, rgba(56, 189, 248, 0.14) 0%, transparent 44%), linear-gradient(128deg, #0c1626 0%, #09101c 56%, #060911 100%)",
        }}
      >
        <div className="zl-content">
          <div className="zl-badges">
            <span
              className="zl-pill-featured"
              style={{ background: "#0084ff", color: "#ffffff" }}
            >
              <span
                className="zl-pill-dot"
                style={{ background: "#ffffff" }}
                aria-hidden="true"
              />
              Desktop · v2
            </span>

            <span
              className="zl-icon-circle"
              title="Python · Tkinter · Pillow"
              aria-hidden="true"
              style={{
                background: "rgba(0, 132, 255, 0.18)",
                color: "#60a5fa",
                borderColor: "rgba(0, 132, 255, 0.32)",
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
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="m7 17 10-10" />
                <circle cx="9" cy="9" r="1.5" />
                <circle cx="15" cy="15" r="1.5" />
              </svg>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/projects/watermark/icon-192.webp"
              alt="Watermark BS"
              className="h-8 w-8 rounded-xl bg-white object-cover shadow sm:h-10 sm:w-10"
            />
            <div>
              <h2 className="m-0 text-xl font-extrabold leading-none tracking-tight text-white sm:text-3xl">
                Watermark
              </h2>
              <span className="font-tech text-[9.5px] uppercase tracking-[0.16em] text-[#60a5fa]">
                Gerador em Lote · Python
              </span>
            </div>
          </div>

          <p className="zl-desc">
            App desktop em Python (Tkinter + Pillow) para aplicar marca
            d&apos;água em até 5 imagens com prévia ao vivo de opacidade, ângulo
            e espaçamento.
          </p>

          <div className="zl-footer">
            <a
              href="/downloads/watermark-gerador-v2.zip"
              download
              className="zl-cta-pill cursor-pointer no-underline"
              style={{ background: "#0084ff", color: "#ffffff" }}
            >
              Baixar (.zip) ↓
            </a>
            <button
              type="button"
              onClick={onOpenPreview}
              className="zl-meta-pill cursor-pointer transition hover:border-white/35 hover:text-white"
            >
              Testar ↗
            </button>
            <button
              type="button"
              onClick={onOpenStory}
              aria-label="História do Watermark"
              title="História"
              className="zw-details-btn"
            >
              i
            </button>
          </div>
        </div>

        {/* Miniatura visual da interface desktop com marcas d'água diagonais */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-[8] hidden w-[44%] items-center justify-center pr-4 sm:flex"
          aria-hidden="true"
        >
          <div className="relative w-full max-w-[235px] overflow-hidden rounded-2xl border border-white/15 bg-[#0e1522]/90 p-2.5 shadow-[0_22px_48px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-tech text-[8px] text-zinc-400">
                app.py · 5 fotos
              </span>
            </div>

            <div className="relative flex h-[112px] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#1d4ed8]/60 via-[#0f172a] to-[#020617]">
              {/* Grade diagonal simulando a marca d'água BS */}
              <div className="grid -rotate-30 grid-cols-3 gap-3 opacity-35">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="font-tech text-xs font-black tracking-tight text-white"
                  >
                    B<span className="text-[#38bdf8]">S</span>
                  </span>
                ))}
              </div>
              <span className="font-tech absolute right-2 bottom-2 rounded-full bg-[#0084ff]/85 px-2 py-0.5 text-[8px] font-bold text-white">
                45° · 50px
              </span>
            </div>

            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between text-[8.5px] text-zinc-400">
                <span>Opacidade</span>
                <span className="font-tech text-[#60a5fa]">0.50</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/2 rounded-full bg-[#0084ff]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
