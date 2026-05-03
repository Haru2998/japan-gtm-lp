import { ctaSection } from "@/constants/lpContent";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-gray-900 py-20 sm:py-28"
      aria-label="Contact and consultation booking"
    >
      {/* Background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand opacity-10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-brand opacity-10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        {/* Headline */}
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
          {ctaSection.headline}
        </h2>

        {/* Subheadline */}
        <p className="mt-5 text-base leading-relaxed text-gray-300 sm:text-lg">
          {ctaSection.subheadline}
        </p>

        {/* Trust points */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {ctaSection.trustPoints.map((point, index) => (
            <span
              key={index}
              className="flex items-center gap-1.5 rounded-full border border-gray-700 px-4 py-1.5 text-xs font-medium text-gray-300"
            >
              <span className="text-brand" aria-hidden="true">✓</span>
              {point}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={ctaSection.primaryCtaHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-base font-bold text-white shadow-lg transition-all duration-200 hover:bg-brand-600 hover:shadow-xl active:scale-95 sm:w-auto"
          >
            {ctaSection.primaryCta}
            <span aria-hidden="true">→</span>
          </a>
          <a
            href={ctaSection.secondaryCtaHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-gray-600 px-8 py-[14px] text-base font-semibold text-white transition-all duration-200 hover:border-brand hover:text-brand active:scale-95 sm:w-auto"
          >
            {ctaSection.secondaryCta}
          </a>
        </div>

        {/* Contact form placeholder */}
        <div
          id="contact"
          className="mt-14 rounded-2xl border border-gray-700 bg-gray-800 p-6 text-left sm:p-8"
        >
          <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest">
            {ctaSection.formTitle}
          </p>
          <p className="mt-2 text-center text-sm text-gray-500">
            ⚠️ {ctaSection.formNote}
          </p>
          <div className="mt-6 space-y-3">
            {ctaSection.formFields.map((placeholder) => (
              <div
                key={placeholder}
                className="h-11 rounded-xl border border-dashed border-gray-600 bg-gray-700/30 px-4 py-2.5 text-sm text-gray-500"
              >
                {placeholder}（placeholder）
              </div>
            ))}
            <div className="h-11 rounded-full border border-dashed border-brand/40 bg-brand/10 py-2.5 text-center text-sm font-semibold text-brand/60">
              {ctaSection.formSubmit}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
