import { offerConfig } from "@/config/offer";

const pillColors = [
  "bg-[#DBEAFE] text-[#1D4ED8] border-sky-200",
  "bg-[#FEF3C7] text-[#B45309] border-amber-200",
  "bg-[#EDE9FE] text-[#6D28D9] border-purple-200",
  "bg-[#FFEDD5] text-[#C2410C] border-orange-200",
];

export function DiscoveryMarquee() {
  const items = [...offerConfig.marqueeItems, ...offerConfig.marqueeItems];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper relative overflow-hidden border-y border-indigo-100 bg-white/95 py-3.5 select-none"
    >
      <div className="animate-marquee flex items-center gap-4">
        {items.map((text, index) => (
          <span
            key={`${text}-${index}`}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-display text-xs sm:text-sm font-bold whitespace-nowrap shadow-2xs ${
              pillColors[index % pillColors.length]
            }`}
          >
            <span className="text-xs">★</span>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

