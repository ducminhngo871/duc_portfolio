"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CaseStudy } from "@/data/portfolio";

/* Full-window slides built from a case study in data/portfolio.ts */
export default function CaseStudyDeck({ study }: { study: CaseStudy }) {
  const [index, setIndex] = useState(0);
  const deckRef = useRef<HTMLDivElement>(null);
  const slides = [
    { title: study.title, text: study.subtitle },
    { title: "Context", text: study.context },
    { title: "My role", text: study.role },
    { title: "Approach", text: study.approach },
    { title: "Impact", text: study.impact },
    { title: "Key results", list: study.metrics },
  ];
  const last = slides.length - 1;
  const slide = slides[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const onControl = (e.target as HTMLElement).closest("a, button");
      if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !onControl)) {
        e.preventDefault();
        setIndex((i) => Math.min(i + 1, last));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Home") setIndex(0);
      else if (e.key === "End") setIndex(last);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [last]);

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else deckRef.current?.requestFullscreen?.().catch(() => {});
  }

  const button =
    "rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text hover:border-accent disabled:opacity-40 disabled:hover:border-border";

  return (
    <div ref={deckRef} className="fixed inset-0 z-[60] flex flex-col bg-bg text-text">
      <div className="flex items-center justify-between gap-4 px-6 py-4 md:px-12">
        <Link href={`/work#${study.id}`} className="text-sm font-medium text-muted hover:text-accent">
          ← Back to case study
        </Link>
        <button type="button" onClick={toggleFullscreen} className={`${button} max-sm:hidden`}>
          Full screen
        </button>
      </div>

      <div className="flex flex-1 overflow-y-auto px-6 md:px-12" aria-live="polite">
        <div key={index} className="animate-fade-in-up m-auto w-full max-w-5xl py-6">
          {index === 0 ? (
            <>
              <p className="text-lg text-accent">
                {study.company} · {study.period}
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">{slide.title}</h1>
              <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted md:text-2xl">{slide.text}</p>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-bold text-accent md:text-5xl">{slide.title}</h2>
              {slide.text && <p className="mt-8 text-xl leading-relaxed md:text-3xl md:leading-normal">{slide.text}</p>}
              {slide.list && (
                <ul className="mt-8 divide-y divide-border border-y border-border">
                  {slide.list.map((item) => (
                    <li key={item} className="py-6 text-2xl font-bold md:text-4xl">{item}</li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-6 py-5 md:px-12">
        <p className="text-sm text-muted">
          Slide {index + 1} of {slides.length}
        </p>
        <div className="flex gap-3">
          <button type="button" className={button} disabled={index === 0} onClick={() => setIndex(index - 1)}>
            Previous
          </button>
          <button type="button" className={button} disabled={index === last} onClick={() => setIndex(index + 1)}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
