"use client";

import { useState } from "react";
import { faq } from "@/constants/lpContent";


export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="bg-white py-20 sm:py-24"
      aria-label="Frequently asked questions about Japan market entry"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">{faq.sectionLabel}</span>
          <h2 className="section-heading mt-4">{faq.headline}</h2>
          <p className="section-subheading mt-4">{faq.subheadline}</p>
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-brand-200 bg-brand-50 shadow-sm"
                    : "border-gray-100 bg-white hover:border-gray-200"
                }`}
              >
                <button
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span
                    className={`text-sm font-semibold leading-snug sm:text-base ${
                      isOpen ? "text-brand" : "text-gray-900"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`ml-4 shrink-0 text-xl font-light transition-transform duration-200 ${
                      isOpen ? "rotate-45 text-brand" : "text-gray-400"
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  className={`grid transition-all duration-200 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-gray-700 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-12 rounded-2xl bg-gray-50 p-8 text-center">
          <p className="text-base font-semibold text-gray-800">
            {faq.bottomHeadline}
          </p>
          <p className="mt-1 text-sm text-gray-500">
            {faq.bottomText}
          </p>
          <a href="#cta" className="btn-primary mt-5 inline-flex">
            {faq.bottomCta}
          </a>
        </div>
      </div>
    </section>
  );
}
