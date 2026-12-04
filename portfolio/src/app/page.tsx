import Image from "next/image";
import { Header } from "@/components/ui/header";
import { Hero } from "@/components/sections/hero";
import { Portfolio } from "@/components/sections/portfolio";
import { DesignProcess } from "@/components/sections/design_process";
import { Skills } from "@/components/sections/skills";
import { Footer } from "@/components/ui/footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background">
      <Header />

      {/* Hero Banner with Desktop Blob & Portrait */}
      <div className="relative mx-auto w-full max-w-[1440px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 hidden h-[629px] w-[720px] overflow-hidden lg:block"
        >
          <div className="absolute right-[-57px] bottom-0 h-[877px] w-[777px]">
            <Image
              src="/assets/hero/blob-bg.svg"
              alt=""
              fill
              priority
              className="object-contain"
            />
          </div>
          <div
            className="absolute right-0 bottom-[-37.46px] h-[673.854px] w-[727.053px]"
            style={{
              maskImage: 'url("/assets/hero/blob-mask.svg")',
              WebkitMaskImage: 'url("/assets/hero/blob-mask.svg")',
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskPosition: "7.053px -240.61px",
              WebkitMaskPosition: "7.053px -240.61px",
              maskSize: "777px 877px",
              WebkitMaskSize: "777px 877px",
            }}
          >
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src="/assets/hero/portrait.png"
                alt="Christiana Omole"
                width={720}
                height={975}
                priority
                className="absolute top-[-9.57%] left-[22.54%] h-[144.76%] w-[64.11%] max-w-none object-cover"
              />
            </div>
          </div>
        </div>

        <Hero />
      </div>

      <main className="flex flex-col gap-20 pt-16 pb-20 md:gap-[120px] md:pt-[110px] md:pb-[100px]">
        <Portfolio />
        <DesignProcess />
        <Skills />
      </main>

      <Footer />
    </div>
  );
}
