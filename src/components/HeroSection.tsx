import { offerConfig } from "@/config/offer";
import { CheckoutButton } from "./CheckoutButton";
import { FloatingElements } from "./FloatingElements";
import { ExplorerGirlIllustration } from "./IllustratedCharacters";
import { WorkbookMockup3D } from "./WorkbookMockup3D";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#EFF6FF] via-[#FFFDF5] to-[#FFF7ED] pt-6 pb-16 sm:pt-10 sm:pb-24"
    >
      {/* Animated pastel gradient blobs */}
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#BAE6FD]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute top-16 -right-24 h-96 w-96 rounded-full bg-[#DDD6FE]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#FEF08A]/55 blur-3xl"
      />

      <FloatingElements />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Brand Header */}
        <header className="mb-10 sm:mb-14 flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/80 bg-white/80 px-4 py-2.5 shadow-[0_10px_30px_-10px_rgba(99,102,241,0.16)] backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38BDF8] via-[#6366F1] to-[#F97316] font-display text-lg font-bold text-white shadow-sm"
            >
              ★
            </span>
            <div>
              <p className="font-display text-sm sm:text-base font-bold leading-tight text-[#1E1B4B]">
                {offerConfig.brand.name}
              </p>
              <p className="text-xs font-bold text-[#F97316]">
                {offerConfig.brand.slogan}
              </p>
            </div>
          </div>

          <nav
            aria-label="Navegação da página"
            className="hidden md:flex items-center gap-6 text-sm font-bold text-[#312E81]"
          >
            <a
              href="#apresentacao"
              className="hover:text-[#2563EB] transition-colors"
            >
              O Clube
            </a>
            <a
              href="#atividades"
              className="hover:text-[#2563EB] transition-colors"
            >
              Atividades
            </a>
            <a
              href="#beneficios"
              className="hover:text-[#2563EB] transition-colors"
            >
              Benefícios
            </a>
            <a href="#faq" className="hover:text-[#2563EB] transition-colors">
              Dúvidas
            </a>
          </nav>

          <div className="hidden sm:block">
            <CheckoutButton
              label="Participar"
              variant="header"
              scrollToOfferIfUnset
            />
          </div>
        </header>

        {/* Hero 2-column grid */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-4 py-1.5 text-xs sm:text-sm font-extrabold text-[#2563EB] shadow-xs">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#F97316]"
              />
              {offerConfig.hero.badge}
            </span>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-tight text-[#1E1B4B]"
            >
              {offerConfig.hero.title}
            </h1>

            <p className="mt-5 mx-auto lg:mx-0 max-w-xl text-base sm:text-lg font-semibold leading-relaxed text-[#3730A3]/90">
              {offerConfig.hero.subtitle}
            </p>

            {/* 4 Key Highlights */}
            <ul className="mt-7 grid gap-3 sm:grid-cols-2 text-left">
              {offerConfig.hero.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl border border-white bg-white/85 px-3.5 py-3 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.14)] backdrop-blur-xs"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#34D399] to-[#059669] text-[11px] font-bold text-white"
                  >
                    ✓
                  </span>
                  <span className="text-sm font-bold text-[#1E1B4B] leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-center lg:items-start gap-3">
              <CheckoutButton
                label={offerConfig.hero.ctaLabel}
                variant="hero"
                scrollToOfferIfUnset
              />
              <p className="text-xs sm:text-sm font-bold text-[#4338CA]/80">
                Valor especial:{" "}
                <span className="text-[#EA580C] font-extrabold">
                  {offerConfig.pricing.fullFormatted}
                </span>{" "}
                • {offerConfig.pricing.note}
              </p>
            </div>
          </div>

          {/* 3D Workbook + Animated Explorer Character */}
          <div className="relative lg:col-span-6 flex items-center justify-center">
            <WorkbookMockup3D size="hero" />

            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-5 -right-2 lg:right-0 w-28 sm:w-32 pointer-events-none"
            >
              <ExplorerGirlIllustration className="w-full h-auto drop-shadow-md" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

