"use client";

interface NightlineBannerProps {
  onPlay: () => void;
}

export function NightlineBanner({ onPlay }: NightlineBannerProps) {
  return (
    <section
      onClick={onPlay}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onPlay();
      }}
      aria-label="Jogar NIGHTLINE GT"
      className="group order-0 relative flex min-h-[96px] cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-[22px] bg-[#07060d] px-4 py-3 text-white shadow-[0_22px_52px_rgba(0,0,0,0.62)] ring-1 ring-white/15 transition-transform duration-300 hover:-translate-y-0.5 lg:order-none lg:min-h-[124px] lg:rounded-[26px] lg:px-6 lg:py-4 xl:min-h-[136px]"
    >
      {/* Key art AAA full-bleed em WebP (Supra MK4 + Skyline R34 + AE86 na Wangan chuvosa) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/games/nightline-gt/nightline-banner-pro.webp"
        alt="NIGHTLINE GT Key Art"
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_58%] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
      />

      {/* Vinheta cinematográfica suave apenas na esquerda e borda direita para contraste limpo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(6, 7, 15, 0.88) 0%, rgba(8, 10, 22, 0.62) 38%, rgba(8, 10, 22, 0.14) 68%, rgba(6, 7, 15, 0.48) 100%)",
        }}
      />

      {/* Reflexo especular superior sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />

      {/* Bloco esquerdo: Logo NIGHTLINE GT + subtítulo */}
      <div className="relative z-10 flex min-w-0 flex-col gap-1.5">
        <div className="flex items-center gap-2.5">
          <h2 className="m-0 text-[21px] font-black italic leading-none tracking-wider text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)] sm:text-[26px] lg:text-[30px]">
            NIGHTLINE
          </h2>
          <span className="inline-flex items-center rounded-md bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 px-2 py-0.5 text-[12px] font-black italic leading-none text-white shadow-[0_0_18px_rgba(244,63,94,0.75)] ring-1 ring-amber-200/75 sm:text-[14px]">
            GT
          </span>
        </div>

        <p className="font-tech m-0 truncate text-[9.5px] font-semibold uppercase tracking-[0.2em] text-cyan-200/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:text-[11px]">
          Midnight Synthwave Street Racing
        </p>
      </div>

      {/* Botão Jogar à direita */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPlay();
        }}
        className="relative z-10 inline-flex shrink-0 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[12px] font-black uppercase tracking-wide text-[#090a12] shadow-[0_10px_28px_rgba(0,0,0,0.55)] backdrop-blur-md transition duration-200 group-hover:scale-105 group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-orange-400 group-hover:text-white active:scale-95 cursor-pointer sm:px-6 sm:py-2.5"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M8 5.2v13.6L19 12z" />
        </svg>
        Jogar
      </button>
    </section>
  );
}
