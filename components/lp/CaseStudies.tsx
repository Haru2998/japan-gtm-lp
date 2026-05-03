import { caseStudies } from "@/constants/lpContent";

export default function CaseStudies() {
  return (
    <section
      id="cases"
      className="bg-white py-20 sm:py-24"
      aria-label="Japan market entry case studies"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">{caseStudies.sectionLabel}</span>
          <h2 className="section-heading mt-4">{caseStudies.headline}</h2>
          <p className="section-subheading mt-4">{caseStudies.subheadline}</p>
        </div>

        {/* Placeholder notice */}
        <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center">
          <p className="text-xs text-amber-700">
            <strong>{caseStudies.disclaimerLabel}</strong> {caseStudies.disclaimer}
          </p>
        </div>

        {/* Case study cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.items.map((item, index) => (
            <article
              key={index}
              className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Card top color bar */}
              <div className="h-2 bg-gradient-to-r from-brand to-brand-300" />

              <div className="flex flex-1 flex-col p-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${item.tagColor}`}
                  >
                    {item.tag}
                  </span>
                  <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                    {item.region}
                  </span>
                  {item.isPlaceholder && (
                    <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-400">
                      Placeholder
                    </span>
                  )}
                </div>

                {/* Headline */}
                <h3 className="mt-4 text-base font-bold leading-snug text-gray-900">
                  {item.headline}
                </h3>

                {/* Summary */}
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                  {item.summary}
                </p>

                {/* Results */}
                <div className="mt-5 space-y-2 border-t border-gray-100 pt-4">
                  {item.results.map((result, rIdx) => (
                    <div
                      key={rIdx}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-gray-500">{result.label}</span>
                      <span className="font-semibold text-brand">
                        {result.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <p className="text-base font-semibold text-gray-700">
            {caseStudies.cta}
          </p>
          <a href={caseStudies.ctaHref} className="btn-primary mt-4 inline-flex">
            {caseStudies.ctaButton}
          </a>
        </div>
      </div>
    </section>
  );
}
