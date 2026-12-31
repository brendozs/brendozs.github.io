"use client";

interface NightlineGamePageProps {
  onBack: () => void;
}

export function NightlineGamePage({ onBack }: NightlineGamePageProps) {
  return (
    <>
      {/* ═══ MOBILE (< lg): TELA CHEIA 100% IMERSIVA (sem menu copiar ao segurar) ═══ */}
      <div
        onContextMenu={(e) => e.preventDefault()}
        className="fixed inset-0 z-[120] flex select-none touch-none flex-col bg-[#07040f] lg:hidden"
        style={{ WebkitTouchCallout: "none", WebkitUserSelect: "none" }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Voltar ao portfólio"
          style={{
            top: "calc(10px + env(safe-area-inset-top, 0px))",
            left: "calc(10px + env(safe-area-inset-left, 0px))",
          }}
          className="fixed z-[130] inline-flex select-none items-center gap-1 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-bold text-white/90 backdrop-blur-md ring-1 ring-white/20 transition active:scale-95 cursor-pointer"
        >
          ← Sair
        </button>

        <iframe
          src="/games/nightline-gt/index.html"
          title="NIGHTLINE GT"
          allow="autoplay; fullscreen"
          className="h-full w-full border-0 bg-[#07040f]"
        />
      </div>

      {/* ═══ DESKTOP (lg+): QUASE TELA CHEIA LIMPA AO LADO DA BARRA LATERAL ═══ */}
      <div
        className="hub-card relative hidden min-h-0 flex-1 overflow-hidden p-1.5 lg:flex"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 50% 0%, rgba(217, 70, 239, 0.16) 0%, transparent 65%), radial-gradient(50% 45% at 50% 100%, rgba(34, 211, 238, 0.14) 0%, transparent 65%), var(--panel-bg)",
        }}
      >
        <div className="relative flex min-h-0 flex-1 overflow-hidden rounded-[22px] bg-[#07040f] shadow-[0_24px_60px_rgba(0,0,0,0.7)] ring-1 ring-white/15">
          <iframe
            src="/games/nightline-gt/index.html"
            title="NIGHTLINE GT"
            allow="autoplay; fullscreen"
            className="h-full w-full border-0 bg-[#07040f]"
          />
        </div>
      </div>
    </>
  );
}
