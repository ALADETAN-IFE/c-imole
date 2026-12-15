import Image from "next/image";
import type { CaseStudySection } from "@/lib/sanity";
import { resolveImageUrl } from "@/lib/sanity";

interface CaseStudyRendererProps {
  sections: CaseStudySection[];
  accentColor: string;
}

function ToolIcon({ name }: { name: string }) {
  const lower = name.toLowerCase();
  if (lower.includes("figma")) {
    return (
      <svg viewBox="0 0 38 57" className="h-11 w-11" aria-hidden="true">
        <path fill="#1ABCFE" d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" />
        <path fill="#0ACF83" d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" />
        <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" />
        <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" />
        <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" />
      </svg>
    );
  }
  if (lower.includes("google")) {
    return (
      <svg viewBox="0 0 40 48" className="h-11 w-11" aria-hidden="true">
        <path fill="#7248B9" d="M26 0H6a6 6 0 0 0-6 6v36a6 6 0 0 0 6 6h28a6 6 0 0 0 6-6V14L26 0Z" />
        <path fill="#53328E" d="M26 0v14h14L26 0Z" />
        <circle cx="13" cy="24" r="2" fill="#FFF" />
        <rect x="17" y="22.5" width="14" height="3" rx="1.5" fill="#FFF" />
        <circle cx="13" cy="32" r="2" fill="#FFF" />
        <rect x="17" y="30.5" width="14" height="3" rx="1.5" fill="#FFF" />
      </svg>
    );
  }
  return (
    <span className="text-sm font-semibold text-text">{name}</span>
  );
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
                <div className="flex flex-col gap-4 text-[18px] leading-relaxed text-text md:text-[24px] lg:text-[28px]">
                  {section.paragraphs?.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                  {section.callout && (
                    <p className="mt-2 font-medium text-primary">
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
                  <p className="text-[18px] leading-relaxed text-text md:text-[24px] lg:text-[28px]">
                    {section.intro}
                  </p>
                )}
                <ul className="flex flex-col gap-4 pl-1">
                  {section.items?.map((item, iIdx) => (
                    <li
                      key={iIdx}
                      className="flex items-start gap-3 text-[18px] leading-relaxed text-text/85 md:text-[22px] lg:text-[26px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-3 h-[11px] w-[11px] shrink-0 rounded-full"
                        style={{ backgroundColor: accentColor }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {(section.calloutTitle || section.calloutBody) && (
                  <div className="mt-4 flex flex-col gap-3">
                    {section.calloutTitle && (
                      <h3 className="text-[22px] font-medium text-primary md:text-[28px]">
                        {section.calloutTitle}
                      </h3>
                    )}
                    {section.calloutBody && (
                      <p className="text-[18px] leading-relaxed text-text md:text-[24px]">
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
                className="flex min-h-[180px] flex-col items-center justify-center gap-8 bg-muted px-6 py-10 text-center md:min-h-[211px] md:px-12"
              >
                <h2 className="text-[28px] font-semibold text-text md:text-[35px]">
                  {section.heading}
                </h2>
                <div className="flex w-full flex-wrap items-center justify-around gap-6">
                  {section.audiences?.map((audience, aIdx) => (
                    <span
                      key={aIdx}
                      className="text-[17px] font-medium text-text md:text-[18px]"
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
                className="flex min-h-[260px] flex-col items-center justify-center gap-8 bg-muted px-6 py-10 text-center md:min-h-[304px] md:px-12"
              >
                <h2 className="text-[28px] font-semibold text-text md:text-[35px]">
                  {section.heading || "Tools"}
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                  {section.tools?.map((tool, tIdx) => {
                    const iconSrc = resolveImageUrl(
                      tool.icon ?? tool.iconUrl,
                      tool.iconUrl,
                      160,
                    );
                    return (
                      <div
                        key={tool._key || tIdx}
                        className="flex flex-col items-center gap-2"
                        title={tool.name}
                      >
                        <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-surface shadow-card md:h-[100px] md:w-[100px]">
                          {iconSrc ? (
                            <Image
                              src={iconSrc}
                              alt={tool.name}
                              width={52}
                              height={52}
                              className="h-11 w-11 object-contain md:h-13 md:w-13"
                            />
                          ) : (
                            <ToolIcon name={tool.name} />
                          )}
                        </div>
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
                className="grid grid-cols-1 items-center gap-8 bg-muted px-6 py-10 md:grid-cols-2 md:px-12 md:py-12"
              >
                <div className="flex flex-col gap-4">
                  <h2
                    className="text-[28px] font-bold md:text-[34px]"
                    style={{ color: accentColor }}
                  >
                    {section.heading}
                  </h2>
                  <p className="text-[18px] leading-relaxed text-text md:text-[22px]">
                    {section.body}
                  </p>
                </div>
                {imgSrc && (
                  <div className="relative min-h-[260px] w-full overflow-hidden">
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
              <section key={key} className="flex flex-col gap-10">
                <h2 className="text-[28px] font-bold leading-tight text-text md:text-[36px] lg:text-[40px]">
                  {section.heading || "Design Process"}
                </h2>
                <div className="mx-auto flex w-full max-w-[944px] flex-col gap-6 md:gap-12">
                  {section.steps?.map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center self-center md:self-start"
                      style={{
                        marginLeft: `min(${sIdx * 10}%, 42%)`,
                      }}
                    >
                      <div className="flex h-[60px] w-[220px] items-center justify-center rounded-[35px] bg-muted/60 px-4 sm:w-[250px] md:h-[72px] md:w-[285px]">
                        <span className="text-[20px] font-semibold text-text-dark md:text-[28px]">
                          {step}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="hidden h-[20px] w-[20px] shrink-0 rounded-full border-4 border-muted bg-primary sm:inline-block"
                      />
                      <span
                        aria-hidden="true"
                        className="hidden h-[3px] w-[100px] rounded-r bg-primary/15 sm:inline-block md:w-[160px]"
                      />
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
                  <p className="text-[18px] leading-relaxed text-text md:text-[24px] lg:text-[28px]">
                    {section.intro}
                  </p>
                )}
                <div className="mt-2 flex flex-col gap-6 md:gap-8">
                  {section.items?.map((item, iIdx) => (
                    <div key={item._key || iIdx} className="flex flex-col gap-1">
                      <h3 className="text-[22px] font-semibold text-text md:text-[28px]">
                        {item.title}
                      </h3>
                      <p className="text-[17px] leading-relaxed text-text/75 md:text-[22px]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );

          case "featureShowcaseSection":
            return (
              <section key={key} className="flex flex-col gap-12">
                <h2
                  className="text-[28px] font-bold leading-tight md:text-[36px] lg:text-[40px]"
                  style={{ color: accentColor }}
                >
                  {section.heading || "Key Features"}
                </h2>
                <div className="flex flex-col gap-14">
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
                        className="grid grid-cols-1 items-center gap-8 md:grid-cols-2"
                      >
                        <div
                          className={`flex flex-col gap-3 ${
                            reverse ? "md:order-2" : "md:order-1"
                          }`}
                        >
                          <h3 className="text-[22px] font-semibold text-text md:text-[28px]">
                            {feat.title}
                          </h3>
                          <p className="text-[17px] leading-relaxed text-text/80 md:text-[22px]">
                            {feat.description}
                          </p>
                        </div>
                        {imgSrc && (
                          <div
                            className={`relative min-h-[260px] w-full overflow-hidden md:min-h-[340px] ${
                              reverse ? "md:order-1" : "md:order-2"
                            }`}
                          >
                            <Image
                              src={imgSrc}
                              alt={feat.title}
                              fill
                              className="object-contain"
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
                  <p className="text-[18px] leading-relaxed text-text md:text-[24px]">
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
                        className="overflow-hidden bg-surface p-3 shadow-card"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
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
                  <p className="text-[16px] font-medium text-primary md:text-[20px]">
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
