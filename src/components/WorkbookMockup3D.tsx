import Image from "next/image";
import { offerConfig } from "@/config/offer";

interface WorkbookMockup3DProps {
  size?: "hero" | "offer";
}

export function WorkbookMockup3D({ size = "hero" }: WorkbookMockup3DProps) {
  const isOffer = size === "offer";
  const { coverImage } = offerConfig.media;

  return (
    <div
      className={`relative mx-auto flex items-center justify-center select-none ${
        isOffer
          ? "w-full max-w-[460px] py-8 sm:py-10"
          : "w-full max-w-[420px] py-6 sm:py-8"
      }`}
    >
      {/* Pulsing ambient illumination behind the workbook */}
      <div
        aria-hidden="true"
        className={`animate-gradient-drift absolute inset-2 rounded-full blur-3xl opacity-85 ${
          isOffer
            ? "bg-gradient-to-tr from-[#FDE047]/70 via-[#93C5FD]/60 to-[#C4B5FD]/70"
            : "bg-gradient-to-tr from-[#BAE6FD]/75 via-[#FDE68A]/65 to-[#DDD6FE]/75"
        }`}
      />

      {/* Fanned back page 1 (Right tilt) */}
      <div
        aria-hidden="true"
        className={`animate-page-sway-right absolute right-0 sm:right-2 top-8 sm:top-10 w-[68%] rounded-2xl border-2 border-[#C4B5FD] bg-gradient-to-br from-[#F5F3FF] via-white to-[#FEF9C3] p-4 shadow-[0_18px_40px_-15px_rgba(79,70,229,0.34)] origin-bottom-left ${
          isOffer ? "h-[360px] sm:h-[410px]" : "h-[320px] sm:h-[360px]"
        }`}
      >
        <div className="flex items-center justify-between border-b border-purple-200 pb-2">
          <span className="rounded-full bg-[#7C3AED] px-2.5 py-0.5 font-display text-[10px] font-bold text-white">
            RIMA QUE COMBINA
          </span>
          <span className="text-[10px] font-bold text-purple-600">PDF</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-amber-100/90 p-2 text-center border border-amber-200">
            <span className="block font-display text-xs font-bold text-[#1E1B4B]">
              GATO
            </span>
            <span className="text-[10px] text-amber-700 font-semibold">
              combina com...
            </span>
          </div>
          <div className="rounded-xl bg-sky-100/90 p-2 text-center border border-sky-200">
            <span className="block font-display text-xs font-bold text-[#1E1B4B]">
              PATO
            </span>
            <span className="text-[10px] text-sky-700 font-semibold">
              som igual!
            </span>
          </div>
          <div className="rounded-xl bg-purple-100/90 p-2 text-center border border-purple-200">
            <span className="block font-display text-xs font-bold text-[#1E1B4B]">
              BOLA
            </span>
          </div>
          <div className="rounded-xl bg-orange-100/90 p-2 text-center border border-orange-200">
            <span className="block font-display text-xs font-bold text-[#1E1B4B]">
              MOLA
            </span>
          </div>
        </div>
      </div>

      {/* Fanned back page 2 (Left-bottom peek) */}
      <div
        aria-hidden="true"
        className={`animate-page-sway-left hidden sm:block absolute left-0 top-12 w-[65%] rounded-2xl border-2 border-[#7DD3FC] bg-gradient-to-br from-[#EFF6FF] via-white to-[#FFF7ED] p-4 shadow-[0_18px_36px_-14px_rgba(37,99,235,0.3)] origin-bottom-right ${
          isOffer ? "h-[345px] sm:h-[395px]" : "h-[305px] sm:h-[345px]"
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
        </div>
        <div className="mt-3 rounded-lg bg-sky-100 px-2 py-1 font-display text-[10px] font-bold text-sky-900">
          PALAVRA SECRETA
        </div>
        <div className="mt-3 flex gap-1.5">
          {["B", "O", "L", "A"].map((letter) => (
            <span
              key={letter}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-300 bg-white font-display text-xs font-bold text-[#1E1B4B]"
            >
              {letter}
            </span>
          ))}
        </div>
      </div>

      {/* Main 3D Spiral Workbook with the official uploaded cover */}
      <div className="group relative [perspective:1200px] z-10 w-[78%] sm:w-[75%]">
        <div className="animate-workbook-float relative rounded-r-3xl rounded-l-xl transition-transform duration-500 group-hover:[transform:rotateY(-1deg)_rotateX(0deg)_translateY(-8px)_scale(1.02)]">
          {/* Paper thickness stack (bottom + right edge) */}
          <div
            aria-hidden="true"
            className="absolute inset-y-2 -right-3 left-4 rounded-r-3xl border border-amber-300 bg-gradient-to-b from-[#FEF3C7] via-[#FDE68A] to-[#FDBA74] shadow-lg translate-y-2.5"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-1 -right-1.5 left-3 rounded-r-3xl border border-sky-200 bg-[#F8FAFC] translate-y-1.5"
          />

          {/* Front Glossy Cover displaying the user's uploaded artwork */}
          <div className="relative aspect-[724/1024] w-full overflow-hidden rounded-r-3xl rounded-l-xl border-[3px] border-white bg-sky-100 shadow-[0_28px_60px_-14px_rgba(49,46,129,0.55)]">
            <Image
              src={coverImage.src}
              alt={coverImage.alt}
              width={coverImage.width}
              height={coverImage.height}
              priority={size === "hero"}
              sizes={
                isOffer
                  ? "(max-width: 640px) 78vw, 350px"
                  : "(max-width: 640px) 78vw, 320px"
              }
              className="h-full w-full object-cover"
            />

            {/* Subtle left-edge spine shadow to anchor spiral rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#1E1B4B]/22 to-transparent"
            />

            {/* Animated glossy diagonal light sweep */}
            <div
              aria-hidden="true"
              className="animate-cover-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />

            {/* Floating "PDF" quality tag */}
            <span className="absolute bottom-3 right-3 rounded-full border border-white/90 bg-[#FBBF24] px-3 py-1 font-display text-xs font-bold text-[#1E1B4B] shadow-md">
              Apostila em PDF
            </span>
          </div>

          {/* Realistic Twin-Wire Spiral Spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 -left-3.5 z-20 flex flex-col justify-between py-1"
          >
            {Array.from({ length: 14 }).map((_, index) => (
              <div key={index} className="relative flex items-center">
                {/* Punched hole on cover */}
                <span className="absolute left-5 h-2.5 w-2.5 rounded-full bg-[#1E1B4B]/75 shadow-inner" />
                {/* Metallic white/silver spiral ring */}
                <span className="h-3.5 w-7 rounded-full border-2 border-[#CBD5E1] bg-gradient-to-b from-white via-[#E2E8F0] to-[#94A3B8] shadow-[0_2px_4px_rgba(15,23,42,0.35)]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating orbiting sparkles around the workbook */}
      <span
        aria-hidden="true"
        className="animate-sparkle absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#FEF08A] text-base shadow-[0_0_20px_rgba(250,204,21,0.75)]"
      >
        ✨
      </span>
      <span
        aria-hidden="true"
        className="animate-float-orbit absolute bottom-6 left-2 z-20 flex h-9 w-9 items-center justify-center rounded-2xl border-2 border-white bg-gradient-to-br from-[#38BDF8] to-[#6366F1] font-display text-xs font-bold text-white shadow-md"
      >
        ABC
      </span>
    </div>
  );
}
