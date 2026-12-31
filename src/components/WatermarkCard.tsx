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

      {/* Card Watermark v2 — alinhado mobile + desktop com janela Tkinter visível em ambos */}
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
              className="zl-icon-circle hidden sm:grid"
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

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/projects/watermark/icon-192.webp"
              alt="Watermark BS"
              className="h-6 w-6 shrink-0 rounded-lg bg-white object-cover shadow sm:h-10 sm:w-10 sm:rounded-xl"
            />
            <div className="min-w-0">
              <h2 className="m-0 truncate text-lg font-extrabold leading-none tracking-tight text-white sm:text-3xl">
                Watermark
              </h2>
              <span className="font-tech hidden text-[9.5px] uppercase tracking-[0.16em] text-[#60a5fa] sm:block">
                Gerador em Lote · Python
              </span>
            </div>
          </div>

          <p className="zl-desc">
            App Python (Tkinter + Pillow) para aplicar marca d&apos;água em até
            5 fotos com prévia ao vivo.
          </p>

          <div className="zl-footer">
            <a
              href="/downloads/watermark-gerador-v2.zip"
              download
              className="zl-cta-pill cursor-pointer no-underline"
              style={{ background: "#0084ff", color: "#ffffff" }}
            >
              Baixar ↓
            </a>
            <button
              type="button"
              onClick={onOpenPreview}
              className="zl-meta-pill cursor-pointer transition hover:border-white/35 hover:text-white"
            >
              Testar
            </button>
            <button
              type="button"
              onClick={onOpenStory}
              aria-label="História do Watermark"
              title="História"
              className="zw-details-btn hidden sm:grid"
            >
              i
            </button>
          </div>
        </div>

        {/* Janela real do script Tkinter (visível e proporcional no celular e no desktop) */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-[8] flex w-[41%] items-center justify-end pr-2.5 sm:w-[46%] sm:pr-3"
          aria-hidden="true"
        >
          <div className="w-full max-w-[330px] overflow-hidden rounded-lg border border-white/45 bg-[#f0f0f0] text-[#111] shadow-[0_18px_44px_rgba(0,0,0,0.68)] sm:rounded-xl">
            {/* Barra de título Windows */}
            <div className="flex items-center justify-between border-b border-[#d4d4d8] bg-white px-1.5 py-1 sm:px-2.5 sm:py-1.5">
              <div className="flex min-w-0 items-center gap-1 sm:gap-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/projects/watermark/icon-192.webp"
                  alt=""
                  className="h-2.5 w-2.5 shrink-0 rounded-[2px] object-cover sm:h-3.5 sm:w-3.5"
                />
                <span className="truncate text-[7px] font-bold text-[#111827] sm:text-[10px]">
                  Marca D&apos;água
                </span>
              </div>
              <div className="flex items-center gap-1 text-[7px] font-bold leading-none text-[#64748b] sm:gap-2 sm:text-[10px]">
                <span className="hidden sm:inline">—</span>
                <span className="text-[#ef4444]">×</span>
              </div>
            </div>

            {/* Corpo real 2 colunas (compacto no celular, completo no desktop) */}
            <div className="grid grid-cols-1 gap-1.5 p-1.5 text-[7px] leading-tight sm:grid-cols-[1.15fr_0.85fr] sm:gap-2 sm:p-2.5 sm:text-[9px]">
              <div className="hidden flex-col justify-between gap-1.5 sm:flex">
                <div className="rounded bg-[#16a34a] px-2 py-1 text-center font-bold text-white">
                  5 imagens selecionadas
                </div>
                <div className="rounded bg-[#16a34a] px-2 py-1 text-center font-bold text-white">
                  Logo BS selecionado
                </div>

                <div className="space-y-0.5 pt-0.5">
                  <div className="flex items-center justify-between font-semibold text-[#334155]">
                    <span>Opacidade</span>
                    <span className="font-mono text-[#0084ff]">0.50</span>
                  </div>
                  <div className="relative h-2 w-full rounded-full bg-[#cbd5e1]">
                    <div className="h-full w-1/2 rounded-full bg-[#0084ff]" />
                    <span className="absolute left-1/2 top-1/2 h-3 w-2 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-[#475569] bg-white" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <div className="rounded border border-[#94a3b8] bg-white px-1.5 py-1 text-center font-mono text-[8.5px] font-bold text-[#0f172a]">
                    45°
                  </div>
                  <div className="rounded border border-[#94a3b8] bg-white px-1.5 py-1 text-center font-mono text-[8.5px] font-bold text-[#0f172a]">
                    50px
                  </div>
                </div>

                <div className="rounded bg-[#15803d] py-1 text-center text-[9.5px] font-extrabold text-white shadow">
                  Gerar Lote
                </div>
              </div>

              {/* Preview Canvas branco (sempre visível no celular e desktop) */}
              <div className="flex flex-col gap-1 rounded border border-[#cbd5e1] bg-white p-1 sm:rounded-md sm:p-1.5">
                <div className="relative flex h-[74px] w-full items-center justify-center overflow-hidden rounded bg-gradient-to-br from-[#1d4ed8] via-[#0f172a] to-[#1e293b] sm:h-full sm:min-h-[126px]">
                  <div className="grid -rotate-35 grid-cols-2 gap-2 opacity-60 sm:gap-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <span
                        key={i}
                        className="font-mono text-[9px] font-black tracking-tight text-white sm:text-xs"
                      >
                        B<span className="text-[#38bdf8]">S</span>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded bg-[#15803d] py-0.5 text-center text-[7px] font-extrabold text-white sm:hidden">
                  Gerar · 45°
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
