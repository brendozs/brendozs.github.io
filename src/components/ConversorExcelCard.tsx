"use client";

interface ConversorExcelCardProps {
  onOpenPreview: () => void;
  onOpenStory: () => void;
  navItems: Array<{ id: string; name: string }>;
  activeId: string;
  onSelect: (id: string) => void;
}

export function ConversorExcelCard({
  onOpenPreview,
  onOpenStory,
  navItems,
  activeId,
  onSelect,
}: ConversorExcelCardProps) {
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
                background: isCurrent ? "#21a366" : "rgba(255, 255, 255, 0.35)",
              }}
            />
          );
        })}
      </div>

      {/* Card Conversor Excel — alinhado mobile + desktop com janela Tkinter visível em ambos */}
      <div
        className="zl-card overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 84% 20%, rgba(33, 163, 102, 0.32) 0%, transparent 48%), radial-gradient(circle at 12% 92%, rgba(52, 211, 153, 0.14) 0%, transparent 44%), linear-gradient(128deg, #0b1f15 0%, #08150f 56%, #050c08 100%)",
        }}
      >
        <div className="zl-content">
          <div className="zl-badges">
            <span
              className="zl-pill-featured"
              style={{ background: "#21a366", color: "#04120a" }}
            >
              <span
                className="zl-pill-dot"
                style={{ background: "#04120a" }}
                aria-hidden="true"
              />
              Desktop · Excel
            </span>

            <span
              className="zl-icon-circle hidden sm:grid"
              title="Python · Tkinter · OpenPyXL"
              aria-hidden="true"
              style={{
                background: "rgba(33, 163, 102, 0.18)",
                color: "#34d399",
                borderColor: "rgba(33, 163, 102, 0.32)",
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
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18" />
                <path d="M3 15h18" />
                <path d="M9 3v18" />
              </svg>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/projects/conversor-excel/icon-192.webp"
              alt="Conversor Excel"
              className="h-6 w-6 shrink-0 rounded-lg object-cover shadow sm:h-10 sm:w-10 sm:rounded-xl"
            />
            <div className="min-w-0">
              <h2 className="m-0 truncate text-lg font-extrabold leading-none tracking-tight text-white sm:text-3xl">
                Conversor Excel
              </h2>
              <span className="font-tech hidden text-[9.5px] uppercase tracking-[0.16em] text-[#34d399] sm:block">
                Pressão · Calibração · .xlsx
              </span>
            </div>
          </div>

          <p className="zl-desc">
            App Python (Tkinter + OpenPyXL) para 13 unidades de pressão,
            4–20mA e exportação em .xlsx.
          </p>

          <div className="zl-footer">
            <a
              href="/downloads/conversor-excel-v2.zip"
              download
              className="zl-cta-pill cursor-pointer no-underline"
              style={{ background: "#21a366", color: "#04120a" }}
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
              aria-label="História do Conversor Excel"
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
                  src="/projects/conversor-excel/icon-192.webp"
                  alt=""
                  className="h-2.5 w-2.5 shrink-0 rounded-[2px] object-cover sm:h-3.5 sm:w-3.5"
                />
                <span className="truncate text-[7px] font-bold text-[#111827] sm:text-[10px]">
                  Conversor .xlsx
                </span>
              </div>
              <div className="flex items-center gap-1 text-[7px] font-bold leading-none text-[#64748b] sm:gap-2 sm:text-[10px]">
                <span className="hidden sm:inline">—</span>
                <span className="text-[#ef4444]">×</span>
              </div>
            </div>

            {/* Abas ttk.Notebook */}
            <div className="hidden gap-1 border-b border-[#cbd5e1] bg-[#e2e8f0] px-2.5 pt-1 text-[9px] font-bold sm:flex">
              <span className="rounded-t border border-b-0 border-[#cbd5e1] bg-[#f0f0f0] px-2.5 py-0.5 text-[#0f172a]">
                Pressão
              </span>
              <span className="rounded-t px-2.5 py-0.5 text-[#64748b]">
                Pontos .xlsx
              </span>
            </div>

            {/* Corpo real */}
            <div className="grid grid-cols-1 gap-1.5 p-1.5 text-[7.5px] leading-tight sm:grid-cols-2 sm:gap-2 sm:p-2.5 sm:text-[9px]">
              {/* Pressão (sempre visível) */}
              <div className="flex flex-col justify-between gap-1 rounded border border-[#cbd5e1] bg-white p-1.5 sm:gap-1.5 sm:rounded-md sm:p-2">
                <span className="text-[7px] font-extrabold uppercase tracking-wide text-[#107c41] sm:text-[8.5px]">
                  Pressão
                </span>
                <div className="flex items-center justify-between font-mono text-[7.5px] font-bold text-[#0f172a] sm:text-[9.5px]">
                  <span className="rounded border border-[#cbd5e1] bg-[#f8fafc] px-1 py-0.5 sm:px-1.5">
                    10 bar
                  </span>
                  <span className="text-[#64748b]">→</span>
                  <span className="rounded border border-[#cbd5e1] bg-[#f8fafc] px-1 py-0.5 sm:px-1.5">
                    psi
                  </span>
                </div>
                <div className="rounded bg-[#4ac0ff] py-0.5 text-center text-[7px] font-extrabold text-[#082f49] sm:py-1 sm:text-[9px]">
                  Inverter ⇄
                </div>
                <div className="rounded bg-[#ecfdf5] px-1 py-0.5 text-center font-mono text-[8px] font-extrabold text-[#107c41] sm:px-1.5 sm:py-1 sm:text-[10px]">
                  145.03 psi
                </div>
              </div>

              {/* 4-20mA + Excel (desktop) */}
              <div className="hidden flex-col justify-between gap-1.5 rounded-md border border-[#cbd5e1] bg-white p-2 sm:flex">
                <span className="text-[8.5px] font-extrabold uppercase tracking-wide text-[#107c41]">
                  4–20 mA
                </span>
                <div className="space-y-1 font-mono text-[8.5px] text-[#334155]">
                  <div className="flex justify-between">
                    <span>0°C</span>
                    <b className="text-[#107c41]">4.0 mA</b>
                  </div>
                  <div className="flex justify-between">
                    <span>100°C</span>
                    <b className="text-[#107c41]">12.0 mA</b>
                  </div>
                  <div className="flex justify-between">
                    <span>200°C</span>
                    <b className="text-[#107c41]">20.0 mA</b>
                  </div>
                </div>
                <div className="rounded bg-[#107c41] py-1 text-center text-[9px] font-extrabold text-white shadow">
                  ✓ pontos.xlsx
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
