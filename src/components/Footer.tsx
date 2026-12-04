import { offerConfig } from "@/config/offer";

export function Footer() {
  const { contactEmail, whatsappLabel, whatsappUrl, privacyPolicyUrl, termsUrl } =
    offerConfig.footer;

  const hasContact = Boolean(contactEmail || (whatsappLabel && whatsappUrl));
  const hasPolicies = Boolean(privacyPolicyUrl || termsUrl);

  return (
    <footer className="border-t border-indigo-100 bg-[#1E1B4B] py-12 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-2xl font-bold text-white">
              {offerConfig.brand.name}
            </p>
            <p className="mt-1 font-display text-base font-semibold text-[#FDE047]">
              {offerConfig.brand.slogan}
            </p>
          </div>

          {(hasContact || hasPolicies) && (
            <div className="flex flex-wrap items-center justify-center gap-5 text-sm font-semibold text-indigo-100">
              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  className="hover:text-[#FDE047] transition-colors"
                >
                  {contactEmail}
                </a>
              )}
              {whatsappLabel && whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FDE047] transition-colors"
                >
                  {whatsappLabel}
                </a>
              )}
              {privacyPolicyUrl && (
                <a
                  href={privacyPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FDE047] transition-colors"
                >
                  Política de Privacidade
                </a>
              )}
              {termsUrl && (
                <a
                  href={termsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FDE047] transition-colors"
                >
                  Termos de Uso
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

