import React, { useState } from "react";
import {
  FaPlus,
  FaWhatsapp,
  FaEnvelope,
  FaClock,
  FaHeadset,
} from "react-icons/fa6";
import Heading from "../../components/Heading/Heading";
import { faqs } from "../../data/faqsData";
import GrowBrand from "../../components/GrowBrand/GrowBrand";
import OurClient from "../../components/OurClient/OurClient";

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative isolate overflow-hidden">
      {/* Light animation (disabled for reduced-motion users) */}
      <style>{`
        @keyframes faq-drift { from { transform: translate(0, 0) scale(1); } to { transform: translate(30px, -20px) scale(1.1); } }
        .faq-drift { animation: faq-drift 10s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) { .faq-drift { animation: none; } }
      `}</style>

      {/* Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(6,78,59,0.08)_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="faq-drift absolute -left-24 top-10 h-96 w-96 rounded-full bg-lime-300/25 blur-3xl" />
        <div
          className="faq-drift absolute -right-24 top-1/2 h-96 w-96 rounded-full bg-green-300/20 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
      </div>

      <div className="container-section">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <Heading
            title={"FAQ"}
            paragraph={"Frequently asked questions"}
            description={
              "Everything you need to know about working with our agency. If you have more questions, feel free to reach out."
            }
          />

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-10">
            {/* FAQ Items */}
            <div className="space-y-4 lg:col-start-2 lg:row-start-1">
              {faqs?.map((faq, index) => {
                const isOpen = activeIndex === faq.id;

                return (
                  <div
                    key={faq.id}
                    className={`group relative overflow-hidden rounded-2xl border bg-white transition-all duration-300 motion-reduce:transition-none ${
                      isOpen
                        ? "border-lime-400/70 shadow-[0_22px_44px_-26px_rgba(6,78,59,0.5)]"
                        : "border-emerald-900/10 shadow-sm hover:border-lime-400/50 hover:shadow-md"
                    }`}
                  >
                    {/* Accent bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-1.5 origin-top bg-gradient-to-b from-green-500 to-lime-400 transition-transform duration-300 motion-reduce:transition-none ${
                        isOpen ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    <h3>
                      <button
                        type="button"
                        id={`faq-btn-${faq.id}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        onClick={() => toggleFaq(faq.id)}
                        className="flex w-full cursor-pointer items-center gap-4 p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lime-500 sm:p-6"
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors duration-300 sm:h-11 sm:w-11 ${
                            isOpen
                              ? "bg-emerald-950 text-lime-300"
                              : "bg-lime-100 text-emerald-800"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="flex-1 text-base font-semibold leading-snug text-emerald-950 sm:text-lg">
                          {faq.question}
                        </span>

                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 motion-reduce:transition-none ${
                            isOpen
                              ? "rotate-45 bg-lime-400 text-emerald-950"
                              : "bg-slate-100 text-slate-600 group-hover:bg-lime-100 group-hover:text-emerald-800"
                          }`}
                        >
                          <FaPlus className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    </h3>

                    {/* Answer: grid-rows animation, so long answers are never clipped */}
                    <div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 pl-[4.75rem] pr-5 text-base leading-7 text-slate-600 sm:pl-[5.5rem] sm:pr-8">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Contact card */}
            <aside className="relative overflow-hidden rounded-3xl bg-emerald-950 p-6 text-white ring-1 ring-lime-400/20 sm:p-8 lg:sticky lg:top-28 lg:col-start-1 lg:row-start-1">
              <div
                aria-hidden="true"
                className="faq-drift absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime-400/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-green-500 via-lime-400 to-green-500"
              />

              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-green-400 to-lime-400 text-2xl text-emerald-950 shadow-lg shadow-lime-400/25">
                <FaHeadset aria-hidden="true" />
              </span>

              <h3 className="relative mt-6 text-2xl font-bold tracking-tight text-white">
                Still have{" "}
                <span className="bg-gradient-to-r from-lime-300 to-lime-400 bg-clip-text text-transparent">
                  questions?
                </span>
              </h3>
              <p className="relative mt-3 text-sm leading-7 text-white/75 sm:text-base">
                Can&rsquo;t find the answer you are looking for? Send us a
                message and our team will get back to you.
              </p>

              <div className="relative mt-6 flex flex-col gap-3">
                <a
                  href="https://wa.me/8801317878615"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-lime-400 px-5 py-3 text-sm font-bold text-emerald-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime-300 hover:shadow-lg hover:shadow-lime-400/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
                >
                  <FaWhatsapp className="text-xl" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a
                  href="mailto:icoxtechnologies@gmail.com"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-lime-400 hover:text-lime-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
                >
                  <FaEnvelope className="text-lg" aria-hidden="true" />
                  Send an Email
                </a>
              </div>

              <div className="relative mt-6 flex items-start gap-3 border-t border-white/15 pt-5 text-sm text-white/75">
                <FaClock
                  className="mt-0.5 shrink-0 text-lime-300"
                  aria-hidden="true"
                />
                <p className="leading-6">
                  <span className="font-semibold text-white">SAT - THU:</span>{" "}
                  06:00 AM - 10:00 PM
                  <br />
                  <span className="font-semibold text-white">Friday:</span>{" "}
                  Closed
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <GrowBrand />
      <OurClient />
    </section>
  );
};

export default FaqSection;
