import { footer } from "@/constants/lpContent";

export default function Footer() {
  return (
    <footer className="bg-gray-950 pb-24 pt-14 md:pb-14" aria-label="Site footer">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top row */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand block */}
          <div className="lg:col-span-1">
            <p className="text-lg font-bold text-white">
              <span className="text-brand">Japan</span> Go-To-Market Strategy
            </p>
            <p className="mt-1 text-sm font-medium text-brand-300">
              {footer.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              {footer.description}
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              {footer.navigationLabel}
            </p>
            <ul className="mt-4 space-y-2">
              {footer.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA block */}
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <p className="text-sm font-semibold text-gray-300">
              {footer.contactLabel}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              {footer.contactNote}
            </p>
            <a
              href={footer.contactCtaHref}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold text-white transition-all hover:bg-brand-600 active:scale-95"
            >
              {footer.contactCta} →
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-gray-800 pt-6">
          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-gray-600">{footer.copyright}</p>
            <p className="text-xs text-gray-700">{footer.legalNote}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
