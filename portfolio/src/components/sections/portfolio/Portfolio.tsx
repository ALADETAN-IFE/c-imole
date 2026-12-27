import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/animation";
import { FALLBACK_PROJECTS } from "@/data/fallbackProjects";
import { getSanityProjects, resolveImageUrl } from "@/lib/sanity";

const Portfolio = async () => {
  const sanityProjects = await getSanityProjects();
  const projects =
    sanityProjects.length > 0 ? sanityProjects : FALLBACK_PROJECTS;

  return (
    <section
      id="projects"
      className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[50px] px-6 sm:px-8 md:gap-[80px] md:px-12 lg:px-section-x"
    >
      <FadeIn direction="up" className="flex flex-col items-center justify-center gap-[4px]">
        <h2 className="text-center text-[35px] font-semibold leading-normal text-text">
          Projects
        </h2>
        <div className="h-[4px] w-[100px] rounded-xs bg-primary" />
      </FadeIn>

      <div className="flex w-full max-w-[992px] flex-col gap-12 md:gap-16 lg:gap-[80px]">
        {projects.map((project, index) => {
          const isImageLeft =
            project.imagePosition === "left" ||
            (!project.imagePosition && index % 2 === 1);
          const isClassSync = project.slug === "class-sync";
          const isElisha = project.slug === "elisha-global-logistic";
          const imageSrc = resolveImageUrl(
            project.cardImage ?? project.cardImageUrl,
            project.cardImageUrl,
            1000,
          );

          return (
            <FadeIn
              key={project._id}
              direction="up"
              delay={index * 0.08}
              viewportAmount={0.15}
              fullWidth
            >
              <article
                className="group grid w-full grid-cols-1 overflow-hidden rounded-xl bg-surface shadow-card transition-shadow duration-300 hover:shadow-xl md:min-h-[420px] md:grid-cols-2 lg:min-h-[524px]"
              >
              {/* Text Content */}
              <div
                className={`flex flex-col justify-center px-6 py-8 sm:px-8 md:py-10 lg:px-[36px] lg:py-12 ${
                  isImageLeft ? "md:order-2 lg:pl-[45px]" : "md:order-1"
                }`}
              >
                <h3 className="text-[26px] font-semibold leading-tight text-black md:text-[28px] lg:text-[35px]">
                  {project.title}
                </h3>
                <p className="mt-4 text-[17px] font-normal leading-normal text-text md:text-[18px] lg:mt-[24px] lg:text-[20px]">
                  {project.summary}
                </p>
                <div className="mt-6 lg:mt-[36px]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex h-[35px] w-[138px] items-center justify-center rounded-xl border border-secondary p-[10px] text-[16px] font-semibold text-text transition-colors hover:bg-secondary hover:text-white"
                  >
                    View Project
                  </Link>
                </div>
              </div>

              {/* Mockup Image */}
              <div
                className={`relative min-h-[280px] w-full md:min-h-[420px] lg:min-h-[524px] ${
                  isClassSync
                    ? "flex h-[280px] items-center justify-center bg-[#E5E5E5] md:block md:h-auto"
                    : "bg-muted/30"
                } ${isImageLeft ? "md:order-1" : "md:order-2"}`}
              >
                {imageSrc ? (
                  isClassSync ? (
                    <>
                      <Image
                        src={imageSrc}
                        alt={`${project.title} mockup`}
                        width={493}
                        height={524}
                        className="h-full w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-105 md:hidden"
                        style={{
                          maskImage:
                            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                          WebkitMaskImage:
                            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                        }}
                      />
                      <Image
                        src={imageSrc}
                        alt={`${project.title} mockup`}
                        fill
                        sizes="(max-width: 768px) 100vw, 496px"
                        className="hidden object-cover transition-transform duration-500 ease-out group-hover:scale-105 md:block"
                      />
                    </>
                  ) : (
                    <Image
                      src={imageSrc}
                      alt={`${project.title} mockup`}
                      fill
                      sizes="(max-width: 768px) 100vw, 496px"
                      className={`transition-transform duration-500 ease-out group-hover:scale-105 ${
                        isElisha ? "object-cover object-top" : "object-cover"
                      }`}
                    />
                  )
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted/40 p-8 text-center">
                    <div className="rounded-lg border border-border bg-surface px-6 py-4 shadow-card">
                      <p className="text-[18px] font-semibold text-text">
                        {project.title}
                      </p>
                      <p className="mt-1 text-[14px] text-text-muted">
                        Case Study Preview
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </article>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
};

export default Portfolio;
