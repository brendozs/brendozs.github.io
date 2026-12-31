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
      className="group order-0 relative flex min-h-[86px] cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-[22px] px-4 py-3 text-white shadow-[0_20px_48px_rgba(0,0,0,0.55)] ring-1 ring-white/15 transition-transform duration-300 hover:-translate-y-0.5 lg:order-none lg:min-h-[118px] lg:rounded-[26px] lg:px-6 lg:py-4 xl:min-h-[128px]"
      style={{
        background:
          "radial-gradient(46% 120% at 62% 85%, rgba(255, 118, 64, 0.38) 0%, rgba(217, 70, 239, 0.24) 38%, transparent 72%), radial-gradient(42% 130% at 10% 25%, rgba(34, 211, 238, 0.18) 0%, transparent 65%), linear-gradient(108deg, #070414 0%, #130829 48%, #1e0b36 78%, #0c051c 100%)",
      }}
    >
      {/* Sol synthwave no horizonte centro-direita */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[24%] -bottom-10 h-32 w-32 rounded-full opacity-80 blur-[0.4px] sm:right-[28%] lg:right-[26%] lg:-bottom-12 lg:h-40 lg:w-40"
        style={{
          background:
            "linear-gradient(180deg, #fde047 0%, #fb923c 48%, #ec4899 100%)",
          WebkitMaskImage:
            "repeating-linear-gradient(180deg, #000 0px, #000 7px, transparent 7px, transparent 9.5px)",
          maskImage:
            "repeating-linear-gradient(180deg, #000 0px, #000 7px, transparent 7px, transparent 9.5px)",
        }}
      />

      {/* Pista neon em perspectiva */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      >
        <defs>
          <linearGradient id="nl-road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#120726" stopOpacity="0" />
            <stop offset="100%" stopColor="#070312" stopOpacity="0.92" />
          </linearGradient>
        </defs>
        <polygon points="295,52 435,52 545,120 170,120" fill="url(#nl-road)" />
        <line
          x1="295"
          y1="52"
          x2="170"
          y2="120"
          stroke="#22d3ee"
          strokeWidth="2.2"
          strokeOpacity="0.88"
        />
        <line
          x1="435"
          y1="52"
          x2="545"
          y2="120"
          stroke="#ec4899"
          strokeWidth="2.2"
          strokeOpacity="0.88"
        />
        <line
          x1="365"
          y1="54"
          x2="358"
          y2="120"
          stroke="#fde047"
          strokeWidth="1.6"
          strokeDasharray="7 7"
          strokeOpacity="0.68"
        />
      </svg>

      {/* Prédio cyberpunk à direita (sprite real do jogo) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/games/nightline-gt/images/building_cyber.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] -top-1 hidden h-[112%] w-auto object-contain opacity-38 mix-blend-lighten sm:block"
      />

      {/* Formação JDM real do jogo (AE86 + Supra herói + Skyline R34) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[108px] bottom-1 z-[6] hidden items-end sm:flex lg:right-[138px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/games/nightline-gt/images/car_ae86.png"
          alt=""
          className="-mr-4 mb-2 h-11 w-auto object-contain opacity-88 drop-shadow-[0_6px_14px_rgba(34,211,238,0.38)] transition-transform duration-300 group-hover:-translate-x-1 lg:h-[54px]"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/games/nightline-gt/images/car_supra.png"
          alt=""
          className="relative z-10 h-16 w-auto object-contain drop-shadow-[0_10px_22px_rgba(255,94,30,0.65)] transition-transform duration-300 group-hover:scale-105 lg:h-[82px]"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/games/nightline-gt/images/car_jdm.png"
          alt=""
          className="-ml-4 mb-2 h-11 w-auto object-contain opacity-92 drop-shadow-[0_6px_14px_rgba(236,72,153,0.42)] transition-transform duration-300 group-hover:translate-x-1 lg:h-[54px]"
        />
      </div>

      {/* Vinheta esquerda para contraste limpo do título */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-[58%] bg-gradient-to-r from-[#070414]/92 via-[#0e0620]/68 to-transparent"
      />

      {/* Bloco esquerdo: somente NIGHTLINE GT + tagline limpa */}
      <div className="relative z-10 flex min-w-0 flex-col gap-1.5">
        <div className="flex items-center gap-2.5">
          <h2 className="m-0 text-[20px] font-black italic leading-none tracking-wider text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-[24px] lg:text-[28px]">
            NIGHTLINE
          </h2>
          <span className="inline-flex items-center rounded-md bg-gradient-to-r from-pink-500 to-rose-500 px-2 py-0.5 text-[12px] font-black italic leading-none text-white shadow-[0_0_16px_rgba(236,72,153,0.7)] ring-1 ring-amber-300/75 sm:text-[14px]">
            GT
          </span>
        </div>

        <p className="font-tech m-0 truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200/80 sm:text-[11px]">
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
        className="relative z-10 inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-400 px-4 py-2 text-[12px] font-black uppercase tracking-wide text-white shadow-[0_10px_28px_rgba(236,72,153,0.55)] ring-1 ring-white/25 transition duration-200 group-hover:scale-105 group-hover:brightness-110 active:scale-95 cursor-pointer sm:px-6 sm:py-2.5"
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
