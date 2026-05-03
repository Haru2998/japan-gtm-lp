import { problem } from "@/constants/lpContent";

export default function Problem() {
  return (
    <section
      id="problem"
      className="bg-gray-50 py-20 sm:py-24"
      aria-label="Japan market entry challenges"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">{problem.sectionLabel}</span>
          <h2 className="section-heading mt-4">{problem.headline}</h2>
          <p className="section-subheading mt-4">{problem.subheadline}</p>
        </div>

        {/* Pain points grid */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problem.items.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-100 hover:shadow-md"
            >
              {/* Subtle left accent */}
              <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-brand opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

              <div className="mb-3 text-3xl">{item.icon}</div>
              <h3 className="text-sm font-semibold leading-snug text-gray-900 sm:text-base">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Closing message */}
        <div className="mx-auto mt-14 max-w-2xl rounded-2xl bg-brand px-8 py-8 text-center shadow-lg">
          <h3 className="text-xl font-bold text-white sm:text-2xl">
            {problem.closingHeadline}
          </h3>
          <p className="mt-2 text-sm text-brand-100 sm:text-base">
            {problem.closingText}
          </p>
          <a
            href="#cta"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand shadow transition-all hover:bg-brand-50 active:scale-95"
          >
            {problem.closingCta}
          </a>
        </div>
      </div>
    </section>
  );
}
