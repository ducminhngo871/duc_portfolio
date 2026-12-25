import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyDeck from "@/components/CaseStudyDeck";
import { caseStudies } from "@/data/portfolio";

type PresentPageProps = { params: Promise<{ id: string }> };

const findStudy = (id: string) => caseStudies.find((study) => study.id === id);

export function generateStaticParams() {
  return caseStudies.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PresentPageProps): Promise<Metadata> {
  const study = findStudy((await params).id);
  return study
    ? { title: `${study.title} | Duc (Daniel) Ngo`, description: study.subtitle }
    : {};
}

export default async function PresentPage({ params }: PresentPageProps) {
  const study = findStudy((await params).id);
  if (!study) notFound();
  return <CaseStudyDeck study={study} />;
}
