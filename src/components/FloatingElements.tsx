export function FloatingElements() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Drifting clouds */}
      <svg
        viewBox="0 0 140 76"
        className="animate-cloud-drift absolute left-[3%] top-24 w-24 sm:w-32 opacity-80 drop-shadow-sm"
      >
        <path
          d="M32 64h78a20 20 0 0 0 3-39.8A28 28 0 0 0 58 18a22 22 0 0 0-34 17A16 16 0 0 0 32 64Z"
          fill="#FFFFFF"
        />
      </svg>

      <svg
        viewBox="0 0 140 76"
        className="animate-cloud-drift absolute right-[5%] top-16 w-20 sm:w-28 opacity-75 drop-shadow-sm"
        style={{ animationDelay: "-4s" }}
      >
        <path
          d="M32 64h78a20 20 0 0 0 3-39.8A28 28 0 0 0 58 18a22 22 0 0 0-34 17A16 16 0 0 0 32 64Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Floating Star top-left */}
      <svg
        viewBox="0 0 48 48"
        className="animate-sparkle absolute left-[12%] top-[14%] w-8 sm:w-10 text-[#FBBF24] drop-shadow-[0_4px_12px_rgba(251,191,36,0.55)]"
      >
        <path
          d="M24 3l5.7 12.1L43 16.9l-9.7 9.3 2.4 13.3L24 33l-11.7 6.5 2.4-13.3L5 16.9l13.3-1.8L24 3Z"
          fill="currentColor"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Extra twinkling star mid-top */}
      <svg
        viewBox="0 0 48 48"
        className="animate-sparkle absolute left-[48%] top-[20%] hidden md:block w-7 text-[#FB923C] drop-shadow-[0_4px_10px_rgba(251,146,60,0.45)]"
        style={{ animationDelay: "-1.6s" }}
      >
        <path
          d="M24 3l5.7 12.1L43 16.9l-9.7 9.3 2.4 13.3L24 33l-11.7 6.5 2.4-13.3L5 16.9l13.3-1.8L24 3Z"
          fill="currentColor"
          stroke="#EA580C"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Floating Pencil */}
      <svg
        viewBox="0 0 64 64"
        className="animate-float-orbit hidden sm:block absolute left-[4%] top-[44%] w-12 rotate-[-18deg] drop-shadow-md"
      >
        <rect
          x="18"
          y="10"
          width="20"
          height="36"
          rx="4"
          fill="#FBBF24"
          stroke="#1E1B4B"
          strokeWidth="2.5"
        />
        <rect
          x="18"
          y="8"
          width="20"
          height="9"
          rx="3"
          fill="#FB7185"
          stroke="#1E1B4B"
          strokeWidth="2.5"
        />
        <path
          d="M18 46l10 13 10-13H18Z"
          fill="#FDE68A"
          stroke="#1E1B4B"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M25 55l3 4 3-4h-6Z" fill="#1E1B4B" />
      </svg>

      {/* Letter A badge */}
      <div className="animate-float-slow absolute right-[6%] top-[34%] hidden md:flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-white/90 bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] font-display text-xl font-bold text-white shadow-[0_10px_24px_rgba(124,58,237,0.3)] rotate-12">
        A
      </div>

      {/* Letter B badge */}
      <div className="animate-float-reverse absolute left-[6%] bottom-[14%] hidden lg:flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-white/90 bg-gradient-to-br from-[#38BDF8] to-[#2563EB] font-display text-lg font-bold text-white shadow-[0_10px_24px_rgba(37,99,235,0.28)] -rotate-12">
        B
      </div>

      {/* Letter C badge */}
      <div className="animate-float-orbit absolute left-[44%] bottom-10 hidden lg:flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-white/90 bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] font-display text-base font-bold text-[#1E1B4B] shadow-[0_10px_24px_rgba(245,158,11,0.3)] rotate-6">
        C
      </div>

      {/* Number 123 pill */}
      <div className="animate-float-slow absolute right-[12%] bottom-[14%] hidden lg:flex h-11 px-3.5 items-center justify-center rounded-full border-2 border-white/90 bg-gradient-to-br from-[#FB923C] to-[#F97316] font-display text-base font-bold text-white shadow-[0_10px_24px_rgba(249,115,22,0.3)] rotate-6">
        1 2 3
      </div>

      {/* Geometric shapes */}
      <svg
        viewBox="0 0 40 40"
        className="animate-float-orbit absolute left-[46%] top-12 hidden md:block w-7 opacity-85"
      >
        <polygon
          points="20,4 36,34 4,34"
          fill="#FDBA74"
          stroke="#EA580C"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>

      <div className="animate-sparkle absolute right-[28%] top-20 h-5 w-5 rounded-full border-2 border-white bg-[#60A5FA] shadow-[0_0_16px_rgba(96,165,250,0.7)]" />

      <div className="animate-float-reverse absolute left-[24%] bottom-16 hidden sm:block h-5 w-5 rotate-45 rounded-md border-2 border-white bg-[#C084FC] shadow-[0_0_14px_rgba(192,132,252,0.65)]" />
    </div>
  );
}
