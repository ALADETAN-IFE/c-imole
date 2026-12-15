import Image from "next/image";
import type { CaseStudySection } from "@/lib/sanity";
import { resolveImageUrl } from "@/lib/sanity";

interface CaseStudyRendererProps {
  sections: CaseStudySection[];
  accentColor: string;
}

export default function CaseStudyRenderer({
  sections,
  accentColor,
}: CaseStudyRendererProps) {
  if (!sections.length) return null;

  return (
    <div className="flex flex-col gap-16 md:gap-[96px]">
      {sections.map((section, idx) => {
        const key = section._key || `${section._type}-${idx}`;

        switch (section._type) {
          case "richTextSection":
            return (
              <section key={key} className="flex flex-col gap-5">
                <h2
                  className="text-[28px] font-bold leading-tight md:text-[36px] lg:text-[40px]"
                  style={{ color: accentColor }}
                >
                  {section.heading}
                </h2>
                <div className="flex flex-col gap-4 text-[18px] leading-relaxed text-text md:text-[22px] lg:text-[26px]">
                  {section.paragraphs?.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                  {section.callout && (
                    <p
                      className="mt-2 font-medium"
                      style={{ color: accentColor }}
                    >
                      {section.callout}
                    </p>
                  )}
                </div>
              </section>
            );

          case "bulletListSection":
            return (
              <section key={key} className="flex flex-col gap-6">
                <h2
                  className="text-[28px] font-bold leading-tight md:text-[36px] lg:text-[40px]"
                  style={{ color: accentColor }}
                >
                  {section.heading}
                </h2>
                {section.intro && (
                  <p className="text-[18px] leading-relaxed text-text md:text-[22px] lg:text-[26px]">
                    {section.intro}
                  </p>
                )}
                <ul className="flex flex-col gap-4 pl-1">
                  {section.items?.map((item, iIdx) => (
                    <li
                      key={iIdx}
                      className="flex items-start gap-3 text-[18px] leading-relaxed text-text md:text-[22px] lg:text-[24px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-3 h-[10px] w-[10px] shrink-0 rounded-full"
                        style={{ backgroundColor: accentColor }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {(section.calloutTitle || section.calloutBody) && (
                  <div className="mt-4 flex flex-col gap-2 rounded-lg border border-border bg-surface p-6 shadow-card">
                    {section.calloutTitle && (
                      <h3
                        className="text-[20px] font-bold md:text-[24px]"
                        style={{ color: accentColor }}
                      >
                        {section.calloutTitle}
                      </h3>
                    )}
                    {section.calloutBody && (
                      <p className="text-[18px] leading-relaxed text-text md:text-[20px]">
                        {section.calloutBody}
                      </p>
                    )}
                  </div>
                )}
              </section>
            );

          case "audienceBannerSection":
            return (
              <section
                key={key}
                className="flex flex-col items-center gap-8 rounded-md bg-muted px-6 py-10 text-center md:px-12 md:py-12"
              >
                <h2 className="text-[28px] font-semibold text-text md:text-[35px]">
                  {section.heading}
                </h2>
                <div className="flex w-full flex-wrap items-center justify-around gap-6">
                  {section.audiences?.map((audience, aIdx) => (
                    <span
                      key={aIdx}
                      className="text-[18px] font-medium text-text md:text-[20px]"
                    >
                      {audience}
                    </span>
                  ))}
                </div>
              </section>
            );

          case "toolsBannerSection":
            return (
              <section
                key={key}
                className="flex flex-col items-center gap-8 rounded-md bg-muted px-6 py-10 text-center md:px-12 md:py-12"
              >
                <h2 className="text-[28px] font-semibold text-text md:text-[35px]">
                  {section.heading || "Tools"}
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
                  {section.tools?.map((tool, tIdx) => {
                    const iconSrc = resolveImageUrl(
                      tool.icon ?? tool.iconUrl,
                      tool.iconUrl,
                      160,
                    );
                    return (
                      <div
                        key={tool._key || tIdx}
                        className="flex flex-col items-center gap-3"
                      >
                        <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-surface shadow-card md:h-[96px] md:w-[96px]">
                          {iconSrc ? (
                            <Image
                              src={iconSrc}
                              alt={tool.name}
                              width={48}
                              height={48}
                              className="h-10 w-10 object-contain md:h-12 md:w-12"
                            />
                          ) : (
                            <span
                              className="text-[15px] font-semibold md:text-[16px]"
                              style={{ color: accentColor }}
                            >
                              {tool.name}
                            </span>
                          )}
                        </div>
                        {iconSrc && (
                          <span className="text-[16px] font-medium text-text">
                            {tool.name}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );

          case "initiativeBannerSection": {
            const imgSrc = resolveImageUrl(
              section.image ?? section.imageUrl,
              section.imageUrl,
              900,
            );
            return (
              <section
                key={key}
                className="grid grid-cols-1 items-center gap-8 rounded-md bg-muted px-6 py-10 md:grid-cols-2 md:px-12 md:py-12"
              >
                <div className="flex flex-col gap-4">
                  <h2
                    className="text-[28px] font-bold md:text-[34px]"
                    style={{ color: accentColor }}
                  >
                    {section.heading}
                  </h2>
                  <p className="text-[18px] leading-relaxed text-text md:text-[20px]">
                    {section.body}
                  </p>
                </div>
                {imgSrc && (
                  <div className="relative min-h-[260px] w-full overflow-hidden rounded-lg">
                    <Image
                      src={imgSrc}
                      alt={section.heading}
                      fill
                      className="object-contain"
                    />
                  </div>
                )}
              </section>
            );
          }

          case "designProcessSection":
            return (
              <section key={key} className="flex flex-col gap-8">
                <h2
                  className="text-[28px] font-bold leading-tight md:text-[36px] lg:text-[40px]"
                  style={{ color: accentColor }}
                >
                  {section.heading || "Design Process"}
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {section.steps?.map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center gap-3 rounded-lg bg-surface px-5 py-4 shadow-card"
                    >
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[14px] font-bold text-white"
                        style={{ backgroundColor: accentColor }}
                      >
                        {sIdx + 1}
                      </span>
                      <span className="text-[18px] font-semibold text-text">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            );

          case "titledItemsSection":
            return (
              <section key={key} className="flex flex-col gap-6">
                <h2
                  className="text-[28px] font-bold leading-tight md:text-[36px] lg:text-[40px]"
                  style={{ color: accentColor }}
                >
                  {section.heading}
                </h2>
                {section.intro && (
                  <p className="text-[18px] leading-relaxed text-text md:text-[22px]">
                    {section.intro}
                  </p>
                )}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {section.items?.map((item, iIdx) => (
                    <div
                      key={item._key || iIdx}
                      className="flex flex-col gap-2 rounded-lg border border-border bg-surface p-6 shadow-card"
                    >
                      <h3 className="text-[20px] font-semibold text-text md:text-[22px]">
                        {item.title}
                      </h3>
                      <p className="text-[17px] leading-relaxed text-text-muted md:text-[18px]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );

          case "featureShowcaseSection":
            return (
              <section key={key} className="flex flex-col gap-10">
                <h2
                  className="text-[28px] font-bold leading-tight md:text-[36px] lg:text-[40px]"
                  style={{ color: accentColor }}
                >
                  {section.heading || "Key Features"}
                </h2>
                <div className="flex flex-col gap-12">
                  {section.features?.map((feat, fIdx) => {
                    const imgSrc = resolveImageUrl(
                      feat.image ?? feat.imageUrl,
                      feat.imageUrl,
                      1000,
                    );
                    const reverse = fIdx % 2 === 1;
                    return (
                      <div
                        key={feat._key || fIdx}
                        className="grid grid-cols-1 items-center gap-8 rounded-xl bg-surface p-6 shadow-card md:grid-cols-2 md:p-10"
                      >
                        <div
                          className={`flex flex-col gap-3 ${
                            reverse ? "md:order-2" : "md:order-1"
                          }`}
                        >
                          <h3 className="text-[22px] font-semibold text-text md:text-[26px]">
                            {feat.title}
                          </h3>
                          <p className="text-[17px] leading-relaxed text-text-muted md:text-[19px]">
                            {feat.description}
                          </p>
                        </div>
                        {imgSrc && (
                          <div
                            className={`relative min-h-[260px] w-full overflow-hidden rounded-lg bg-muted/30 md:min-h-[320px] ${
                              reverse ? "md:order-1" : "md:order-2"
                            }`}
                          >
                            <Image
                              src={imgSrc}
                              alt={feat.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );

          case "visualGallerySection": {
            const gridCols =
              section.layout === "grid-3"
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : section.layout === "grid-2"
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1";

            return (
              <section key={key} className="flex flex-col gap-6">
                <h2
                  className="text-[28px] font-bold leading-tight md:text-[36px] lg:text-[40px]"
                  style={{ color: accentColor }}
                >
                  {section.heading}
                </h2>
                {section.intro && (
                  <p className="text-[18px] leading-relaxed text-text md:text-[22px]">
                    {section.intro}
                  </p>
                )}
                <div className={`grid gap-6 ${gridCols}`}>
                  {section.images?.map((imgItem, iIdx) => {
                    const imgSrc = resolveImageUrl(
                      imgItem.image ?? imgItem.imageUrl,
                      imgItem.imageUrl,
                      1400,
                    );
                    if (!imgSrc) return null;
                    return (
                      <figure
                        key={imgItem._key || iIdx}
                        className="overflow-hidden rounded-xl bg-surface p-3 shadow-card"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
                          <Image
                            src={imgSrc}
                            alt={imgItem.caption || section.heading}
                            fill
                            className="object-contain"
                          />
                        </div>
                        {imgItem.caption && (
                          <figcaption className="mt-3 text-center text-[15px] text-text-muted">
                            {imgItem.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  })}
                </div>
                {section.caption && (
                  <p
                    className="text-[16px] font-medium md:text-[18px]"
                    style={{ color: accentColor }}
                  >
                    {section.caption}
                  </p>
                )}
              </section>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}
