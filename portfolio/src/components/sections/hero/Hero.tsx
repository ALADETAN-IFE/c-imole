import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative mx-auto w-full max-w-[1440px] px-6 pt-28 pb-16 sm:px-8 md:px-12 md:pt-32 lg:min-h-[629px] lg:px-section-x lg:pt-[136px] lg:pb-0"
    >
      <div className="relative z-10 max-w-[545px]">
        <p className="text-[18px] font-normal tracking-normal text-primary">
          UX/UI DESIGNER
        </p>

        <h1 className="mt-4 font-display text-[40px] leading-[1.15] font-normal text-text sm:text-[52px] lg:mt-[30px] lg:text-[62px] lg:leading-[70px]">
          Hello, my name is Christiana Omole
        </h1>

        <p className="mt-4 max-w-[521px] text-[18px] font-normal leading-normal text-text lg:mt-[12px]">
          I’m a product designer with 2 years experience, building interface for
          logistics, tourism, education, food, and consumer web applications.
          Working on creativity and skills, I specialize on creating digital
          look that not only look remarkable but prioritize user centricity.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-[10px] lg:mt-[24px]">
          <Link
            href="#projects"
            className="flex h-[35px] w-[100px] items-center justify-center rounded-md bg-primary p-[10px] text-[16px] font-normal text-white transition-colors hover:bg-primary-hover"
          >
            Projects
          </Link>
          <a
            href="#contact"
            className="flex h-[35px] w-[133px] items-center justify-center rounded-md border border-secondary p-[10px] text-[16px] font-normal text-text transition-colors hover:bg-secondary hover:text-white"
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Mobile / Tablet Portrait */}
      <div className="relative mx-auto mt-12 h-[340px] w-full max-w-[380px] overflow-hidden rounded-xl bg-primary-hover sm:h-[380px] sm:max-w-[420px] lg:hidden">
        <Image
          src="/assets/hero/portrait.png"
          alt="Christiana Omole"
          fill
          priority
          className="object-cover object-top"
        />
      </div>
    </section>
  );
};

export default Hero;
