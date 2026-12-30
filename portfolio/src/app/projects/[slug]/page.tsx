import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { FadeIn } from "@/components/animation";
import CaseStudyRenderer, {
  resolveTextColor,
} from "@/components/sections/project_detail/CaseStudyRenderer";
import {
  FALLBACK_PROJECTS,
  getFallbackProjectBySlug,
} from "@/data/fallbackProjects";
import {
  getSanityProjectBySlug,
  getSanityProjectSlugs,
  isSanityConfigured,
  resolveImageUrl,
  urlFor,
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

  const title = `${project.title} — Christiana Omole`;
  const description = project.summary;
  const rawImage =
    project.heroImage ??
    project.heroImageUrl ??
    project.cardImage ??
    project.cardImageUrl;

  let seoImage: string | undefined;
  if (rawImage && typeof rawImage === "object" && isSanityConfigured) {
    try {
      seoImage = urlFor(rawImage)
        .width(1200)
        .height(630)
        .fit("crop")
        .format("jpg")
        .quality(85)
        .url();
    } catch {
      seoImage = project.heroImageUrl || project.cardImageUrl;
    }
  } else {
    seoImage = resolveImageUrl(
      rawImage,
      project.heroImageUrl || project.cardImageUrl,
      1200,
    );
  }
  seoImage = seoImage || "/assets/hero/portrait.png";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: [
        {
          url: seoImage,
          width: 1200,
          height: 630,
          alt: `${project.title} — Christiana Omole`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [seoImage],
    },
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
            className="group absolute left-0 inline-flex items-center gap-2 rounded-md p-2 text-text transition-colors hover:bg-surface hover:text-primary"
          >
            <ArrowLeft className="h-6 w-6 transition-transform duration-200 group-hover:-translate-x-0.5" />
          </Link>

          <FadeIn direction="up" viewportAmount="some" className="px-10 text-center">
            <h1
              className="text-[32px] leading-none font-medium tracking-tight uppercase sm:text-[48px] md:text-[64px] lg:text-[76px]"
              style={{ color: accentColor }}
            >
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="mt-2 text-[16px] font-bold text-text sm:text-[20px] md:text-[26px]">
                {project.subtitle}
              </p>
            )}
          </FadeIn>
        </div>
      </header>

      {/* Hero Mockup */}
      {heroSrc && (
        <FadeIn direction="up" delay={0.12} viewportAmount="some" className="mx-auto mt-8 w-full max-w-[1440px] md:mt-12">
          {isPhoneShowcase ? (
            <div
              className={`relative mx-auto h-[320px] w-full sm:h-[440px] ${
                slug === "foodie-fi" ? "md:h-[760px]" : "md:h-[990px]"
              }`}
            >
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
        </FadeIn>
      )}

      {/* Modular Case Study Sections */}
      <main className={`flex w-full flex-col gap-12 ${isPhoneShowcase ? "pb-12" : "py-12"} md:gap-[80px] ${isPhoneShowcase ? "md:pb-20" : "md:py-20"}`}>
        {project.sections && project.sections.length > 0 ? (
          <CaseStudyRenderer
            sections={project.sections}
            accentColor={accentColor}
            secondaryColor={project.secondaryColor}
            bulletColor={project.bulletColor}
          />
        ) : (
          <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-8 md:px-12 lg:px-section-x">
            <div className="flex flex-col gap-4 md:gap-[24px]">
              <h2
                className="text-[24px] font-bold leading-[1.2] md:text-[28px] lg:text-[32px]"
                style={{ color: accentColor }}
              >
                Overview
              </h2>
              <p className="text-[16px] leading-[1.35] text-text md:text-[18px] lg:text-[20px]">
                {project.summary}
              </p>
            </div>
          </section>
        )}

        {project.closingNote && (
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-8 md:px-12 lg:px-section-x">
            <p
              className="text-[16px] font-semibold leading-[1.35] md:text-[18px]"
              style={{
                color: project.closingNoteColorVariant
                  ? resolveTextColor(
                      project.closingNoteColorVariant,
                      accentColor,
                      project.customClosingNoteColor,
                      accentColor,
                    )
                  : accentColor,
              }}
            >
              {project.closingNote}
            </p>
          </div>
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
