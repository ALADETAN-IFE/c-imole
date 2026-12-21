import Image from "next/image";
import type {
  CaseStudySection,
  HeadingVariant,
  TextColorVariant,
} from "@/lib/sanity";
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
  customColor?: string,
): string {
  if (variant === "custom" && customColor) return customColor;
  return variant === "neutral" ? "#172426" : accentColor;
}

export function resolveTextColor(
  variant: TextColorVariant | undefined,
  accentColor: string,
  customColor?: string,
  fallback = "#172426",
): string {
  switch (variant) {
    case "muted-80":
      return "#172426cc";
    case "muted-70":
      return "#172426b3";
    case "accent":
      return accentColor;
    case "custom":
      return customColor || fallback;
    case "default":
    default:
      return fallback;
  }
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
    <div className="flex flex-col gap-12 md:gap-[80px]">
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
                <div className="flex flex-col gap-4 md:gap-[24px]">
                  <h2
                    className="text-[24px] font-bold leading-[1.2] md:text-[28px] lg:text-[32px]"
                    style={{ color: headingColor }}
                  >
                    {section.heading}
                  </h2>
                  <div
                    className="flex flex-col gap-0 text-[16px] leading-[1.35] md:text-[18px] lg:text-[20px]"
                    style={{
                      color: resolveTextColor(
                        section.textColorVariant,
                        accentColor,
                        section.customTextColor,
                      ),
                    }}
                  >
                    {section.paragraphs?.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                    {section.emphasisParagraph && (
                      <p className="mt-2 font-medium leading-[1.35] text-text">
                        {section.emphasisParagraph}
                      </p>
                    )}
                    {section.callout && (
                      <p
                        className="mt-2 font-medium leading-[1.35]"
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
                    className="text-[24px] font-bold leading-[1.2] md:text-[28px] lg:text-[32px]"
                    style={{ color: headingColor }}
                  >
                    {section.heading}
                  </h2>

                  {introLines.length > 0 && (
                    <div
                      className={`mt-4 flex flex-col gap-0 leading-[1.35] md:mt-[24px] ${
                        isCompact
                          ? "text-[15px] md:text-[17px] lg:text-[18px]"
                          : "text-[16px] md:text-[18px] lg:text-[20px]"
                      }`}
                      style={{
                        color: resolveTextColor(
                          section.textColorVariant,
                          accentColor,
                          section.customTextColor,
                        ),
                      }}
                    >
                      {introLines.map((line, lIdx) => (
                        <p key={lIdx}>{line}</p>
                      ))}
                    </div>
                  )}

                  {section.listLead && (
                    <p
                      className={`mt-5 leading-[1.35] md:mt-[32px] ${
                        isCompact
                          ? "text-[15px] md:text-[17px] lg:text-[18px]"
                          : "text-[16px] md:text-[18px] lg:text-[20px]"
                      }`}
                      style={{
                        color: resolveTextColor(
                          section.textColorVariant,
                          accentColor,
                          section.customTextColor,
                        ),
                      }}
                    >
                      {section.listLead}
                    </p>
                  )}

                  <ul
                    className={`flex flex-col gap-[12px] ${
                      section.listLead
                        ? "mt-4 md:mt-[20px]"
                        : introLines.length > 0
                          ? "mt-5 md:mt-[32px]"
                          : "mt-4 md:mt-[24px]"
                    }`}
                  >
                    {section.items?.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className={`flex items-start gap-2.5 leading-[1.35] ${
                          isCompact
                            ? "text-[15px] md:text-[17px] lg:text-[18px]"
                            : "text-[16px] md:text-[18px] lg:text-[20px]"
                        }`}
                        style={{
                          color: resolveTextColor(
                            section.textColorVariant,
                            accentColor,
                            section.customTextColor,
                            isCompact ? "#172426b3" : "#172426",
                          ),
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.42em] h-[9px] w-[9px] shrink-0 rounded-full md:h-[10px] md:w-[10px]"
                          style={{ backgroundColor: dotColor }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {(section.calloutTitle || section.calloutBody) && (
                    <div className="mt-6 flex flex-col gap-2.5 md:mt-[40px] md:gap-[16px]">
                      {section.calloutTitle && (
                        <h3
                          className="text-[20px] font-medium leading-[1.2] md:text-[22px] lg:text-[24px]"
                          style={{ color: calloutAccent }}
                        >
                          {section.calloutTitle}
                        </h3>
                      )}
                      {section.calloutBody && (
                        <p className="text-[16px] leading-[1.35] text-text md:text-[18px] lg:text-[20px]">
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
                <div className="flex min-h-[168px] flex-col items-center bg-muted px-6 py-8 text-center md:min-h-[196px] md:px-[37px] md:pt-[36px] md:pb-[36px]">
                  <h2 className="text-[24px] font-semibold leading-[1.2] text-text md:text-[30px]">
                    {section.heading}
                  </h2>
                  <div className="mt-7 flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-between md:mt-[56px]">
                    {section.audiences?.map((audience, aIdx) => (
                      <span
                        key={aIdx}
                        className="text-[15px] font-medium leading-[1.2] text-text md:text-[16px]"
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
              section.customHeadingColor && !section.headingVariant
                ? "custom"
                : (section.headingVariant ?? "neutral"),
              accentColor,
              section.customHeadingColor,
            );
            return (
              <section key={key} className={SECTION_GUTTER}>
                <div className="flex min-h-[240px] flex-col items-center justify-center gap-7 bg-muted px-6 py-9 text-center md:min-h-[280px] md:gap-[40px] md:px-12 md:py-[40px]">
                  <h2
                    className="text-[24px] font-semibold leading-[1.2] md:text-[30px]"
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
                      className="text-[24px] font-bold leading-[1.2] md:text-[28px]"
                      style={{ color: accentColor }}
                    >
                      {section.heading}
                    </h2>
                    <p className="text-[16px] leading-[1.35] text-text md:text-[18px]">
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
                <div className="flex flex-col gap-8 md:gap-[48px]">
                  <h2
                    className="text-[24px] font-bold leading-[1.2] md:text-[28px] lg:text-[32px]"
                    style={{ color: headingColor }}
                  >
                    {section.heading || "Design Process"}
                  </h2>
                  <div className="mx-auto flex w-full max-w-[944px] flex-col gap-6 md:gap-[56px] lg:gap-[84px]">
                    {section.steps?.map((step, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center self-center md:self-start"
                        style={{
                          marginLeft: `min(${sIdx * 11}%, 48%)`,
                        }}
                      >
                        <div className="flex h-[54px] w-[200px] items-center justify-center rounded-[35px] bg-muted/50 px-4 sm:w-[220px] md:h-[64px] md:w-[250px]">
                          <span
                            className="text-[18px] font-semibold md:text-[22px]"
                            style={{
                              color: resolveTextColor(
                                section.textColorVariant,
                                accentColor,
                                section.customTextColor,
                                "#322c2b",
                              ),
                            }}
                          >
                            {step}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className="hidden h-[18px] w-[18px] shrink-0 rounded-full sm:inline-block"
                          style={{ backgroundColor: processDotBg }}
                        />
                        <span
                          aria-hidden="true"
                          className="hidden h-[3px] w-[100px] rounded-r-[3px] sm:inline-block md:w-[175px]"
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
                <div className="flex flex-col gap-4 md:gap-[24px]">
                  <h2
                    className="text-[24px] font-bold leading-[1.2] md:text-[28px] lg:text-[32px]"
                    style={{ color: headingColor }}
                  >
                    {section.heading}
                  </h2>
                  {section.intro && (
                    <p
                      className="text-[16px] leading-[1.35] md:text-[18px] lg:text-[20px]"
                      style={{
                        color: resolveTextColor(
                          section.textColorVariant,
                          accentColor,
                          section.customTextColor,
                        ),
                      }}
                    >
                      {section.intro}
                    </p>
                  )}
                  <div className="mt-2 flex flex-col gap-5 md:mt-[8px] md:gap-[24px]">
                    {section.items?.map((item, iIdx) => (
                      <div
                        key={item._key || iIdx}
                        className="flex flex-col gap-1"
                      >
                        <h3
                          className="text-[20px] font-semibold leading-[1.2] md:text-[24px]"
                          style={{
                            color: resolveTextColor(
                              section.textColorVariant,
                              accentColor,
                              section.customTextColor,
                            ),
                          }}
                        >
                          {item.title}
                        </h3>
                        <p
                          className="text-[16px] leading-[1.35] md:text-[18px]"
                          style={{
                            color: resolveTextColor(
                              section.textColorVariant,
                              accentColor,
                              section.customTextColor,
                              "#172426bf",
                            ),
                          }}
                        >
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
            const titleColor = resolveTextColor(
              section.titleColorVariant,
              accentColor,
              section.customTitleColor,
            );
            const descriptionColor = resolveTextColor(
              section.descriptionColorVariant,
              accentColor,
              section.customDescriptionColor,
            );
            return (
              <section key={key} className={SECTION_GUTTER}>
                <div className="flex flex-col gap-8 md:gap-[44px]">
                  <h2
                    className="text-[24px] font-bold leading-[1.2] md:text-[28px] lg:text-[32px]"
                    style={{ color: headingColor }}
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
                      const layoutMode = section.layout ?? "right";
                      const reverse =
                        layoutMode === "left"
                          ? true
                          : layoutMode === "alternating"
                            ? fIdx % 2 === 1
                            : false;
                      return (
                        <div
                          key={feat._key || fIdx}
                          className={`grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 ${
                            reverse
                              ? "lg:grid-cols-[500px_1fr]"
                              : "lg:grid-cols-[1fr_500px]"
                          }`}
                        >
                          <div
                            className={`flex flex-col gap-3 max-w-[623px] ${
                              reverse ? "md:order-2" : "md:order-1"
                            }`}
                          >
                            <h3
                              className="text-[20px] font-semibold leading-[1.2] md:text-[24px]"
                              style={{ color: titleColor }}
                            >
                              {feat.title}
                            </h3>
                            <p
                              className="text-[16px] leading-[1.35] md:text-[18px]"
                              style={{ color: descriptionColor }}
                            >
                              {feat.description}
                            </p>
                          </div>
                          {imgSrc && (
                            <div
                              className={`relative min-h-[260px] w-full overflow-hidden md:min-h-[320px] ${
                                reverse ? "md:order-1" : "md:order-2"
                              }`}
                            >
                              <Image
                                src={imgSrc}
                                alt={feat.title}
                                fill
                                sizes="(max-width: 1024px) 100vw, 500px"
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
                  ? "grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-x-[56px] md:gap-y-[84px]"
                  : "grid-cols-1";

            return (
              <section key={key} className="flex flex-col gap-6 md:gap-[36px]">
                <div className={SECTION_GUTTER}>
                  <div className="flex flex-col gap-4 md:gap-[24px]">
                    <h2
                      className="text-[24px] font-bold leading-[1.2] md:text-[28px] lg:text-[32px]"
                      style={{ color: headingColor }}
                    >
                      {section.heading}
                    </h2>
                    {section.intro && (
                      <p
                        className="text-[16px] leading-[1.35] md:text-[18px] lg:text-[20px]"
                        style={{
                          color: resolveTextColor(
                            section.textColorVariant,
                            accentColor,
                            section.customTextColor,
                          ),
                        }}
                      >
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

                      const alignClass =
                        section.layout === "grid-2"
                          ? imgItem.verticalAlign === "center"
                            ? "md:self-center"
                            : imgItem.verticalAlign === "bottom"
                              ? "md:self-end"
                              : "md:self-start"
                          : "";

                      return (
                        <figure
                          key={imgItem._key || iIdx}
                          className={
                            section.layout === "grid-2"
                              ? `mx-auto w-full ${alignClass}`
                              : "w-full"
                          }
                          style={
                            section.layout === "grid-2"
                              ? { maxWidth: `${w}px` }
                              : undefined
                          }
                        >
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
                            <figcaption className="mt-3 text-center text-[14px] text-text-muted">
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
                      className="text-[15px] font-medium leading-[1.35] md:text-[17px]"
                      style={{
                        color: resolveTextColor(
                          section.textColorVariant,
                          accentColor,
                          section.customTextColor,
                          calloutAccent,
                        ),
                      }}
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
