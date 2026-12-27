import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animation";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  numberColor: "primary" | "primary-hover";
}

const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "DISCOVER",
    description:
      "Every product has to be understood, its users, business objectives, and the problem we're trying to solve. I gather insights through research, competitor analysis, and conversations with stakeholders or users.",
    numberColor: "primary-hover",
  },
  {
    number: "02",
    title: "DEFINE",
    description:
      "I turn research and insights into a clear problem statement and identify the key user needs, goals, and opportunities that will guide the design.",
    numberColor: "primary-hover",
  },
  {
    number: "03",
    title: "IDEATE",
    description:
      "I explore different ideas and possible solutions through brainstorming, user flows and sketches. The goal is to find a solution that is both useful and practical.",
    numberColor: "primary-hover",
  },
  {
    number: "04",
    title: "WIREFRAME",
    description:
      "Low-fidelity wireframes are created to establish the structure, layout, navigation, and functionality of the product before focusing on visual details.",
    numberColor: "primary-hover",
  },
  {
    number: "05",
    title: "DESIGN",
    description:
      "I transform the wireframes into high-fidelity designs, creating a clear visual system with typography, colors, components, imagery, and interactions that support the overall product experience.",
    numberColor: "primary-hover",
  },
  {
    number: "06",
    title: "PROTOTYPE",
    description:
      "I connect the designs into interactive prototypes to demonstrate how the product works and how users move through the experience.",
    numberColor: "primary-hover",
  },
  {
    number: "07",
    title: "TEST",
    description:
      "I review the experience, identify usability issues, gather feedback, and make improvements to ensure the final product is intuitive, accessible, and effective.",
    numberColor: "primary",
  },
  {
    number: "08",
    title: "DELIVER",
    description:
      "I prepare the final designs, components, specifications, and prototypes for development while maintaining consistency throughout the product.",
    numberColor: "primary",
  },
];

const DesignProcess = () => {
  return (
    <section
      id="process"
      className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 sm:px-8 md:px-12 lg:px-section-x"
    >
      <FadeIn direction="up" className="text-center text-text">
        <p className="text-[20px] font-normal leading-normal md:text-[24px]">
          HOW I WORK
        </p>
        <h2 className="mt-2 text-[32px] font-semibold leading-normal md:text-[35px]">
          THE PROCESS
        </h2>
      </FadeIn>

      <StaggerContainer
        staggerChildren={0.08}
        viewportAmount={0.1}
        className="mt-12 grid w-full max-w-[1041px] grid-cols-1 gap-y-10 sm:grid-cols-2 lg:mt-[80px] lg:grid-cols-4 lg:gap-y-[50px]"
      >
        {processSteps.map((step, index) => {
          const hasTabletDivider = index % 2 === 0;
          const hasDesktopDivider = index % 4 !== 3;

          return (
            <StaggerItem
              key={step.number}
              className={`bg-background px-2 py-4 transition-colors duration-200 hover:bg-surface/80 sm:px-6 lg:min-h-[467px] lg:px-[36px] lg:py-[24px] xl:px-[52px] ${
                hasTabletDivider ? "sm:border-r sm:border-text lg:border-r-0" : ""
              } ${hasDesktopDivider ? "lg:border-r lg:border-text" : ""}`}
            >
              <p
                className={`text-[18px] font-bold leading-normal ${
                  step.numberColor === "primary"
                    ? "text-primary"
                    : "text-primary-hover"
                }`}
              >
                {step.number}
              </p>
              <h3 className="mt-6 text-[20px] font-semibold leading-normal text-text lg:mt-[56px]">
                {step.title}
              </h3>
              <p className="mt-4 text-[18px] font-normal leading-normal text-text-muted">
                {step.description}
              </p>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </section>
  );
};

export default DesignProcess;
