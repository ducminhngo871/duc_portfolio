import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import EducationPhotos from "@/components/EducationPhotos";
import type { SectionId } from "@/data/navigation";
import {
  bio,
  caseStudies,
  certifications,
  education,
  experience,
  highSchoolPhotos,
  macalesterPhotos,
  principles,
  profile,
  projects,
  skillGroups,
  teaching,
} from "@/data/portfolio";
import { formatPostDate, getPreviewText, getWritingPosts } from "@/lib/writing";

const galleryPhotos = [
  ...macalesterPhotos,
  ...highSchoolPhotos,
  { src: "/images/piano.jpg", alt: "Duc playing piano", caption: "Playing piano" },
];

function Section({
  id,
  title,
  more,
  children,
}: {
  id: SectionId;
  title: string;
  more?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="portfolio-section"
      aria-labelledby={`${id}-title`}
    >
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="section-head mb-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id={`${id}-title`} className="text-3xl font-bold text-text">
            {title}
          </h2>
          {more && (
            <Link href={more.href} className="text-sm text-accent hover:underline">
              {more.label} →
            </Link>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="code rounded border border-border bg-bg px-2 py-0.5 text-xs text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}

const card = "rounded-xl border border-border bg-bg-card";

export default function SinglePageSections() {
  const posts = getWritingPosts().slice(0, 3);

  return (
    <>
      <Section id="about" title="About me" more={{ href: "/about", label: "Full story" }}>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-5 leading-relaxed text-text">
            {bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="divide-y divide-border self-start border-y border-border">
            {principles.map((item) => (
              <li key={item.title} className="py-5">
                <h3 className="font-semibold text-text">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="education" title="Education">
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((item) => (
            <div key={item.school} className={`${card} p-6`}>
              <h3 className="text-lg font-bold text-text">{item.school}</h3>
              <p className="mt-1 text-sm text-accent">{item.program}</p>
              <p className="mt-1 text-sm text-muted">
                {item.location} · {item.period}
              </p>
              {item.highlights.length > 0 && (
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-text">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience and teaching" more={{ href: "/resume", label: "Resume" }}>
        <div className="divide-y divide-border border-y border-border">
          {[...experience, ...teaching].map((job) => (
            <article key={job.role} className="grid gap-4 py-8 md:grid-cols-[220px_1fr]">
              <p className="text-sm text-muted">
                {job.period}
                <br />
                {job.location}
              </p>
              <div>
                <h3 className="text-lg font-bold text-text">{job.role}</h3>
                <p className="text-sm font-medium text-accent">{job.company}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-text">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="work" title="Case studies" more={{ href: "/work", label: "Read them in full" }}>
        <div className="grid gap-5 md:grid-cols-2">
          {caseStudies.map((study) => (
            <article key={study.id} className={`${card} flex flex-col p-6`}>
              <p className="text-sm text-muted">{study.company}</p>
              <h3 className="mt-1 text-lg font-bold leading-snug text-text">{study.title}</h3>
              <p className="mb-4 mt-2 text-sm leading-relaxed text-muted">{study.subtitle}</p>
              <Tags items={study.tools} />
              <p className="mt-auto flex gap-5 pt-5 text-sm font-medium text-accent">
                <Link href={`/work#${study.id}`} className="hover:underline" aria-label={`Read case study: ${study.title}`}>
                  Read case study
                </Link>
                <Link href={`/present/${study.id}`} className="hover:underline" aria-label={`View slides: ${study.title}`}>
                  View slides
                </Link>
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Projects" more={{ href: "/projects", label: "Filter projects" }}>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const content = (
              <>
                {project.image && (
                  <div className="relative h-44 overflow-hidden">
                    <Image src={project.image} alt="" fill className="object-cover" sizes="(min-width: 1024px) 320px, 100vw" />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-bold text-text">{project.title}</h3>
                  <p className="mb-4 mt-2 text-sm leading-relaxed text-muted">
                    {project.image ? project.summary : project.insight}
                  </p>
                  <Tags items={project.tools} />
                </div>
              </>
            );
            return project.link ? (
              <a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${card} card-hover img-zoom block overflow-hidden hover:border-accent`}
              >
                {content}
              </a>
            ) : (
              <div key={project.title} className={`${card} overflow-hidden`}>
                {content}
              </div>
            );
          })}
        </div>
      </Section>

      <Section id="gallery" title="Gallery">
        <EducationPhotos photos={galleryPhotos} gridClassName="grid grid-cols-2 gap-4 sm:grid-cols-3" />
      </Section>

      <Section id="writing" title="Writing" more={{ href: "/writing", label: "All posts" }}>
        <div className="grid gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/writing/${post.slug}`} className="group block">
              {post.image && (
                <div className="relative mb-4 aspect-[3/2] overflow-hidden rounded-lg bg-bg-card">
                  <Image src={post.image} alt="" fill className="object-cover" sizes="(min-width: 768px) 320px, 100vw" />
                </div>
              )}
              <h3 className="text-lg font-bold leading-snug text-text group-hover:text-accent">{post.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{getPreviewText(post.description)}</p>
              <p className="mt-2 text-xs text-muted">{formatPostDate(post.date, "long")}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills and certifications">
        <dl className="divide-y divide-border border-y border-border">
          {[...skillGroups, { category: "Certifications", skills: certifications }].map((group) => (
            <div key={group.category} className="grid gap-3 py-5 md:grid-cols-[260px_1fr]">
              <dt className="font-semibold text-text">{group.category}</dt>
              <dd>
                <Tags items={group.skills} />
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" title="Let's connect">
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          I&apos;m open to thoughtful conversations about data, analytics, and interesting
          problems. The best way to reach me is by email.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={`mailto:${profile.email}`} className="rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white">
            Email Duc
          </a>
          {profile.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-accent hover:underline">
              {link.label}
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
