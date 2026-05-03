import { features } from "@/constants/lpContent";

export default function Features() {
  return (
    <section
      id="features"
      className="bg-gray-50 py-20 sm:py-24"
      aria-label="Why choose us for Japan market entry"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">{features.sectionLabel}</span>
          <h2 className="section-heading mt-4">{features.headline}</h2>
          <p className="section-subheading mt-4">{features.subheadline}</p>
        </div>

        {/* Features grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* Top accent line */}
              <div className="absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r from-brand to-brand-300 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-xl">
                {item.icon}
              </div>

              <h3 className="text-base font-bold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center">
          <a href="#cta" className="btn-primary">
            {features.primaryCta}
          </a>
          <a href="#flow" className="btn-secondary">
            {features.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
