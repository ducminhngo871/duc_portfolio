"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { pageToSection } from "@/data/navigation";
import { setLayout, setStyle, useLayout, useStyle } from "@/lib/view";
import { layoutOptions, styleOptions, type LayoutId } from "@/lib/view-init";

export default function ViewSwitcher() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const style = useStyle();
  const layout = useLayout();
  const pathname = usePathname();
  const router = useRouter();
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function changeLayout(next: LayoutId) {
    setLayout(next);
    const section = pageToSection[pathname];
    if (next === "single" && section) router.push(`/#${section}`);
    if (next === "multi" && pathname === "/") router.push("/");
  }

  const groups = [
    {
      name: "style",
      legend: "Style",
      options: styleOptions,
      value: style as string,
      onChange: (v: string) => setStyle(v as typeof style),
    },
    {
      name: "layout",
      legend: "Layout",
      options: layoutOptions,
      value: layout as string,
      onChange: (v: string) => changeLayout(v as LayoutId),
    },
  ];

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        aria-label="Portfolio style"
        className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-3 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.9 0-1.4-1-1.6-1-2.7 0-.9.7-1.4 1.6-1.4H17a4 4 0 0 0 4-4c0-4.5-4-8-9-8z" />
          <circle cx="7.5" cy="11.5" r=".6" fill="currentColor" />
          <circle cx="11" cy="7.5" r=".6" fill="currentColor" />
          <circle cx="15.5" cy="8.5" r=".6" fill="currentColor" />
        </svg>
        <span className="hidden sm:inline">Style</span>
      </button>

      {open && (
        <div
          id={`${id}-panel`}
          className="absolute right-0 top-11 z-50 w-[300px] max-w-[calc(100vw-2rem)] max-sm:fixed max-sm:inset-x-4 max-sm:top-16 max-sm:w-auto rounded-xl border border-border bg-bg-card p-4 text-left shadow-xl"
        >
          {groups.map((group) => (
            <fieldset key={group.name} className="mb-4 last:mb-0">
              <legend className="mb-2 text-sm font-semibold text-text">{group.legend}</legend>
              {group.options.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 hover:bg-bg has-[:checked]:bg-bg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent"
                >
                  <input
                    type="radio"
                    name={`${id}-${group.name}`}
                    value={option.id}
                    checked={group.value === option.id}
                    onChange={() => group.onChange(option.id)}
                    className="mt-1 accent-accent"
                  />
                  <span>
                    <span className="block text-sm font-medium text-text">{option.label}</span>
                    <span className="block text-xs leading-relaxed text-muted">{option.description}</span>
                  </span>
                </label>
              ))}
            </fieldset>
          ))}
        </div>
      )}
    </div>
  );
}
