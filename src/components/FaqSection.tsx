"use client";

import { useState } from "react";
import { offerConfig } from "@/config/offer";
import { RevealOnScroll } from "./RevealOnScroll";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(offerConfig.faq[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF8] to-[#F5FAFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center">
          <span className="inline-block rounded-full bg-[#EDE9FE] px-4 py-1 text-xs sm:text-sm font-extrabold text-[#6D28D9]">
            Tire suas dúvidas
          </span>
          <h2
            id="faq-heading"
            className="mt-4 font-display text-3xl sm:text-4xl font-bold text-[#1E1B4B]"
          >
            Perguntas Frequentes
          </h2>
          <p className="mt-3 text-base sm:text-lg font-semibold text-[#312E81]/80">
            Informações essenciais sobre o acesso e uso do material.
          </p>
        </RevealOnScroll>

        <div className="mt-10 space-y-4">
          {offerConfig.faq.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-3xl border-2 transition-colors ${
                  isOpen
                    ? "border-indigo-300 bg-white shadow-[0_14px_30px_-14px_rgba(79,70,229,0.2)]"
                    : "border-indigo-100 bg-white/85 hover:border-indigo-200"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg sm:text-xl font-bold text-[#1E1B4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] rounded-3xl cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg font-bold transition-transform duration-200 ${
                        isOpen
                          ? "bg-[#4F46E5] text-white rotate-45"
                          : "bg-[#EEF2FF] text-[#4F46E5]"
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-6 pb-6 text-sm sm:text-base font-semibold leading-relaxed text-[#312E81]/85"
                >
                  <p>{item.answer}</p>
                  {item.placeholderNotice && (
                    <p className="mt-2.5 inline-block rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900">
                      [A definir no projeto: {item.placeholderNotice}]
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

