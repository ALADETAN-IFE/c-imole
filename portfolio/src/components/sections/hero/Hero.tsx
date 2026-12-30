import Image from "next/image";
import Link from "next/link";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animation";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative mx-auto w-full max-w-360 px-6 pt-28 pb-16 sm:px-8 md:px-12 md:pt-32 lg:min-h-[450px] lg:px-12 lg:pt-28 lg:pb-0 xl:min-h-[545px] xl:px-section-x xl:pt-32 min-[1400px]:min-h-157.25 min-[1400px]:pt-34"
    >
      <StaggerContainer
        staggerChildren={0.1}
        viewportAmount="some"
        className="relative z-10 max-w-136.25 lg:max-w-[430px] xl:max-w-[495px] min-[1400px]:max-w-136.25"
      >
        <StaggerItem>
          <p className="text-[18px] font-normal tracking-normal text-primary">
            UX/UI DESIGNER
          </p>
        </StaggerItem>

        <StaggerItem>
          <h1 className="mt-4 font-display text-[40px] leading-[1.15] font-normal text-text sm:text-[52px] lg:mt-6 lg:text-[46px] lg:leading-[1.15] xl:mt-7 xl:text-[56px] xl:leading-[1.12] min-[1400px]:mt-7.5 min-[1400px]:text-[62px] min-[1400px]:leading-17.5">
            Hello, my name is Christiana Omole
          </h1>
        </StaggerItem>

        <StaggerItem>
          <p className="mt-4 max-w-130.25 text-lg font-normal leading-normal text-text lg:mt-3">
            I&apos;m a product designer with 2 years experience, building interface for
            logistics, tourism, education, food, and consumer web applications.
            Working on creativity and skills, I specialize on creating digital
            look that not only look remarkable but prioritize user centricity.
          </p>
        </StaggerItem>

        <StaggerItem>
          <div className="mt-8 flex flex-wrap items-center gap-2.5 lg:mt-[24px]">
            <Link
              href="#projects"
              className="flex h-8.75 w-25 items-center justify-center rounded-md bg-primary p-2.5 text-base font-normal text-white transition-all duration-200 hover:scale-[1.03] hover:bg-primary-hover active:scale-[0.97]"
            >
              Projects
            </Link>
            <a
              href="/docs/Christiana-Ololade-Omole-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Christiana-Ololade-Omole-CV.pdf"
              className="flex h-8.75 w-33.25 items-center justify-center rounded-md border border-secondary p-2.5 text-base font-normal text-text transition-all duration-200 hover:scale-[1.03] hover:bg-secondary hover:text-white active:scale-[0.97]"
            >
              Download CV
            </a>
          </div>
        </StaggerItem>
      </StaggerContainer>

      {/* Mobile / Tablet Portrait */}
      <FadeIn
        direction="up"
        delay={0.2}
        viewportAmount="some"
        className="relative mx-auto mt-12 h-85 w-full max-w-95 overflow-hidden rounded-xl bg-primary-hover sm:h-95 sm:max-w-105 lg:hidden"
      >
        <Image
          src="/assets/hero/portrait.png"
          alt="Christiana Omole"
          fill
          preload
          className="object-cover object-top"
        />
      </FadeIn>
    </section>
  );
};

export default Hero;
