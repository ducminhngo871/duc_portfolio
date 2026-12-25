import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/portfolio";

export default function MagazineHero() {
  return (
    <section className="only-magazine">
      <div className="mx-auto max-w-5xl px-6 pb-16 pt-14">
        <div className="grid items-start gap-12 md:grid-cols-[minmax(0,1fr)_280px]">
          <div>
            <p className="font-semibold text-highlight">
              {profile.role}
            </p>
            <h1 className="mt-3 text-5xl font-bold leading-[1.05] text-text lg:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-8 text-2xl leading-snug text-text">{profile.headline}</p>
            <p className="mt-5 text-lg leading-relaxed text-muted">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/work" className="rounded bg-accent px-5 py-3 text-sm font-semibold text-white">
                Read the case studies
              </Link>
              <a href={`mailto:${profile.email}`} className="rounded border border-border px-5 py-3 text-sm font-semibold text-text hover:border-accent">
                Get in touch
              </a>
              <Link href="/resume" className="rounded border border-border px-5 py-3 text-sm font-semibold text-text hover:border-accent">
                View resume
              </Link>
            </div>
          </div>

          <figure className="border border-border bg-bg-card">
            <div className="relative aspect-[4/5]">
              <Image
                src="/images/portrait-business.jpg"
                alt="Portrait of Duc (Daniel) Ngo in a suit"
                fill
                className="object-cover object-[center_30%]"
                sizes="(min-width: 768px) 280px, 100vw"
              />
            </div>
            <figcaption className="divide-y divide-border text-sm">
              {[
                ["Currently at", profile.company],
                ["Based in", profile.location],
              ].map(([key, value]) => (
                <p key={key} className="flex justify-between gap-4 px-4 py-3">
                  <span className="text-muted">{key}</span>
                  <span className="text-right font-semibold text-text">{value}</span>
                </p>
              ))}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
