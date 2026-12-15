const SKELETON_ITEMS = [0, 1];

export default function PortfolioSkeleton() {
  return (
    <section
      id="projects"
      aria-busy="true"
      aria-label="Loading projects"
      className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[50px] px-6 sm:px-8 md:gap-[80px] md:px-12 lg:px-section-x"
    >
      <div className="flex flex-col items-center justify-center gap-[4px]">
        <h2 className="text-center text-[35px] font-semibold leading-normal text-text">
          Projects
        </h2>
        <div className="h-[4px] w-[100px] rounded-xs bg-primary" />
      </div>

      <div className="flex w-full max-w-[992px] flex-col gap-12 md:gap-16 lg:gap-[80px]">
        {SKELETON_ITEMS.map((index) => (
          <div
            key={index}
            className="grid w-full animate-pulse grid-cols-1 overflow-hidden rounded-xl bg-surface shadow-card md:min-h-[420px] md:grid-cols-2 lg:min-h-[524px]"
          >
            <div
              className={`flex flex-col justify-center gap-4 px-6 py-8 sm:px-8 md:py-10 lg:px-[36px] lg:py-12 ${
                index % 2 === 1 ? "md:order-2 lg:pl-[45px]" : "md:order-1"
              }`}
            >
              <div className="h-9 w-48 rounded bg-muted" />
              <div className="h-4 w-full rounded bg-muted" />
              <div className="h-4 w-11/12 rounded bg-muted" />
              <div className="h-4 w-3/4 rounded bg-muted" />
              <div className="mt-4 h-[35px] w-[138px] rounded-xl bg-muted" />
            </div>
            <div
              className={`min-h-[280px] w-full bg-muted/60 md:min-h-[420px] lg:min-h-[524px] ${
                index % 2 === 1 ? "md:order-1" : "md:order-2"
              }`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
