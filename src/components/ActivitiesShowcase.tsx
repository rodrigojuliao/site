import { offerConfig } from "@/config/offer";
import { ActivityPreviewGraphic } from "./ActivityPreviewGraphic";
import { RevealOnScroll } from "./RevealOnScroll";

const cardAccents = {
  blue: "border-sky-200/90 hover:border-sky-300",
  orange: "border-orange-200/90 hover:border-orange-300",
  purple: "border-purple-200/90 hover:border-purple-300",
  yellow: "border-amber-200/90 hover:border-amber-300",
} as const;

const badgeAccents = {
  blue: "bg-sky-100 text-sky-800",
  orange: "bg-orange-100 text-orange-800",
  purple: "bg-purple-100 text-purple-800",
  yellow: "bg-amber-100 text-amber-900",
} as const;

export function ActivitiesShowcase() {
  return (
    <section
      id="atividades"
      aria-labelledby="activities-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5FAFF] via-[#FFFDF7] to-[#FAF5FF] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute top-20 left-10 h-80 w-80 rounded-full bg-[#BAE6FD]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute bottom-12 right-10 h-80 w-80 rounded-full bg-[#FDE68A]/45 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#DBEAFE] px-4 py-1 text-xs sm:text-sm font-extrabold text-[#1D4ED8]">
            Conteúdo do Material
          </span>
          <h2
            id="activities-heading"
            className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B4B]"
          >
            10 atividades criativas para explorar e aprender
          </h2>
          <p className="mt-4 text-base sm:text-lg font-semibold text-[#312E81]/85">
            Cada proposta foi desenhada com ilustrações lúdicas para despertar o
            interesse da criança em cada página do Clube dos Pequenos
            Descobridores.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {offerConfig.activities.map((activity, index) => (
            <RevealOnScroll key={activity.id} delayMs={(index % 5) * 60}>
              <article
                className={`group flex h-full flex-col rounded-3xl border-2 bg-white/95 p-4 shadow-[0_14px_32px_-16px_rgba(49,46,129,0.22)] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_20px_38px_-14px_rgba(79,70,229,0.28)] ${cardAccents[activity.accent]}`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E1B4B] font-display text-xs font-bold text-white">
                    {activity.id}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${badgeAccents[activity.accent]}`}
                  >
                    {activity.tag}
                  </span>
                </div>

                {/* Illustrated visual demonstration */}
                <div className="h-28 w-full">
                  <ActivityPreviewGraphic id={activity.id} />
                </div>

                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#1E1B4B]">
                  {activity.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm font-semibold leading-relaxed text-[#312E81]/80">
                  {activity.subtitle}
                </p>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

