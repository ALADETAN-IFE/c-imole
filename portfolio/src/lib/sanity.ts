import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import { cacheTag } from "next/cache";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const isSanityConfigured = Boolean(projectId && dataset);

export const sanityClient = createClient({
  projectId: projectId || "o1t4uh1y",
  dataset,
  apiVersion: "2025-01-01",
  useCdn: true,
});

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: unknown) {
  return builder.image(source as Parameters<typeof builder.image>[0]);
}

export function resolveImageUrl(
  source: unknown,
  fallbackPath?: string,
  width = 1400,
): string | undefined {
  if (typeof source === "string" && source.length > 0) {
    return source;
  }
  if (source && typeof source === "object" && isSanityConfigured) {
    try {
      return urlFor(source).width(width).auto("format").url();
    } catch {
      return fallbackPath;
    }
  }
  return fallbackPath;
}

export type HeadingVariant = "accent" | "neutral" | "custom";

export type TextColorVariant =
  | "default"
  | "muted-80"
  | "muted-70"
  | "accent"
  | "custom";

export type RichTextSection = {
  _key?: string;
  _type: "richTextSection";
  heading: string;
  headingVariant?: HeadingVariant;
  blockAlign?: "left" | "right";
  headingAlign?: "left" | "right";
  maxWidth?: number;
  paragraphs: string[];
  textColorVariant?: TextColorVariant;
  customTextColor?: string;
  emphasisParagraph?: string;
  callout?: string;
  sideListTitle?: string;
  sideListItems?: string[];
};

export type BulletListChartItem = {
  _key?: string;
  question: string;
  chartImage?: unknown;
  chartImageUrl?: string;
};

export type BulletListSection = {
  _key?: string;
  _type: "bulletListSection";
  heading: string;
  headingVariant?: HeadingVariant;
  textSize?: "default" | "compact";
  intro?: string;
  introMaxWidth?: number;
  listLead?: string;
  textColorVariant?: TextColorVariant;
  customTextColor?: string;
  items?: string[];
  chartItems?: BulletListChartItem[];
  calloutTitle?: string;
  calloutBody?: string;
};

export type AudienceBannerSection = {
  _key?: string;
  _type: "audienceBannerSection";
  heading: string;
  audiences: string[];
};

export type ToolsBannerSection = {
  _key?: string;
  _type: "toolsBannerSection";
  heading?: string;
  headingVariant?: HeadingVariant;
  customHeadingColor?: string;
  tools: {
    _key?: string;
    name: string;
    icon?: unknown;
    iconUrl?: string;
  }[];
};

export type InitiativeBannerSection = {
  _key?: string;
  _type: "initiativeBannerSection";
  heading: string;
  watermarkHeading?: string;
  body: string;
  textColorVariant?: TextColorVariant;
  customTextColor?: string;
  image?: unknown;
  imageUrl?: string;
  fullWidth?: boolean;
};

export type MilestoneCardsSection = {
  _key?: string;
  _type: "milestoneCardsSection";
  headingPrefix?: string;
  headingAccent: string;
  cards: {
    _key?: string;
    duration: string;
    label: string;
  }[];
};

export type DesignProcessSection = {
  _key?: string;
  _type: "designProcessSection";
  heading?: string;
  headingVariant?: HeadingVariant;
  textColorVariant?: TextColorVariant;
  customTextColor?: string;
  steps: string[];
};

export type TitledItemsSection = {
  _key?: string;
  _type: "titledItemsSection";
  heading: string;
  headingVariant?: HeadingVariant;
  intro?: string;
  textColorVariant?: TextColorVariant;
  customTextColor?: string;
  items: {
    _key?: string;
    title: string;
    description: string;
  }[];
};

export type FeatureShowcaseSection = {
  _key?: string;
  _type: "featureShowcaseSection";
  heading?: string;
  headingVariant?: HeadingVariant;
  layout?: "right" | "left" | "alternating";
  mockupSize?: "landscape" | "portrait";
  featureGap?: "default" | "relaxed";
  descriptionWeight?: "normal" | "semibold";
  fontFamily?: "inherit" | "system";
  titleColorVariant?: TextColorVariant;
  customTitleColor?: string;
  descriptionColorVariant?: TextColorVariant;
  customDescriptionColor?: string;
  features: {
    _key?: string;
    title: string;
    description: string;
    image?: unknown;
    imageUrl?: string;
    textVerticalAlign?: "top" | "center";
    wideMockup?: boolean;
    textMaxWidth?: number;
    framedMockup?: boolean;
    tiltDeg?: number;
    frameColor?: string;
    titleColorVariant?: TextColorVariant;
    customTitleColor?: string;
  }[];
};

export type VisualGalleryImage = {
  _key?: string;
  image?: unknown;
  imageUrl?: string;
  caption?: string;
  verticalAlign?: "top" | "center" | "bottom";
  width?: number;
  height?: number;
  maxWidth?: number;
  dimensions?: {
    width?: number;
    height?: number;
  };
};

export type VisualGallerySection = {
  _key?: string;
  _type: "visualGallerySection";
  heading: string;
  headingVariant?: HeadingVariant;
  intro?: string;
  caption?: string;
  textColorVariant?: TextColorVariant;
  customTextColor?: string;
  fullWidth?: boolean;
  noShadow?: boolean;
  relaxedSpacing?: boolean;
  layout?: "single" | "grid-2" | "grid-3";
  images: VisualGalleryImage[];
};

export type CaseStudySection =
  | RichTextSection
  | BulletListSection
  | AudienceBannerSection
  | ToolsBannerSection
  | InitiativeBannerSection
  | MilestoneCardsSection
  | DesignProcessSection
  | TitledItemsSection
  | FeatureShowcaseSection
  | VisualGallerySection;

export type SanityProject = {
  _id: string;
  title: string;
  slug: string;
  subtitle?: string;
  summary: string;
  accentColor?: string;
  secondaryColor?: string;
  bulletColor?: string;
  cardImage?: unknown;
  cardImageUrl?: string;
  heroImage?: unknown;
  heroImageUrl?: string;
  imagePosition?: "left" | "right";
  order?: number;
  sections?: CaseStudySection[];
  closingNote?: string;
  closingNoteColorVariant?: TextColorVariant;
  customClosingNoteColor?: string;
};

const PROJECTS_QUERY = `*[_type == "project"] | order(order asc, _createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  subtitle,
  summary,
  accentColor,
  cardImage,
  "cardImageUrl": cardImage.asset->url,
  imagePosition,
  order
}`;

const PROJECT_BY_SLUG_QUERY = `*[_type == "project" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  subtitle,
  summary,
  accentColor,
  secondaryColor,
  bulletColor,
  cardImage,
  "cardImageUrl": cardImage.asset->url,
  heroImage,
  "heroImageUrl": heroImage.asset->url,
  imagePosition,
  order,
  closingNote,
  sections[] {
    ...,
    _type == "toolsBannerSection" => {
      ...,
      tools[] {
        ...,
        "iconUrl": icon.asset->url
      }
    },
    _type == "initiativeBannerSection" => {
      ...,
      "imageUrl": image.asset->url
    },
    _type == "featureShowcaseSection" => {
      ...,
      features[] {
        ...,
        "imageUrl": image.asset->url
      }
    },
    _type == "visualGallerySection" => {
      ...,
      images[] {
        ...,
        "imageUrl": image.asset->url,
        "dimensions": image.asset->metadata.dimensions
      }
    }
  }
}`;

const PROJECT_SLUGS_QUERY = `*[_type == "project" && defined(slug.current)][]{ "slug": slug.current }`;

export async function getSanityProjects(): Promise<SanityProject[]> {
  "use cache";
  cacheTag("projects");

  if (!isSanityConfigured) {
    return [];
  }

  try {
    const projects = await sanityClient.fetch<SanityProject[]>(PROJECTS_QUERY);
    return Array.isArray(projects) ? projects : [];
  } catch (error) {
    console.warn("Sanity projects unavailable, using fallback data:", error);
    return [];
  }
}

export async function getSanityProjectBySlug(
  slug: string,
): Promise<SanityProject | null> {
  "use cache";
  cacheTag("projects", `project-${slug}`);

  if (!isSanityConfigured) {
    return null;
  }

  try {
    const project = await sanityClient.fetch<SanityProject | null>(
      PROJECT_BY_SLUG_QUERY,
      { slug },
    );
    return project ?? null;
  } catch (error) {
    console.warn(`Sanity project "${slug}" unavailable, using fallback data:`, error);
    return null;
  }
}

export async function getSanityProjectSlugs(): Promise<string[]> {
  "use cache";
  cacheTag("projects");

  if (!isSanityConfigured) {
    return [];
  }

  try {
    const rows = await sanityClient.fetch<{ slug: string }[]>(PROJECT_SLUGS_QUERY);
    return Array.isArray(rows) ? rows.map((r) => r.slug).filter(Boolean) : [];
  } catch {
    return [];
  }
}
