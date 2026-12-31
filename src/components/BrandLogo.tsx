interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <div
      className={`inline-flex items-center select-none transition-all duration-200 ${
        isLight
          ? 'rounded-xl bg-white/95 px-2.5 py-1.5 shadow-sm ring-1 ring-white/20'
          : ''
      }`}
    >
      <img
        src="/images/sai-stone-logo.png"
        alt="SAI STONE Human Resources Consultancy"
        className={`w-auto object-contain ${
          compact ? 'h-8 sm:h-9' : 'h-10 sm:h-11'
        }`}
      />
    </div>
  );
}
