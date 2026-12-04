"use client";

import { useState } from "react";
import { offerConfig } from "@/config/offer";

interface CheckoutButtonProps {
  label: string;
  variant?: "hero" | "offer" | "header";
  scrollToOfferIfUnset?: boolean;
  className?: string;
}

export function CheckoutButton({
  label,
  variant = "hero",
  scrollToOfferIfUnset = false,
  className = "",
}: CheckoutButtonProps) {
  const [showNotice, setShowNotice] = useState(false);
  const checkoutUrl = offerConfig.checkout.url.trim();
  const hasCheckoutUrl = checkoutUrl.length > 0;

  const sizeStyles =
    variant === "header"
      ? "px-5 py-2.5 text-sm rounded-full"
      : variant === "offer"
        ? "w-full sm:w-auto px-9 py-5 text-lg sm:text-xl rounded-full"
        : "w-full sm:w-auto px-8 py-4 sm:py-5 text-base sm:text-lg rounded-full";

  const colorStyles =
    variant === "offer"
      ? "cta-offer-aura bg-gradient-to-r from-[#FF7A1A] via-[#FF9E1B] to-[#FFB800] text-[#1E1B4B] hover:scale-[1.03]"
      : variant === "header"
        ? "bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#8B5CF6] text-white shadow-[0_10px_22px_-6px_rgba(79,70,229,0.5)] hover:scale-[1.03]"
        : "cta-hero-aura bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#8B5CF6] text-white hover:scale-[1.03]";

  const baseClass = `cta-glow-button inline-flex items-center justify-center gap-3 font-display font-bold tracking-wide transition-all duration-200 hover:-translate-y-1 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F46E5] cursor-pointer ${sizeStyles} ${colorStyles} ${className}`;

  const icon = (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="animate-arrow-nudge shrink-0"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (hasCheckoutUrl) {
    return (
      <a
        href={checkoutUrl}
        target={offerConfig.checkout.openInNewTab ? "_blank" : undefined}
        rel={
          offerConfig.checkout.openInNewTab ? "noopener noreferrer" : undefined
        }
        className={baseClass}
      >
        <span>{label}</span>
        {variant !== "header" && icon}
      </a>
    );
  }

  if (scrollToOfferIfUnset) {
    return (
      <a href="#oferta" className={baseClass}>
        <span>{label}</span>
        {variant !== "header" && icon}
      </a>
    );
  }

  return (
    <div className="inline-flex flex-col items-center sm:items-start gap-2.5 w-full sm:w-auto">
      <button
        type="button"
        onClick={() => setShowNotice((prev) => !prev)}
        aria-expanded={showNotice}
        className={baseClass}
      >
        <span>{label}</span>
        {variant !== "header" && icon}
      </button>
      {showNotice && (
        <p
          role="status"
          className="max-w-md rounded-2xl border border-amber-300/80 bg-white/95 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1E1B4B] shadow-md"
        >
          {offerConfig.checkout.unconfiguredNotice}
        </p>
      )}
    </div>
  );
}
