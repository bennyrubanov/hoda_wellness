"use client";

import { useScrollReveal } from "../useScrollReveal";
import { TELEGRAM_URL, TelegramIcon } from "../telegram";

export default function HodaCircle() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="blog" className="py-20 lg:py-28 bg-[#FAF7F2]">
      <div ref={ref} className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
        <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#5B7461] mb-4">
          Our Blog
        </p>
        <h2
          className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#2E2A26] mb-6"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          Join <em>HODA Circle</em>
        </h2>
        <p className="text-[#6B5E52] text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Evidence-informed articles on nutrition, metabolic health, strength, and nervous
          system regulation, shared on our Telegram channel.
        </p>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#5B7461] text-white font-medium tracking-wide hover:bg-[#4a6050] transition-all duration-200 shadow-lg"
        >
          <TelegramIcon />
          Read on Telegram
        </a>
      </div>
    </section>
  );
}
