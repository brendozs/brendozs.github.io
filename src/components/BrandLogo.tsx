export function BrandLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Símbolo do Arquivo"
    >
      <defs>
        <linearGradient
          id="prism-main"
          x1="6"
          y1="4"
          x2="30"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.48" />
        </linearGradient>
        <linearGradient
          id="prism-ring"
          x1="4"
          y1="28"
          x2="32"
          y2="8"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="0.72" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      {/* Anel orbital fino inclinado */}
      <ellipse
        cx="18"
        cy="18"
        rx="14.5"
        ry="7.4"
        transform="rotate(-32 18 18)"
        stroke="url(#prism-ring)"
        strokeWidth="1.35"
      />

      {/* Prisma estrela-bússola central (4 pontas lapidadas) */}
      <path
        d="M18 4.2C18.55 11.7 21.3 14.45 28.8 18C21.3 21.55 18.55 24.3 18 31.8C17.45 24.3 14.7 21.55 7.2 18C14.7 14.45 17.45 11.7 18 4.2Z"
        fill="url(#prism-main)"
      />

      {/* Faceta interna luminosa */}
      <path
        d="M18 11.4L21.1 18L18 24.6L14.9 18L18 11.4Z"
        fill="currentColor"
        fillOpacity="0.22"
      />

      {/* Satélite minimalista na órbita */}
      <circle cx="28.6" cy="10.4" r="1.75" fill="currentColor" />
    </svg>
  );
}
