import Image from "next/image";
import Link from "next/link";
import { metrics, profile } from "@/data/portfolio";

export default function BlueprintHero() {
  return (
    <section className="only-blueprint">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 pb-16 pt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <p className="code text-sm text-muted">{'<analyst id="duc-ngo" />'}</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.12] text-text md:text-6xl">
            I connect <span className="text-highlight">analytics, BI, and AI</span> to
            help teams make better decisions.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/work" className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white">
              View my work
            </Link>
            <Link href="/resume" className="rounded-md border border-border bg-bg-card px-5 py-3 text-sm font-semibold text-text hover:border-accent">
              View resume
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-bg-card shadow-xl">
          <p className="code border-b border-border px-5 py-3 text-xs text-muted">profile.snapshot</p>
          <div className="relative aspect-[16/9]">
            <Image
              src="/images/data-portrait.png"
              alt="Data mode portrait of Duc (Daniel) Ngo"
              fill
              className="object-cover object-[center_35%]"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>
          <dl className="grid gap-4 p-5 sm:grid-cols-2">
            {[
              ["role", profile.role],
              ["company", profile.company],
              ["location", profile.location],
              ["stack", profile.stack.join(", ")],
            ].map(([key, value]) => (
              <div key={key}>
                <dt className="code text-xs text-highlight">{key}</dt>
                <dd className="mt-1 text-sm font-medium text-text">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="code grid gap-px overflow-hidden rounded-xl border border-border bg-border text-sm text-text sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
          {metrics.slice(0, 4).map((metric) => (
            <li key={metric} className="bg-bg-card px-5 py-4">{metric}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
