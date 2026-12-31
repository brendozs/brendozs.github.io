export function BrandLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand-logo.webp?v=2"
      alt="@brendo.zs"
      decoding="async"
      className={`${className} object-contain select-none`}
    />
  );
}
