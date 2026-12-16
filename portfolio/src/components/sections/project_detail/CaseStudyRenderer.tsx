import Image from "next/image";
import type { CaseStudySection, HeadingVariant } from "@/lib/sanity";
import { resolveImageUrl } from "@/lib/sanity";

interface CaseStudyRendererProps {
  sections: CaseStudySection[];
  accentColor: string;
  secondaryColor?: string;
  bulletColor?: string;
}

const SECTION_GUTTER =
  "mx-auto w-full max-w-[1440px] px-6 sm:px-8 md:px-12 lg:px-section-x";

function withAlpha(hex: string, alphaHex: string): string {
  const clean = hex.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(clean)) {
    return `${clean}${alphaHex}`;
  }
  return clean;
}

function getHeadingColor(
  variant: HeadingVariant | undefined,
  accentColor: string,
): string {
  return variant === "neutral" ? "#172426" : accentColor;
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
  return <span className="text-sm font-semibold text-text">{name}</span>;
}

export default function CaseStudyRenderer({
  sections,
  accentColor,
  secondaryColor,
  bulletColor,
}: CaseStudyRendererProps) {
  if (!sections.length) return null;

  const calloutAccent = secondaryColor || accentColor;
  const dotColor = bulletColor || secondaryColor || accentColor;
  const processDotBg = withAlpha(calloutAccent, "66");
  const processLineBg = withAlpha(calloutAccent, "1A");

  return (
    <div className="flex flex-col gap-16 md:gap-[104px]">
      {sections.map((section, idx) => {
        const key = section._key || `${section._type}-${idx}`;

        switch (section._type) {
          case "richTextSection": {
            const headingColor = getHeadingColor(
              section.headingVariant,
              accentColor,
            );
            return (
              <section key={key} className={SECTION_GUTTER}>
                <div className="flex flex-col gap-5 md:gap-[30px]">
                  <h2
                    className="text-[28px] font-bold leading-[1.2] md:text-[36px] lg:text-[40px]"
                    style={{ color: headingColor }}
                  >
                    {section.heading}
                  </h2>
                  <div className="flex flex-col gap-0 text-[18px] leading-[1.28] text-text md:text-[24px] lg:text-[30px]">
                    {section.paragraphs?.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                    {section.callout && (
                      <p
                        className="mt-2 font-medium leading-[1.28]"
                        style={{ color: calloutAccent }}
                      >
                        {section.callout}
                      </p>
                    )}
                  </div>
                </div>
              </section>
            );
          }

          case "bulletListSection": {
            const headingColor = getHeadingColor(
              section.headingVariant,
              accentColor,
            );
            const isCompact = section.textSize === "compact";
            const introLines = section.intro
              ? section.intro.split("\n").filter((line) => line.length > 0)
              : [];

            return (
              <section key={key} className={SECTION_GUTTER}>
                <div className="flex flex-col">
                  <h2
                    className="text-[28px] font-bold leading-[1.2] md:text-[36px] lg:text-[40px]"
                    style={{ color: headingColor }}
                  >
                    {section.heading}
                  </h2>

                  {introLines.length > 0 && (
                    <div
                      className={`mt-5 flex flex-col gap-0 leading-[1.28] text-text md:mt-[30px] ${
                        isCompact
                          ? "text-[16px] md:text-[20px] lg:text-[22px]"
                          : "text-[18px] md:text-[24px] lg:text-[30px]"
                      }`}
                    >
                      {introLines.map((line, lIdx) => (
                        <p key={lIdx}>{line}</p>
                      ))}
                    </div>
                  )}

                  {section.listLead && (
                    <p
                      className={`mt-6 leading-[1.28] text-text md:mt-[41px] ${
                        isCompact
                          ? "text-[16px] md:text-[20px] lg:text-[22px]"
                          : "text-[18px] md:text-[22px] lg:text-[26px]"
                      }`}
                    >
                      {section.listLead}
                    </p>
                  )}

                  <ul
                    className={`flex flex-col gap-[15px] ${
                      section.listLead
                        ? "mt-4 md:mt-[24px]"
                        : introLines.length > 0
                          ? "mt-6 md:mt-[41px]"
                          : "mt-5 md:mt-[30px]"
                    }`}
                  >
                    {section.items?.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className={`flex items-start gap-2 leading-[1.28] ${
                          isCompact
                            ? "text-[16px] text-text/70 md:text-[20px] lg:text-[22px]"
                            : "text-[17px] text-text md:text-[22px] lg:text-[28px]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.38em] h-[11px] w-[11px] shrink-0 rounded-full md:h-[13px] md:w-[13px]"
                          style={{ backgroundColor: dotColor }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {(section.calloutTitle || section.calloutBody) && (
                    <div className="mt-8 flex flex-col gap-3 md:mt-[52px] md:gap-[20px]">
                      {section.calloutTitle && (
                        <h3
                          className="text-[22px] font-medium leading-[1.2] md:text-[28px] lg:text-[30px]"
                          style={{ color: calloutAccent }}
                        >
                          {section.calloutTitle}
                        </h3>
                      )}
                      {section.calloutBody && (
                        <p className="text-[18px] leading-[1.28] text-text md:text-[22px] lg:text-[26px]">
                          {section.calloutBody}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </section>
            );
          }

          case "audienceBannerSection":
            return (
              <section key={key} className={SECTION_GUTTER}>
                <div className="flex min-h-[180px] flex-col items-center bg-muted px-6 py-9 text-center md:min-h-[211px] md:px-[37px] md:pt-[41px] md:pb-[40px]">
                  <h2 className="text-[28px] font-semibold leading-[1.2] text-text md:text-[35px]">
                    {section.heading}
                  </h2>
                  <div className="mt-8 flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-between md:mt-[66px]">
                    {section.audiences?.map((audience, aIdx) => (
                      <span
                        key={aIdx}
                        className="text-[17px] font-medium leading-[1.2] text-text md:text-[18px]"
                      >
                        {audience}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            );

          case "toolsBannerSection": {
            const headingColor = getHeadingColor(
              section.headingVariant ?? "neutral",
              accentColor,
            );
            return (
              <section key={key} className={SECTION_GUTTER}>
                <div className="flex min-h-[260px] flex-col items-center justify-center gap-8 bg-muted px-6 py-10 text-center md:min-h-[304px] md:gap-[44px] md:px-12 md:py-[45px]">
                  <h2
                    className="text-[28px] font-semibold leading-[1.2] md:text-[35px]"
                    style={{ color: headingColor }}
                  >
                    {section.heading || "Tools"}
                  </h2>
                  <div className="flex flex-wrap items-center justify-center gap-8 md:gap-10">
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
                </div>
              </section>
            );
          }

          case "initiativeBannerSection": {
            const imgSrc = resolveImageUrl(
              section.image ?? section.imageUrl,
              section.imageUrl,
              900,
            );
            return (
              <section key={key} className={SECTION_GUTTER}>
                <div className="grid grid-cols-1 items-center gap-8 bg-muted px-6 py-10 md:grid-cols-2 md:px-12 md:py-12">
                  <div className="flex flex-col gap-4">
                    <h2
                      className="text-[28px] font-bold leading-[1.2] md:text-[34px]"
                      style={{ color: accentColor }}
                    >
                      {section.heading}
                    </h2>
                    <p className="text-[18px] leading-[1.28] text-text md:text-[22px]">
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
                </div>
              </section>
            );
          }

          case "designProcessSection": {
            const headingColor = getHeadingColor(
              section.headingVariant ?? "neutral",
              accentColor,
            );
            return (
              <section key={key} className={SECTION_GUTTER}>
                <div className="flex flex-col gap-10 md:gap-[56px]">
                  <h2
                    className="text-[28px] font-bold leading-[1.2] md:text-[36px] lg:text-[40px]"
                    style={{ color: headingColor }}
                  >
                    {section.heading || "Design Process"}
                  </h2>
                  <div className="mx-auto flex w-full max-w-[944px] flex-col gap-6 md:gap-[64px] lg:gap-[96px]">
                    {section.steps?.map((step, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center self-center md:self-start"
                        style={{
                          marginLeft: `min(${sIdx * 11}%, 48%)`,
                        }}
                      >
                        <div className="flex h-[60px] w-[220px] items-center justify-center rounded-[35px] bg-muted/50 px-4 sm:w-[250px] md:h-[72px] md:w-[285px]">
                          <span className="text-[20px] font-semibold text-text-dark md:text-[28px]">
                            {step}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className="hidden h-[20px] w-[20px] shrink-0 rounded-full sm:inline-block"
                          style={{ backgroundColor: processDotBg }}
                        />
                        <span
                          aria-hidden="true"
                          className="hidden h-[3px] w-[100px] rounded-r-[3px] sm:inline-block md:w-[183px]"
                          style={{ backgroundColor: processLineBg }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          case "titledItemsSection": {
            const headingColor = getHeadingColor(
              section.headingVariant,
              accentColor,
            );
            return (
              <section key={key} className={SECTION_GUTTER}>
                <div className="flex flex-col gap-5 md:gap-[30px]">
                  <h2
                    className="text-[28px] font-bold leading-[1.2] md:text-[36px] lg:text-[40px]"
                    style={{ color: headingColor }}
                  >
                    {section.heading}
                  </h2>
                  {section.intro && (
                    <p className="text-[18px] leading-[1.28] text-text md:text-[24px] lg:text-[30px]">
                      {section.intro}
                    </p>
                  )}
                  <div className="mt-2 flex flex-col gap-6 md:mt-[12px] md:gap-[28px]">
                    {section.items?.map((item, iIdx) => (
                      <div
                        key={item._key || iIdx}
                        className="flex flex-col gap-1"
                      >
                        <h3 className="text-[22px] font-semibold leading-[1.2] text-text md:text-[30px]">
                          {item.title}
                        </h3>
                        <p className="text-[17px] leading-[1.28] text-text/75 md:text-[22px] lg:text-[25px]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          case "featureShowcaseSection": {
            const headingColor = getHeadingColor(
              section.headingVariant,
              accentColor,
            );
            return (
              <section key={key} className={SECTION_GUTTER}>
                <div className="flex flex-col gap-10 md:gap-[50px]">
                  <h2
                    className="text-[28px] font-bold leading-[1.2] md:text-[36px] lg:text-[40px]"
                    style={{ color: headingColor }}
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
                            <h3 className="text-[22px] font-semibold leading-[1.2] text-text md:text-[28px]">
                              {feat.title}
                            </h3>
                            <p className="text-[17px] leading-[1.28] text-text/80 md:text-[22px]">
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
                </div>
              </section>
            );
          }

          case "visualGallerySection": {
            const headingColor = getHeadingColor(
              section.headingVariant,
              accentColor,
            );
            const hasMixedTallCenter =
              section.layout === "grid-3" &&
              section.images?.length === 3 &&
              (() => {
                const center = section.images[1];
                const cw = center.dimensions?.width ?? center.width;
                const ch = center.dimensions?.height ?? center.height;
                return Boolean(cw && ch && ch > cw * 1.8);
              })();

            const gridClass =
              section.layout === "grid-3"
                ? hasMixedTallCenter
                  ? "grid-cols-1 items-start gap-8 md:grid-cols-[447fr_282fr_442fr] md:gap-[36px]"
                  : "grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-3"
                : section.layout === "grid-2"
                  ? "grid-cols-1 items-start gap-8 md:grid-cols-2"
                  : "grid-cols-1";

            return (
              <section key={key} className="flex flex-col gap-6 md:gap-[44px]">
                <div className={SECTION_GUTTER}>
                  <div className="flex flex-col gap-5 md:gap-[30px]">
                    <h2
                      className="text-[28px] font-bold leading-[1.2] md:text-[36px] lg:text-[40px]"
                      style={{ color: headingColor }}
                    >
                      {section.heading}
                    </h2>
                    {section.intro && (
                      <p className="text-[18px] leading-[1.28] text-text md:text-[24px] lg:text-[30px]">
                        {section.intro}
                      </p>
                    )}
                  </div>
                </div>

                <div
                  className={
                    section.fullWidth
                      ? "mx-auto w-full max-w-[1440px]"
                      : SECTION_GUTTER
                  }
                >
                  <div className={`grid ${gridClass}`}>
                    {section.images?.map((imgItem, iIdx) => {
                      const imgSrc = resolveImageUrl(
                        imgItem.image ?? imgItem.imageUrl,
                        imgItem.imageUrl,
                        1440,
                      );
                      if (!imgSrc) return null;

                      const w =
                        imgItem.dimensions?.width ?? imgItem.width ?? 1440;
                      const h =
                        imgItem.dimensions?.height ?? imgItem.height ?? 1000;

                      return (
                        <figure key={imgItem._key || iIdx} className="w-full">
                          <Image
                            src={imgSrc}
                            alt={imgItem.caption || section.heading}
                            width={w}
                            height={h}
                            sizes={
                              section.fullWidth
                                ? "(max-width: 1440px) 100vw, 1440px"
                                : section.layout === "grid-3"
                                  ? "(max-width: 768px) 100vw, 450px"
                                  : "(max-width: 768px) 100vw, 1232px"
                            }
                            className={`block h-auto w-full ${
                              section.fullWidth
                                ? ""
                                : "shadow-[0px_0px_10px_5px_rgba(55,55,55,0.12)]"
                            }`}
                          />
                          {imgItem.caption && (
                            <figcaption className="mt-3 text-center text-[15px] text-text-muted">
                              {imgItem.caption}
                            </figcaption>
                          )}
                        </figure>
                      );
                    })}
                  </div>
                </div>

                {section.caption && (
                  <div className={SECTION_GUTTER}>
                    <p
                      className="text-[16px] font-medium leading-[1.3] md:text-[20px]"
                      style={{ color: calloutAccent }}
                    >
                      {section.caption}
                    </p>
                  </div>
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
