"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { pageLinks, sectionLinks } from "@/data/navigation";
import { useLayout } from "@/lib/view";

/* Section currently in view on the single-page home; "" means the hero */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = "";
      for (const { id } of sectionLinks) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= 160) current = id;
      }
      setActive(atEnd ? sectionLinks[sectionLinks.length - 1].id : current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [enabled]);

  return active;
}

/* Both link sets are rendered and CSS shows the one for the active layout,
   which keeps the static HTML free of a flash of the wrong navigation. */
export default function NavLinks({
  linkClassName,
  activeClassName,
  idleClassName,
  showHome = false,
  onNavigate,
}: {
  linkClassName: string;
  activeClassName: string;
  idleClassName: string;
  showHome?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const layout = useLayout();
  const onHome = pathname === "/";
  const activeSection = useActiveSection(layout === "single" && onHome);

  const home = { href: "/", label: "Home" };
  const multi = [...(showHome ? [home] : []), ...pageLinks].map((link) => ({
    ...link,
    active: pathname === link.href,
    only: "only-multi",
  }));
  const single = [
    ...(showHome ? [{ ...home, active: onHome && activeSection === "" }] : []),
    ...sectionLinks.map(({ id, label }) => ({
      href: `/#${id}`,
      label,
      active: onHome && activeSection === id,
    })),
  ].map((link) => ({ ...link, only: "only-single" }));

  return [...multi, ...single].map((link) => (
    <Link
      key={link.only + link.href}
      href={link.href}
      onClick={onNavigate}
      aria-current={link.active ? (link.only === "only-single" ? "location" : "page") : undefined}
      className={`${link.only} ${linkClassName} ${link.active ? activeClassName : idleClassName}`}
    >
      {link.label}
    </Link>
  ));
}
