export type NavLink = { href: string; label: string };

export const pageLinks: NavLink[] = [
  { href: "/work", label: "Portfolio" },
  { href: "/projects", label: "Projects" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
];

/* Sections of the single-page layout, in scroll order */
export const sectionLinks = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "gallery", label: "Gallery" },
  { id: "writing", label: "Writing" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sectionLinks)[number]["id"];

/* Where a page lives inside the single-page layout */
export const pageToSection: Record<string, SectionId> = {
  "/work": "work",
  "/projects": "projects",
  "/writing": "writing",
  "/about": "about",
  "/resume": "experience",
};
