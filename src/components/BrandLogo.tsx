interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Bespoke glossy golden stone emblem */}
      <div className="relative h-10 w-10 shrink-0 sm:h-11 sm:w-11">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-sm"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="stoneGold" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#f5dfb0" />
              <stop offset="45%" stopColor="#c5a45e" />
              <stop offset="100%" stopColor="#7a5824" />
            </radialGradient>
            <linearGradient id="ringGold" x1="0" y1="0" x2="48" y2="48">
              <stop offset="0%" stopColor="#e6d0a3" />
              <stop offset="100%" stopColor="#896632" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="22" stroke="url(#ringGold)" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="18" fill="url(#stoneGold)" />
          <path
            d="M15 26.5C15 20.5 20 14 27 14C31.5 14 35 16.8 35 21C35 26.5 29.5 34 21.5 34C17.5 34 15 30.8 15 26.5Z"
            fill="#ffffff"
            fillOpacity="0.18"
          />
          <ellipse cx="19" cy="18.5" rx="4.5" ry="2.2" transform="rotate(-28 19 18.5)" fill="#fff8e7" fillOpacity="0.55" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-semibold tracking-[0.14em] sm:text-xl ${
            isLight ? 'text-white' : 'text-navy-900'
          }`}
        >
          SAI ST<span className="text-gold-500">O</span>NE
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[9px] font-medium uppercase tracking-[0.22em] sm:text-[10px] ${
              isLight ? 'text-white/70' : 'text-navy-700/75'
            }`}
          >
            Human Resources Consultancy
          </span>
        )}
      </div>
    </div>
  );
}
