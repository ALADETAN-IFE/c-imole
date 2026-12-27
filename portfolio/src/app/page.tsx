import { Suspense } from "react";
import Image from "next/image";
import { Header } from "@/components/ui/header";
import { Hero } from "@/components/sections/hero";
import { Portfolio } from "@/components/sections/portfolio";
import PortfolioSkeleton from "@/components/sections/portfolio/PortfolioSkeleton";
import { DesignProcess } from "@/components/sections/design_process";
import { Skills } from "@/components/sections/skills";
import { Footer } from "@/components/ui/footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background">
      <Header />

      {/* Hero Banner with Desktop Blob & Portrait */}
      <div className="relative mx-auto w-full max-w-375">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 hidden h-157.25 w-180 origin-top-right overflow-hidden lg:block lg:scale-[0.68] xl:scale-[0.86] min-[1400px]:scale-100"
        >
          <div className="absolute -right-14.25 bottom-0 h-219.25 w-194.25">
            <Image
              src="/assets/hero/blob-bg.svg"
              alt=""
              fill
              preload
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
                preload
                className="absolute top-[-9.57%] left-[22.54%] h-[144.76%] w-[64.11%] max-w-none object-cover"
              />
            </div>
          </div>
        </div>

        <Hero />
      </div>

      <main className="flex flex-col gap-20 pt-16 pb-20 md:gap-30 md:pt-27.5 md:pb-25">
        <Suspense fallback={<PortfolioSkeleton />}>
          <Portfolio />
        </Suspense>
        <DesignProcess />
        <Skills />
      </main>

      <Footer />
    </div>
  );
}
