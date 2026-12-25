import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TorilabShowcase from "@/components/TorilabShowcase";
import { caseStudies } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio | Duc (Daniel) Ngo",
  description:
    "Case studies in business intelligence, product analytics, AI R&D, and marketing analytics.",
};

/* ─── Timeline ───────────────────────────────────────────────── */

const timeline = [
  {
    period: "March 2025 – Present",
    role: "Senior Data / Business Intelligence Analyst",
    company: "TORILAB",
    location: "Hanoi, Vietnam",
  },
  {
    period: "February 2024 – March 2025",
    role: "AI R&D Team Lead",
    company: "VNDIRECT",
    location: "Hanoi, Vietnam",
  },
  {
    period: "July 2022 – November 2023",
    role: "Marketing Data Analyst",
    company: "In4mation Insights",
    location: "Needham, Massachusetts",
  },
];

/* ─── Page ───────────────────────────────────────────────────── */

export default function PortfolioPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      {/* ── Hero: large photo left, bio + timeline right ──────── */}
      <section className="flex flex-col md:flex-row gap-10 md:gap-16 mb-20 animate-fade-in-up">
        {/* Photo */}
        <div className="md:w-[42%] shrink-0">
          <div className="relative w-full rounded-2xl overflow-hidden shadow-md" style={{ height: "500px" }}>
            <Image
              src="/images/portfolio-section.jpg"
              alt="Duc (Daniel) Ngo"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        </div>

        {/* Bio + compact timeline */}
        <div className="flex-1 flex flex-col justify-center">
          <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-3">
            Currently at TORILAB · Hanoi, Vietnam
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-text mb-5">
            Hi, I&apos;m Duc (Daniel) Ngo.
          </h1>
          <p className="text-base text-muted leading-relaxed mb-8">
            I build analytics systems, BI dashboards, and AI-powered data workflows that
            help teams measure performance, understand users, and make better decisions.
          </p>

          <div>
            <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-4">
              Where I&apos;ve Worked
            </p>
            <div className="divide-y divide-border">
              {timeline.map((item) => (
                <div key={item.company} className="flex items-baseline gap-4 py-3.5">
                  <span className="text-xs text-muted w-40 shrink-0">{item.period}</span>
                  <span className="text-sm text-text">
                    <span className="font-semibold">{item.role}</span>{" "}
                    <span className="text-accent">@ {item.company}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TORILAB showcase ──────────────────────────────────── */}
      <section className="mb-6">
        <TorilabShowcase />
      </section>

      {/* ── Case Studies ─────────────────────────────────────── */}
      <section className="mb-24">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-text mb-10">
          Selected Case Studies
        </h2>
        <div className="space-y-14">
          {caseStudies.map((cs, i) => (
            <article
              key={cs.id}
              id={cs.id}
              className="border border-border rounded-2xl bg-bg-card overflow-hidden card-hover"
            >
              {cs.image && (
                <div className="relative w-full aspect-[3/1] overflow-hidden border-b border-border bg-bg">
                  <Image
                    src={cs.image}
                    alt={cs.imageAlt ?? cs.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 1024px, 100vw"
                  />
                </div>
              )}

              <div className="p-8 border-b border-border">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-accent bg-bg px-2.5 py-1 rounded-full">
                    {cs.company}
                  </span>
                  <span className="text-xs text-muted">{cs.period}</span>
                  <span className="text-xs text-muted">Case study {i + 1}</span>
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-text mb-2">
                  {cs.title}
                </h3>
                <p className="text-muted text-base leading-relaxed">{cs.subtitle}</p>
                <Link
                  href={`/present/${cs.id}`}
                  className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
                  aria-label={`View slides: ${cs.title}`}
                >
                  View slides →
                </Link>
              </div>

              <div className="p-8 grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  {[
                    { label: "Context", text: cs.context },
                    { label: "My Role", text: cs.role },
                    { label: "Approach", text: cs.approach },
                    { label: "Impact", text: cs.impact },
                  ].map(({ label, text }) => (
                    <div key={label}>
                      <h4 className="text-xs font-semibold text-muted uppercase tracking-wide mb-2">
                        {label}
                      </h4>
                      <p className="text-sm text-text leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-semibold text-muted uppercase tracking-wide mb-3">
                      Key Metrics
                    </h4>
                    <ul className="space-y-2">
                      {cs.metrics.map((m) => (
                        <li
                          key={m}
                          className="text-sm font-medium text-accent bg-bg px-3 py-2 rounded-lg"
                        >
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-muted uppercase tracking-wide mb-3">
                      Tools
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cs.tools.map((t) => (
                        <span
                          key={t}
                          className="text-xs bg-bg border border-border text-muted px-2 py-1 rounded"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Section separator ────────────────────────────────── */}
      <div className="border-t-2 border-border my-4" />

      {/* ── CTA: see all projects ────────────────────────────── */}
      <section className="py-16">
        <Link
          href="/projects"
          className="group mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 rounded-2xl bg-gradient-to-r from-accent to-[#063A99] p-8 shadow-md transition-transform hover:-translate-y-0.5 hover:shadow-xl"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/70 mb-2">
              Want to see more?
            </p>
            <p className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl font-bold text-white">
              Still curious? Check out all of my projects!
            </p>
            <p className="text-sm text-white/80 mt-1.5">
              Machine learning, finance, sports analytics, geospatial work, and more.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 self-start sm:self-auto shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#063A99] transition-transform group-hover:translate-x-1">
            Check out all my projects
            <span aria-hidden>→</span>
          </span>
        </Link>
      </section>
    </div>
  );
}
