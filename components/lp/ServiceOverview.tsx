import { serviceOverview } from "@/constants/lpContent";

export default function ServiceOverview() {
  return (
    <section
      id="services"
      className="bg-white py-20 sm:py-24"
      aria-label="Japan market entry services"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">{serviceOverview.sectionLabel}</span>
          <h2 className="section-heading mt-4">{serviceOverview.headline}</h2>
          <p className="section-subheading mt-4">
            {serviceOverview.subheadline}
          </p>
        </div>

        {/* Service cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {serviceOverview.services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
            >
              {/* Icon */}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-900">{service.title}</h3>

              {/* Description */}
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {service.description}
              </p>

              {/* Bullet list */}
              <ul className="mt-4 space-y-2 border-t border-gray-100 pt-4">
                {service.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="mt-0.5 shrink-0 text-brand" aria-hidden="true">
                      ✓
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>

              {/* CTA link */}
              <div className="mt-auto pt-5">
                <a
                  href={service.href}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand transition-gap duration-150 hover:gap-2"
                >
                  {serviceOverview.serviceLinkLabel}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <a href="#cta" className="btn-primary">
            {serviceOverview.bottomCta}
            <span aria-hidden="true">→</span>
          </a>
          <p className="mt-3 text-xs text-gray-400">
            {serviceOverview.bottomNote}
          </p>
        </div>
      </div>
    </section>
  );
}
