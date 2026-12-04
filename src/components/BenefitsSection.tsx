import { offerConfig } from "@/config/offer";
import { RevealOnScroll } from "./RevealOnScroll";

const benefitStyles = {
  yellow: {
    wrap: "from-[#FEF9C3] via-[#FFFBEB] to-white border-amber-200",
    iconBg: "bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] text-[#1E1B4B]",
    emoji: "🌟",
  },
  blue: {
    wrap: "from-[#DBEAFE] via-[#EFF6FF] to-white border-sky-200",
    iconBg: "bg-gradient-to-br from-[#38BDF8] to-[#2563EB] text-white",
    emoji: "💬",
  },
  purple: {
    wrap: "from-[#EDE9FE] via-[#F5F3FF] to-white border-purple-200",
    iconBg: "bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] text-white",
    emoji: "🚀",
  },
  orange: {
    wrap: "from-[#FFEDD5] via-[#FFF7ED] to-white border-orange-200",
    iconBg: "bg-gradient-to-br from-[#FB923C] to-[#F97316] text-white",
    emoji: "🎲",
  },
} as const;

export function BenefitsSection() {
  return (
    <section
      id="beneficios"
      aria-labelledby="benefits-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#FFEDD5] px-4 py-1 text-xs sm:text-sm font-extrabold text-[#C2410C]">
            Por que as crianças adoram
          </span>
          <h2
            id="benefits-heading"
            className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B4B]"
          >
            {offerConfig.benefitsSection.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg font-semibold text-[#312E81]/85">
            {offerConfig.benefitsSection.subtitle}
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offerConfig.benefitsSection.cards.map((card, index) => {
            const style = benefitStyles[card.accent];
            return (
              <RevealOnScroll key={card.title} delayMs={index * 70}>
                <article
                  className={`flex h-full flex-col rounded-3xl border-2 bg-gradient-to-b p-6 shadow-[0_16px_34px_-18px_rgba(30,27,75,0.2)] transition-transform duration-200 hover:-translate-y-1 ${style.wrap}`}
                >
                  <div
                    aria-hidden="true"
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl shadow-md ${style.iconBg}`}
                  >
                    {style.emoji}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#1E1B4B]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base font-semibold leading-relaxed text-[#312E81]/85">
                    {card.description}
                  </p>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}

