import { flow } from "@/constants/lpContent";

export default function Flow() {
  return (
    <section
      id="flow"
      className="bg-gray-50 py-20 sm:py-24"
      aria-label="Japan market entry process flow"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">{flow.sectionLabel}</span>
          <h2 className="section-heading mt-4">{flow.headline}</h2>
          <p className="section-subheading mt-4">{flow.subheadline}</p>
        </div>

        {/* Steps */}
        <div className="relative mt-14">
          {/* Connector line — desktop only */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-10 hidden h-0.5 w-[calc(100%-8rem)] -translate-x-1/2 bg-gradient-to-r from-brand-100 via-brand to-brand-100 opacity-30 lg:block"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {flow.steps.map((step, index) => (
              <div key={index} className="group relative flex flex-col">
                {/* Step number circle */}
                <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-brand bg-white text-lg font-extrabold text-brand shadow-sm transition-all duration-200 group-hover:bg-brand group-hover:text-white lg:mx-auto">
                    {step.number}
                  </div>

                  {/* Connector arrow — mobile */}
                  {index < flow.steps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex-1 border-t-2 border-dashed border-brand-200 lg:hidden"
                    />
                  )}
                </div>

                {/* Content */}
                <div className="mt-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition-shadow duration-200 group-hover:shadow-md">
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-brand">
                    {step.subtitle}
                  </div>
                  <h3 className="text-base font-bold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {step.description}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-gray-50 px-3 py-1 text-xs text-gray-500">
                    <span className="text-brand">✓</span> {step.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <a href="#cta" className="btn-primary">
            {flow.bottomCta}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
