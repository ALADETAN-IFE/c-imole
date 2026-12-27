import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animation";

const coreSkills = [
  "Product Design",
  "UI/UX Design",
  "User Research",
  "User Flow",
  "Wireframing & Prototyping",
  "Design System",
];

const designTools = ["FIGMA", "FIGJAM"];

const productivityTools = ["Google Workspace", "Microsoft 365"];

const Skills = () => {
  return (
    <section
      id="about"
      className="mx-auto flex w-full max-w-[1440px] flex-col px-6 sm:px-8 md:px-12 lg:px-section-x"
    >
      <FadeIn direction="up">
        <h2 className="text-center text-[35px] font-semibold leading-normal text-text">
          FEW MORE
        </h2>

        <div className="mt-8 max-w-[1207px] space-y-6 text-[18px] font-normal leading-normal text-text md:mt-[42px] md:text-[20px]">
          <p>
            I’m focused on creating simple, intuitive, and visually engaging
            digital experiences. I turn ideas and complex problems into thoughtful
            products through research, user-centered thinking, and visual design.
            I enjoy working across mobile apps, web platforms, dashboards, and
            digital products, always looking for ways to make experiences clearer
            and more meaningful.
          </p>
          <p>I design with purpose, not just pixels.</p>
        </div>
      </FadeIn>

      <FadeIn
        direction="up"
        delay={0.1}
        className="mt-10 w-full rounded-lg bg-primary-hover px-6 py-10 md:mt-[45px] md:min-h-[359px] md:px-[50px] md:py-[43px]"
      >
        <StaggerContainer
          staggerChildren={0.12}
          className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8"
        >
          {/* Core Skills */}
          <StaggerItem>
            <h3 className="text-[24px] font-semibold leading-normal text-white">
              CORE SKILLS
            </h3>
            <ul className="mt-6 flex flex-col gap-[15px]">
              {coreSkills.map((skill) => (
                <li key={skill} className="flex items-center gap-[10px]">
                  <Image
                    src="/assets/skills/bullet-point.svg"
                    alt=""
                    width={5}
                    height={5}
                    className="shrink-0"
                  />
                  <span className="text-[18px] font-normal leading-normal text-white/80">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Design Tools */}
          <StaggerItem>
            <h3 className="text-[24px] font-semibold leading-normal text-white">
              DESIGN TOOLS
            </h3>
            <ul className="mt-6 flex flex-col gap-[15px]">
              {designTools.map((tool) => (
                <li
                  key={tool}
                  className="text-[18px] font-normal leading-normal text-white/80"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Productivity Tools */}
          <StaggerItem>
            <h3 className="text-[24px] font-semibold leading-normal text-white">
              PRODUCTIVITY TOOLS
            </h3>
            <ul className="mt-6 flex flex-col gap-[15px]">
              {productivityTools.map((tool) => (
                <li
                  key={tool}
                  className="text-[18px] font-normal leading-normal text-white/80"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </StaggerItem>
        </StaggerContainer>
      </FadeIn>
    </section>
  );
};

export default Skills;
