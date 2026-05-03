"use client";

import { useState } from "react";
import Link from "next/link";
import { hero, nav } from "@/constants/lpContent";


export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* ── Sticky Navbar ── */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Brand */}
          <Link href="/" className="text-base font-bold text-gray-900 sm:text-lg">
            <span className="text-brand">{nav.brand.split(" ")[0]}</span>{" "}
            {nav.brand.split(" ").slice(1).join(" ")}
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 md:flex">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 transition-colors hover:text-brand"
              >
                {link.label}
              </a>
            ))}
            <a href={nav.primaryCtaHref} className="btn-primary text-xs px-5 py-2.5">
              {nav.primaryCta}
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="flex items-center gap-2 rounded-lg p-2 text-gray-600 hover:bg-gray-50 md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="text-2xl leading-none">{mobileMenuOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-100 bg-white px-4 pb-4 md:hidden">
            <nav className="flex flex-col gap-1 pt-2">
              {nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-brand"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={nav.primaryCtaHref}
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary mt-2 text-sm"
              >
                {nav.primaryCta}
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* ── Hero Section ── */}
      <section
        id="hero"
        className="relative overflow-hidden bg-white"
        aria-label="Japan market entry consulting hero"
      >
        {/* Background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-brand-50 opacity-60 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-[300px] w-[300px] rounded-full bg-brand-50 opacity-40 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-20 lg:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge */}
            <span className="section-label mb-6 inline-block">
              {hero.badge}
            </span>

            {/* H1 */}
            <h1 className="mt-4 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl lg:text-7xl">
              {hero.headline.split("\n").map((line, i) => (
                <span key={i}>
                  {i === 0 ? line : <span className="text-brand">{line}</span>}
                  {i === 0 && <br />}
                </span>
              ))}
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">
              {hero.subheadline}
            </p>

            {/* Trust line */}
            <p className="mt-4 text-xs font-medium uppercase tracking-widest text-gray-400">
              {hero.trustLine}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a href={hero.primaryCtaHref} className="btn-primary w-full text-base sm:w-auto">
                {hero.primaryCta}
                <span aria-hidden="true">→</span>
              </a>
              <a href={hero.secondaryCtaHref} className="btn-secondary w-full text-base sm:w-auto">
                {hero.secondaryCta}
              </a>
            </div>

            {/* Sub note */}
            <p className="mt-4 text-xs text-gray-400">{hero.subNote}</p>
          </div>

          {/* Stats / trust indicators */}
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-4 sm:gap-8">
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-100 bg-white px-4 py-5 text-center shadow-sm"
              >
                <div className="text-3xl font-extrabold text-brand sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mobile Sticky CTA ── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-100 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm md:hidden">
        <a href={hero.primaryCtaHref} className="btn-primary w-full text-sm">
          {hero.primaryCta}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </>
  );
}
