import type { Metadata } from "next";
import ProjectsList from "@/components/ProjectsList";
import { projectFilterTags, projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects | Duc (Daniel) Ngo",
  description:
    "Academic and personal projects in machine learning, finance, sports analytics, geospatial visualization, and 3D terrain maps.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="max-w-2xl mb-14">
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-text mb-6">
          Projects
        </h1>
        <p className="text-lg text-muted leading-relaxed mb-3">
          Academic and personal projects where I explore machine learning, finance,
          sports analytics, geospatial work, and analytical storytelling.
        </p>
        <p className="text-base text-muted leading-relaxed">
          Each row highlights the project context, the tools used, and the main idea
          behind the work. Tap a tag below to filter.
        </p>
      </div>

      <ProjectsList projects={projects} filterTags={projectFilterTags} />

      <div className="mt-16 p-8 rounded-2xl border border-dashed border-border text-center">
        <p className="text-muted text-sm">
          More projects coming soon as I keep adding polished analyses and experiments.
        </p>
      </div>
    </div>
  );
}
