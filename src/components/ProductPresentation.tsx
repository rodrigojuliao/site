import { offerConfig } from "@/config/offer";
import { ExplorerBoyIllustration } from "./IllustratedCharacters";
import { RevealOnScroll } from "./RevealOnScroll";

const accentClasses = {
  blue: {
    card: "from-[#EFF6FF] to-white border-sky-200/90",
    badge: "bg-sky-500 text-white",
  },
  purple: {
    card: "from-[#F5F3FF] to-white border-purple-200/90",
    badge: "bg-purple-600 text-white",
  },
  yellow: {
    card: "from-[#FEFCE8] to-white border-amber-200/90",
    badge: "bg-amber-400 text-[#1E1B4B]",
  },
  orange: {
    card: "from-[#FFF7ED] to-white border-orange-200/90",
    badge: "bg-orange-500 text-white",
  },
} as const;

const pillarIcons = ["📖", "🎵", "🔤", "🧩", "🔎", "🎨"];

export function ProductPresentation() {
  return (
    <section
      id="apresentacao"
      aria-labelledby="presentation-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#FEF08A]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-[#DBEAFE]/60 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="grid items-center gap-8 rounded-[2rem] border-2 border-indigo-100 bg-gradient-to-br from-[#F5FAFF] via-[#FFFDF7] to-[#FAF5FF] p-6 sm:p-10 shadow-[0_20px_50px_-20px_rgba(79,70,229,0.18)] lg:grid-cols-12">
            <div className="lg:col-span-9 text-center lg:text-left">
              <span className="inline-block rounded-full bg-[#EDE9FE] px-4 py-1 text-xs sm:text-sm font-extrabold text-[#6D28D9]">
                {offerConfig.presentation.eyebrow}
              </span>
              <h2
                id="presentation-heading"
                className="mt-4 font-display text-3xl sm:text-4xl font-bold leading-tight text-[#1E1B4B]"
              >
                {offerConfig.presentation.title}
              </h2>
              <p className="mt-4 max-w-3xl text-base sm:text-lg font-semibold leading-relaxed text-[#312E81]/85">
                {offerConfig.presentation.description}
              </p>
            </div>

            <div className="lg:col-span-3 flex justify-center">
              <ExplorerBoyIllustration className="w-36 sm:w-40 h-auto" />
            </div>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offerConfig.presentation.pillars.map((pillar, index) => {
            const theme = accentClasses[pillar.accent];
            return (
              <RevealOnScroll key={pillar.title} delayMs={(index % 3) * 70}>
                <article
                  className={`flex h-full flex-col rounded-3xl border-2 bg-gradient-to-br p-6 shadow-[0_14px_30px_-16px_rgba(30,27,75,0.18)] transition-transform duration-200 hover:-translate-y-1 ${theme.card}`}
                >
                  <div
                    aria-hidden="true"
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl shadow-sm ${theme.badge}`}
                  >
                    {pillarIcons[index] ?? "★"}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#1E1B4B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base font-semibold leading-relaxed text-[#312E81]/80">
                    {pillar.description}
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

