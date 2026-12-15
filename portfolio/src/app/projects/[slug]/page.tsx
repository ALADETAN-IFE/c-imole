import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/ui/footer";
import CaseStudyRenderer from "@/components/sections/project_detail/CaseStudyRenderer";
import {
  FALLBACK_PROJECTS,
  getFallbackProjectBySlug,
} from "@/data/fallbackProjects";
import {
  getSanityProjectBySlug,
  getSanityProjectSlugs,
  resolveImageUrl,
} from "@/lib/sanity";

export async function generateStaticParams() {
  const sanitySlugs = await getSanityProjectSlugs();
  const fallbackSlugs = FALLBACK_PROJECTS.map((p) => p.slug);
  const uniqueSlugs = Array.from(new Set([...sanitySlugs, ...fallbackSlugs]));
  return uniqueSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project =
    (await getSanityProjectBySlug(slug)) ?? getFallbackProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found — Christiana Omole" };
  }

  return {
    title: `${project.title} — Christiana Omole`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project =
    (await getSanityProjectBySlug(slug)) ?? getFallbackProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const accentColor = project.accentColor || "#00555A";
  const heroSrc = resolveImageUrl(
    project.heroImage ??
      project.heroImageUrl ??
      project.cardImage ??
      project.cardImageUrl,
    project.heroImageUrl || project.cardImageUrl,
    1600,
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Case Study Header */}
      <header className="mx-auto w-full max-w-[1440px] px-6 pt-8 sm:px-8 md:px-12 md:pt-12 lg:px-section-x">
        <div className="relative flex items-center justify-center">
          <Link
            href="/#projects"
            aria-label="Back to projects"
            className="absolute left-0 inline-flex items-center gap-2 rounded-md p-2 text-text transition-colors hover:bg-surface hover:text-primary"
          >
            <ArrowLeft className="h-6 w-6" />
            <span className="hidden text-[16px] font-medium sm:inline">
              Back
            </span>
          </Link>

          <div className="px-10 text-center">
            <h1
              className="text-[36px] font-semibold tracking-tight uppercase sm:text-[56px] md:text-[72px] lg:text-[96px]"
              style={{ color: accentColor }}
            >
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="mt-1 text-[18px] font-bold text-text sm:text-[24px] md:text-[32px]">
                {project.subtitle}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Hero Mockup */}
      {heroSrc && (
        <div className="mx-auto mt-8 w-full max-w-[1440px] px-0 md:mt-12 md:px-12 lg:px-section-x">
          <div className="relative aspect-[16/9] max-h-[680px] w-full overflow-hidden bg-muted/30 md:rounded-xl md:shadow-card">
            <Image
              src={heroSrc}
              alt={`${project.title} case study hero`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1232px"
              className="object-cover"
            />
          </div>
        </div>
      )}

      {/* Modular Case Study Sections */}
      <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 px-6 py-16 sm:px-8 md:px-12 md:py-24 lg:px-section-x">
        {project.sections && project.sections.length > 0 ? (
          <CaseStudyRenderer
            sections={project.sections}
            accentColor={accentColor}
          />
        ) : (
          <section className="flex flex-col gap-4">
            <h2
              className="text-[28px] font-bold md:text-[36px]"
              style={{ color: accentColor }}
            >
              Overview
            </h2>
            <p className="text-[18px] leading-relaxed text-text md:text-[22px]">
              {project.summary}
            </p>
          </section>
        )}

        {project.closingNote && (
          <p
            className="text-[18px] font-semibold leading-relaxed md:text-[22px]"
            style={{ color: accentColor }}
          >
            {project.closingNote}
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}
