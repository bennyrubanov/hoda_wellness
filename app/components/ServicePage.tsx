import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { SITE_NAME, SITE_URL, AREAS_SERVED, jsonLd } from "../site";

export type ServiceContent = {
  path: string;
  eyebrow: string;
  heading: string;
  serviceName: string;
  image: string;
  imageAlt: string;
  intro: string[];
  whoFor: string[];
  included: { title: string; text: string }[];
  team: string[];
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
};

const accent = "#5B7461";

function Check() {
  return (
    <span
      className="mt-[3px] flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center"
      style={{ backgroundColor: accent }}
    >
      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

export default function ServicePage({ content }: { content: ServiceContent }) {
  const c = content;
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.serviceName,
    serviceType: c.serviceName,
    url: `${SITE_URL}${c.path}`,
    description: c.intro[0],
    provider: { "@id": `${SITE_URL}/#business`, name: SITE_NAME },
    areaServed: AREAS_SERVED.map((name) => ({ "@type": "City", name: `${name}, TX` })),
  };

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceJsonLd)} />
      <main className="bg-[#FAF7F2]">
        {/* Hero */}
        <section className="relative h-80 md:h-[26rem] flex items-end pb-16 overflow-hidden">
          <div className="absolute inset-0">
            <Image src={c.image} alt={c.imageAlt} fill sizes="100vw" className="object-cover object-center" priority />
            <div className="absolute inset-0 bg-[#2E2A26]/60" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/70 mb-3">{c.eyebrow}</p>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-light text-white max-w-3xl"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {c.heading}
            </h1>
          </div>
        </section>

        {/* Intro + who it's for */}
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3 space-y-4">
            {c.intro.map((p) => (
              <p key={p} className="text-[#6B5E52] text-base leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-8">
            <h2 className="text-2xl font-light text-[#2E2A26] mb-5" style={{ fontFamily: "var(--font-cormorant)" }}>
              Who it&apos;s for
            </h2>
            <ul className="space-y-3">
              {c.whoFor.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check />
                  <span className="text-[#2E2A26] text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What's included */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#5B7461] mb-4">What&apos;s included</p>
            <h2
              className="text-3xl sm:text-4xl font-light text-[#2E2A26] mb-10"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              How we work with you
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {c.included.map((item) => (
                <div key={item.title} className="bg-[#FAF7F2] rounded-2xl p-6">
                  <h3 className="text-[#2E2A26] text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-[#6B5E52] text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="text-[#6B5E52] text-sm mt-10">
              <span className="font-semibold text-[#2E2A26]">Your care team: </span>
              {c.team.join(" · ")}.{" "}
              <Link href="/#team" className="underline hover:text-[#5B7461]">
                Meet the team
              </Link>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-4xl mx-auto px-6 lg:px-10 py-20">
          <h2
            className="text-3xl sm:text-4xl font-light text-[#2E2A26] mb-8"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Common questions
          </h2>
          <div className="space-y-4">
            {c.faqs.map((f) => (
              <details key={f.q} className="group bg-white rounded-2xl shadow-sm px-6 py-5">
                <summary className="cursor-pointer list-none flex justify-between items-center gap-4 text-[#2E2A26] font-medium">
                  {f.q}
                  <span className="text-[#5B7461] text-xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="text-[#6B5E52] text-sm leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-sm">
            <span className="text-[#6B5E52]">Related:</span>
            {c.related.map((r) => (
              <Link key={r.href} href={r.href} className="text-[#5B7461] underline hover:opacity-80">
                {r.label}
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#2E2A26] py-20">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-light text-white mb-4" style={{ fontFamily: "var(--font-cormorant)" }}>
              Ready to get started?
            </h2>
            <p className="text-white/70 text-base mb-8">
              Book a free 20-minute discovery call. We work with clients in Plano, Frisco and across North Dallas.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center px-8 py-3.5 rounded-full bg-[#5B7461] text-white font-medium tracking-wide hover:bg-[#4a6050] transition-colors duration-200"
            >
              Book a Free Discovery Call
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
