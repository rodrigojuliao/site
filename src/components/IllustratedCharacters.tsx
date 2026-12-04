export function ExplorerGirlIllustration({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 200"
      fill="none"
      aria-hidden="true"
      className={`animate-character-bob ${className}`}
    >
      {/* Soft shadow */}
      <ellipse cx="90" cy="184" rx="46" ry="10" fill="#6366F1" opacity="0.16" />

      {/* Cape / backpack strap */}
      <rect
        x="48"
        y="108"
        width="84"
        height="54"
        rx="24"
        fill="#7C3AED"
        stroke="#1E1B4B"
        strokeWidth="3.5"
      />
      {/* Shirt */}
      <path
        d="M58 116c0-10 14-16 32-16s32 6 32 16v42c0 8-6 14-14 14H72c-8 0-14-6-14-14v-42Z"
        fill="#38BDF8"
        stroke="#1E1B4B"
        strokeWidth="3.5"
      />
      {/* Star emblem on shirt */}
      <path
        d="M90 124l3.6 7.4 8.2 1.2-5.9 5.8 1.4 8.2L90 142.8l-7.3 3.8 1.4-8.2-5.9-5.8 8.2-1.2L90 124Z"
        fill="#FDE047"
        stroke="#1E1B4B"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Waving left arm holding magnifying glass */}
      <g className="animate-character-wave">
        <path
          d="M58 122c-16-4-24-16-24-28"
          stroke="#FDBA74"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M58 122c-16-4-24-16-24-28"
          stroke="#1E1B4B"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Magnifying glass */}
        <line
          x1="34"
          y1="92"
          x2="34"
          y2="74"
          stroke="#F97316"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle
          cx="34"
          cy="58"
          r="16"
          fill="#E0F2FE"
          stroke="#1E1B4B"
          strokeWidth="3.5"
        />
        <path
          d="M27 52a8 8 0 0 1 8-4"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Right arm */}
      <path
        d="M122 122c14 6 20 18 16 30"
        stroke="#FDBA74"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Head */}
      <circle
        cx="90"
        cy="72"
        r="34"
        fill="#FDBA74"
        stroke="#1E1B4B"
        strokeWidth="3.5"
      />

      {/* Curly hair puffs */}
      <circle cx="58" cy="60" r="14" fill="#4C1D95" stroke="#1E1B4B" strokeWidth="3" />
      <circle cx="122" cy="60" r="14" fill="#4C1D95" stroke="#1E1B4B" strokeWidth="3" />
      <path
        d="M56 64c4-22 20-34 34-34s30 12 34 34c-10-8-22-12-34-12s-24 4-34 12Z"
        fill="#4C1D95"
        stroke="#1E1B4B"
        strokeWidth="3.2"
      />

      {/* Explorer Cap */}
      <path
        d="M62 46c4-14 16-22 28-22s24 8 28 22H62Z"
        fill="#FBBF24"
        stroke="#1E1B4B"
        strokeWidth="3.2"
      />
      <path
        d="M54 46h76c4 0 6 4 2 6-14 4-62 4-78 0-4-2-4-6 0-6Z"
        fill="#F97316"
        stroke="#1E1B4B"
        strokeWidth="3"
      />

      {/* Eyes & Smile */}
      <circle cx="78" cy="72" r="4.2" fill="#1E1B4B" />
      <circle cx="102" cy="72" r="4.2" fill="#1E1B4B" />
      <circle cx="79.5" cy="70.5" r="1.4" fill="#FFFFFF" />
      <circle cx="103.5" cy="70.5" r="1.4" fill="#FFFFFF" />
      <ellipse cx="70" cy="80" rx="5" ry="3" fill="#FB7185" opacity="0.55" />
      <ellipse cx="110" cy="80" rx="5" ry="3" fill="#FB7185" opacity="0.55" />
      <path
        d="M80 83c4 6 16 6 20 0"
        stroke="#1E1B4B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ExplorerBoyIllustration({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 190"
      fill="none"
      aria-hidden="true"
      className={`animate-character-bob ${className}`}
    >
      <ellipse cx="90" cy="176" rx="46" ry="10" fill="#7C3AED" opacity="0.16" />

      {/* Overalls / Shirt */}
      <path
        d="M58 112c0-10 14-16 32-16s32 6 32 16v42c0 8-6 14-14 14H72c-8 0-14-6-14-14v-42Z"
        fill="#F97316"
        stroke="#1E1B4B"
        strokeWidth="3.5"
      />
      <rect
        x="72"
        y="124"
        width="36"
        height="28"
        rx="8"
        fill="#FEF08A"
        stroke="#1E1B4B"
        strokeWidth="2.8"
      />
      <text
        x="90"
        y="144"
        textAnchor="middle"
        fill="#1E1B4B"
        fontSize="16"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        ABC
      </text>

      {/* Right arm holding giant pencil */}
      <g className="animate-character-wave">
        <path
          d="M122 118c16-4 24-14 26-26"
          stroke="#FDE68A"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <g transform="translate(136 38) rotate(18)">
          <rect
            x="0"
            y="10"
            width="14"
            height="48"
            rx="3"
            fill="#FBBF24"
            stroke="#1E1B4B"
            strokeWidth="2.8"
          />
          <rect
            x="0"
            y="4"
            width="14"
            height="9"
            rx="2"
            fill="#FB7185"
            stroke="#1E1B4B"
            strokeWidth="2.8"
          />
          <path
            d="M0 58l7 12 7-12H0Z"
            fill="#FEF3C7"
            stroke="#1E1B4B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Head */}
      <circle
        cx="90"
        cy="68"
        r="34"
        fill="#FDE68A"
        stroke="#1E1B4B"
        strokeWidth="3.5"
      />

      {/* Playful hair */}
      <path
        d="M56 62c2-22 18-34 36-34 16 0 30 10 32 30-10-8-22-10-34-10-12 0-24 4-34 14Z"
        fill="#1E1B4B"
      />
      <path
        d="M84 28c6-10 18-8 16 2"
        stroke="#1E1B4B"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Round Glasses */}
      <circle
        cx="77"
        cy="69"
        r="11"
        fill="#FFFFFF"
        fillOpacity="0.45"
        stroke="#2563EB"
        strokeWidth="3"
      />
      <circle
        cx="103"
        cy="69"
        r="11"
        fill="#FFFFFF"
        fillOpacity="0.45"
        stroke="#2563EB"
        strokeWidth="3"
      />
      <line x1="88" y1="69" x2="92" y2="69" stroke="#2563EB" strokeWidth="3" />

      {/* Eyes & Smile */}
      <circle cx="77" cy="69" r="3.6" fill="#1E1B4B" />
      <circle cx="103" cy="69" r="3.6" fill="#1E1B4B" />
      <ellipse cx="67" cy="79" rx="4.5" ry="2.6" fill="#FB7185" opacity="0.5" />
      <ellipse cx="113" cy="79" rx="4.5" ry="2.6" fill="#FB7185" opacity="0.5" />
      <path
        d="M80 82c5 6 15 6 20 0"
        stroke="#1E1B4B"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MascotStarOwl({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`animate-float-slow ${className}`}
    >
      {/* Wings */}
      <ellipse
        cx="26"
        cy="68"
        rx="14"
        ry="22"
        transform="rotate(14 26 68)"
        fill="#7C3AED"
        stroke="#1E1B4B"
        strokeWidth="3"
      />
      <ellipse
        cx="94"
        cy="68"
        rx="14"
        ry="22"
        transform="rotate(-14 94 68)"
        fill="#7C3AED"
        stroke="#1E1B4B"
        strokeWidth="3"
      />
      {/* Body */}
      <rect
        x="28"
        y="24"
        width="64"
        height="76"
        rx="32"
        fill="#8B5CF6"
        stroke="#1E1B4B"
        strokeWidth="3.5"
      />
      {/* Belly */}
      <ellipse cx="60" cy="76" rx="22" ry="18" fill="#FEF08A" />
      {/* Ear tufts */}
      <path d="M36 28l-6-12 16 6Z" fill="#7C3AED" stroke="#1E1B4B" strokeWidth="3" strokeLinejoin="round" />
      <path d="M84 28l6-12-16 6Z" fill="#7C3AED" stroke="#1E1B4B" strokeWidth="3" strokeLinejoin="round" />
      {/* Eyes */}
      <circle cx="47" cy="48" r="11" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.8" />
      <circle cx="73" cy="48" r="11" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.8" />
      <circle cx="48" cy="48" r="4.5" fill="#1E1B4B" />
      <circle cx="72" cy="48" r="4.5" fill="#1E1B4B" />
      <circle cx="49.5" cy="46.5" r="1.5" fill="#FFFFFF" />
      <circle cx="73.5" cy="46.5" r="1.5" fill="#FFFFFF" />
      {/* Beak */}
      <path d="M55 56l5 8 5-8h-10Z" fill="#F97316" stroke="#1E1B4B" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Feet */}
      <path d="M46 100v8m-4 0h8M74 100v8m-4 0h8" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

