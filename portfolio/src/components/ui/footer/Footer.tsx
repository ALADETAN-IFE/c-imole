import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animation";
import ContactForm from "./ContactForm";

const contactItems = [
  {
    label: "Email",
    value: "christianachristopher09@gmail.com",
    href: "mailto:christianachristopher09@gmail.com",
    icon: "/assets/contact/email.svg",
  },
  {
    label: "Phone",
    value: "+2348130577904",
    href: "tel:+2348130577904",
    icon: "/assets/contact/phone.svg",
  },
  {
    label: "LinkedIn",
    value: "www.linkedin.com/in/christianaomole",
    href: "https://www.linkedin.com/in/christianaomole",
    icon: "/assets/contact/linkedin.svg",
    external: true,
  },
];

const Footer = () => {
  return (
    <footer id="contact" className="relative w-full overflow-hidden">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-6 pb-20 sm:px-8 md:px-12 lg:grid-cols-[minmax(0,624px)_400px] lg:justify-between lg:px-section-x lg:pb-16">
        {/* Left: Contact Cards */}
        <FadeIn direction="up">
          <h2 className="text-[35px] font-semibold leading-normal text-text">
            CONTACT
          </h2>

          <StaggerContainer
            staggerChildren={0.1}
            className="mt-10 flex flex-col gap-[30px] lg:mt-[76px]"
          >
            {contactItems.map((item) => (
              <StaggerItem key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="flex min-h-[75px] w-full items-center gap-4 rounded-sm bg-surface px-4 py-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={35}
                    height={35}
                    className="shrink-0"
                  />
                  <span className="break-all text-[17px] font-normal text-text-muted sm:text-[20px]">
                    {item.value}
                  </span>
                </a>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </FadeIn>

        {/* Right: Write To Us Form */}
        <FadeIn direction="up" delay={0.15} className="flex flex-col items-start lg:pt-[11px]">
          <div className="flex flex-col items-center self-center">
            <h2 className="text-center text-[35px] font-semibold leading-normal text-text">
              WRITE TO US
            </h2>
            <div className="mt-1 h-[4px] w-[100px] rounded-xs bg-primary" />
          </div>

          <div className="mt-12 w-full lg:mt-[72px]">
            <ContactForm />
          </div>
        </FadeIn>
      </div>

      {/* Bottom Wave */}
      <div className="pointer-events-none w-full select-none">
        <Image
          src="/assets/footer/wave-bg.svg"
          alt=""
          width={1440}
          height={344}
          className="block h-auto w-full"
        />
      </div>
    </footer>
  );
};

export default Footer;
