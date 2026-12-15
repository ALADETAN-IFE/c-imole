import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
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
  const isPhoneShowcase = slug === "foodie-fi" || slug === "class-sync";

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
          </Link>

          <div className="px-10 text-center">
            <h1
              className="text-[36px] leading-none font-medium tracking-tight uppercase sm:text-[60px] md:text-[84px] lg:text-[110px]"
              style={{ color: accentColor }}
            >
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="mt-2 text-[18px] font-bold text-text sm:text-[24px] md:text-[34px]">
                {project.subtitle}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Hero Mockup */}
      {heroSrc && (
        <div className="mx-auto mt-8 w-full max-w-[1440px] md:mt-12">
          {isPhoneShowcase ? (
            <div className="relative mx-auto h-[320px] w-full max-w-[780px] sm:h-[440px] md:h-[540px]">
              <Image
                src={heroSrc}
                alt={`${project.title} case study hero`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 780px"
                className="object-contain"
              />
            </div>
          ) : (
            <div className="relative h-[280px] w-full overflow-hidden sm:h-[440px] md:h-[580px] lg:h-[714px]">
              <Image
                src={heroSrc}
                alt={`${project.title} case study hero`}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          )}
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
            className="text-[18px] font-semibold leading-relaxed md:text-[20px]"
            style={{ color: accentColor }}
          >
            {project.closingNote}
          </p>
        )}
      </main>
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen animate-pulse bg-background px-6 py-16 md:px-12 lg:px-section-x">
          <div className="mx-auto h-16 w-72 rounded bg-muted" />
          <div className="mx-auto mt-10 h-[420px] max-w-[1232px] rounded bg-muted/60" />
        </div>
      }
    >
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
