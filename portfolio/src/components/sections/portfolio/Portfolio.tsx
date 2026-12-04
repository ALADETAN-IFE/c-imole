import Image from "next/image";
import Link from "next/link";

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  imagePosition: "left" | "right";
  href: string;
  imageObjectClass?: string;
}

const projects: ProjectItem[] = [
  {
    id: "voyvista",
    title: "VOYVISTA",
    description:
      "VoyVista is a Nigeria tourism platform designed to help people discover cultural sites, adventurous destinations and unique travel experiences across Nigeria. It is a digital tourism platform connecting travelers with Nigeria's destinations, culture and experiences.",
    image: "/assets/portfolio/voyvista-mockup.png",
    imagePosition: "right",
    href: "#contact",
  },
  {
    id: "elisha-global-logistic",
    title: "ELISHA GLOBAL LOGISTIC",
    description:
      "A logistics management web application designed to help businesses track and manage the movement of documents, raw food items, and other goods from dispatch to delivery.",
    image: "/assets/portfolio/elisha-mockup.png",
    imagePosition: "left",
    href: "#contact",
    imageObjectClass: "object-cover object-top",
  },
  {
    id: "class-sync",
    title: "CLASS-SYNC",
    description:
      "Class-Sync is a mobile app designed to help university students seamlessly manage their academic and social lives in one platform. By combining a smart academic planner, social event organizer, Class-Sync empowers students to stay on top of their coursework while remaining socially engaged and mentally balanced.",
    image: "/assets/portfolio/class-sync-mockup.png",
    imagePosition: "right",
    href: "#contact",
  },
  {
    id: "foodie-fi",
    title: "FOODIE-FI",
    description:
      "A mobile food app that helps users discover local restaurants, order their favorite meals, and track deliveries in real time.",
    image: "/assets/portfolio/foodie-fi-mockup.png",
    imagePosition: "left",
    href: "#contact",
  },
];

const Portfolio = () => {
  return (
    <section
      id="projects"
      className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[50px] px-6 sm:px-8 md:gap-[80px] md:px-12 lg:px-section-x"
    >
      <div className="flex flex-col items-center justify-center gap-[4px]">
        <h2 className="text-center text-[35px] font-semibold leading-normal text-text">
          Projects
        </h2>
        <div className="h-[4px] w-[100px] rounded-xs bg-primary" />
      </div>

      <div className="flex w-full max-w-[992px] flex-col gap-12 md:gap-16 lg:gap-[80px]">
        {projects.map((project) => {
          const isImageLeft = project.imagePosition === "left";

          return (
            <article
              key={project.id}
              className="grid w-full grid-cols-1 overflow-hidden rounded-xl bg-surface shadow-card md:min-h-[420px] md:grid-cols-2 lg:min-h-[524px]"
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
                  {project.description}
                </p>
                <div className="mt-6 lg:mt-[36px]">
                  <Link
                    href={project.href}
                    className="inline-flex h-[35px] w-[138px] items-center justify-center rounded-xl border border-secondary p-[10px] text-[16px] font-semibold text-text transition-colors hover:bg-secondary hover:text-white"
                  >
                    View Project
                  </Link>
                </div>
              </div>

              {/* Mockup Image */}
              <div
                className={`relative min-h-[280px] w-full md:min-h-[420px] lg:min-h-[524px] ${
                  project.id === "class-sync"
                    ? "flex h-[280px] items-center justify-center bg-[#E5E5E5] md:block md:h-auto"
                    : "bg-muted/30"
                } ${isImageLeft ? "md:order-1" : "md:order-2"}`}
              >
                {project.image ? (
                  project.id === "class-sync" ? (
                    <>
                      <Image
                        src={project.image}
                        alt={`${project.title} mockup`}
                        width={493}
                        height={524}
                        className="h-full w-auto object-contain md:hidden"
                        style={{
                          maskImage:
                            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                          WebkitMaskImage:
                            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                        }}
                      />
                      <Image
                        src={project.image}
                        alt={`${project.title} mockup`}
                        fill
                        sizes="(max-width: 768px) 100vw, 496px"
                        className="hidden object-cover md:block"
                      />
                    </>
                  ) : (
                    <Image
                      src={project.image}
                      alt={`${project.title} mockup`}
                      fill
                      sizes="(max-width: 768px) 100vw, 496px"
                      className={project.imageObjectClass || "object-cover"}
                    />
                  )
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted/40 p-8 text-center">
                    <div className="rounded-lg border border-border bg-surface px-6 py-4 shadow-card">
                      <p className="text-[18px] font-semibold text-text">
                        {project.title}
                      </p>
                      <p className="mt-1 text-[14px] text-text-muted">
                        Mobile App Showcase
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Portfolio;
