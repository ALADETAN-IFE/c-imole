import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import { cacheTag } from "next/cache";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion: "2025-01-01",
  useCdn: true,
});

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: unknown) {
  return builder.image(source as Parameters<typeof builder.image>[0]);
}

export type SanityCustomTool = {
  name: string;
  iconUrl?: string;
};

export type SanityProject = {
  _id: string;
  title: string;
  category: string;
  projectUrl?: string;
  description: string;
  image?: unknown;
  imageUrl?: string;
  toolsUsed?: string[];
  customTools?: SanityCustomTool[];
};

const PROJECTS_QUERY = `*[_type == "project"] | order(order asc, _createdAt desc) {
  _id,
  title,
  category,
  projectUrl,
  description,
  image,
  "imageUrl": image.asset->url,
  toolsUsed,
  customTools[] {
    name,
    "iconUrl": icon.asset->url
  }
}`;

export async function getSanityProjects(): Promise<SanityProject[]> {
  "use cache";
  cacheTag("projects");

  try {
    const projects = await sanityClient.fetch<SanityProject[]>(PROJECTS_QUERY);
    return Array.isArray(projects) ? projects : [];
  } catch (error) {
    console.error("Failed to fetch projects from Sanity:", error);
    return [];
  }
}
