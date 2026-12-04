import PortfolioTop from "./PortfolioTop";

const SKELETON_ITEMS = [0, 1];

export default function PortfolioSkeleton() {
  return (
    <div className="flex flex-col gap-10.25" aria-busy="true" aria-label="Loading projects">
      <PortfolioTop />
      <div className="flex flex-col gap-6.75 w-full">
        {SKELETON_ITEMS.map((index) => (
          <div
            key={index}
            className="flex bg-project-bg rounded-[5px] max-sm:px-2.5 justify-center items-center w-full py-7 border border-gray-100/80 shadow-sm"
          >
            <div
              className={`flex h-full w-94/100 gap-12.5 max-md:items-center animate-pulse ${
                index % 2 === 1
                  ? "flex-col-reverse md:flex-row-reverse justify-between"
                  : "flex-col md:flex-row justify-start"
              }`}
            >
              <div className="md:w-1/2 w-full aspect-[556/384] rounded bg-gray-200" />
              <div className="flex flex-col gap-6.25 md:max-w-104 w-full">
                <div className="flex flex-col gap-3.25">
                  <div className="flex flex-col gap-2">
                    <div className="h-4 w-32 rounded bg-primary/25" />
                    <div className="h-8 w-56 rounded bg-gray-200" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="h-4 w-full rounded bg-gray-200" />
                    <div className="h-4 w-11/12 rounded bg-gray-200" />
                    <div className="h-4 w-4/5 rounded bg-gray-200" />
                  </div>
                </div>
                <div className="flex flex-col gap-2.5">
                  <div className="h-4 w-24 rounded bg-gray-200" />
                  <div className="flex gap-8.75">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-full bg-gray-200" />
                      <div className="h-4 w-14 rounded bg-gray-200" />
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-full bg-gray-200" />
                      <div className="h-4 w-14 rounded bg-gray-200" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
