export function BrandLogo({ variant = 'light', compact = false }) {
  const isLight = variant === 'light'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Custom geometric monogram: Shield + Road Horizon + Golden Peak */}
      <span
        className={`relative flex shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ${
          compact ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11'
        } ${
          isLight
            ? 'bg-gradient-to-br from-[#1458B8] to-[#06245B] ring-1 ring-white/20 shadow-lg shadow-[#031638]/40'
            : 'bg-gradient-to-br from-[#06245B] to-[#031638] ring-1 ring-[#06245B]/15 shadow-md shadow-[#06245B]/20'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7 sm:h-8 sm:w-8" fill="none">
          {/* Dynamic red speed arc */}
          <path
            d="M8 26C11 16.5 18.5 11 29.5 10.5"
            stroke="#E5252A"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Golden road sweep */}
          <path
            d="M11 30.5C15.5 23.5 22.5 19.5 32.5 19"
            stroke="#FFC928"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Clean white JT road chevron */}
          <path
            d="M14 13.5H25.5L19.5 21.5M20 21.5L16.5 27.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? 'text-[15px]' : 'text-[16px] sm:text-[18px]'
          } ${isLight ? 'text-white' : 'text-[#06245B]'}`}
        >
          JAISWAL <span className="text-[#FFC928]">TRAVELS</span>
        </span>
        <span
          className={`mt-1 text-[10px] font-medium tracking-[0.06em] sm:text-[11px] ${
            isLight ? 'text-white/75' : 'text-[#06245B]/70'
          }`}
        >
          Travel Safe... Travel Happy...
        </span>
      </span>
    </span>
  )
}
