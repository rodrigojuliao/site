import { offerConfig } from "@/config/offer";
import { CheckoutButton } from "./CheckoutButton";
import { RevealOnScroll } from "./RevealOnScroll";
import { WorkbookMockup3D } from "./WorkbookMockup3D";

export function OfferSection() {
  return (
    <section
      id="oferta"
      aria-labelledby="offer-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#2563EB] via-[#5B21B6] to-[#7C3AED] py-16 sm:py-24 text-white"
    >
      {/* Colorful illumination halos */}
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#38BDF8]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-[#FBBF24]/35 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute top-1/2 -left-20 h-72 w-72 rounded-full bg-[#FB923C]/30 blur-3xl"
      />

      {/* Floating decorative stars in Offer */}
      <div
        aria-hidden="true"
        className="animate-sparkle pointer-events-none absolute right-[8%] top-12 hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-[#FDE047]/20 text-xl"
      >
        ★
      </div>
      <div
        aria-hidden="true"
        className="animate-float-orbit pointer-events-none absolute left-[6%] bottom-12 hidden sm:flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 font-display text-sm font-bold text-[#BAE6FD]"
      >
        PDF
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="grid items-center gap-10 rounded-[2.5rem] border-2 border-white/25 bg-white/10 p-6 sm:p-10 lg:p-12 shadow-[0_30px_70px_-18px_rgba(15,23,42,0.55)] backdrop-blur-md lg:grid-cols-12">
            {/* Large 3D Product Mockup with uploaded cover */}
            <div className="lg:col-span-6 flex justify-center">
              <WorkbookMockup3D size="offer" />
            </div>

            {/* Offer Details */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/60 bg-amber-300/20 px-4 py-1.5 text-xs sm:text-sm font-extrabold text-[#FEF08A]">
                <span aria-hidden="true" className="animate-sparkle">
                  ✨
                </span>
                {offerConfig.offerSection.eyebrow}
              </span>

              <h2
                id="offer-heading"
                className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight text-white"
              >
                {offerConfig.offerSection.title}
              </h2>

              <ul className="mt-6 space-y-3 text-left">
                {offerConfig.offerSection.includedItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 transition-transform duration-200 hover:translate-x-1"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDE047] text-xs font-extrabold text-[#1E1B4B]"
                    >
                      ✓
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white/95">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Highlighted Price Box */}
              <div className="mt-7 rounded-3xl border-2 border-amber-300/60 bg-[#1E1B4B]/45 p-6 shadow-inner">
                <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#BAE6FD]">
                  {offerConfig.brand.name}
                </p>
                <div className="mt-2 flex items-baseline justify-center lg:justify-start gap-2">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[#FEF08A]">
                    {offerConfig.pricing.currency}
                  </span>
                  <span className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(251,191,36,0.45)]">
                    {offerConfig.pricing.amount}
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-sm font-semibold text-white/85">
                  {offerConfig.pricing.note}
                </p>

                <div className="mt-6">
                  <CheckoutButton
                    label={offerConfig.checkout.offerCtaLabel}
                    variant="offer"
                  />
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
