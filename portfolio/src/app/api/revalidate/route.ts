import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const providedSecret =
    req.headers.get("x-sanity-secret") ?? req.nextUrl.searchParams.get("secret");

  if (secret && providedSecret !== secret) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  let slug: string | undefined;
  try {
    const body = await req.json();
    if (typeof body?.slug === "string") {
      slug = body.slug;
    } else if (typeof body?.slug?.current === "string") {
      slug = body.slug.current;
    }
  } catch {
    // Empty or non-JSON webhook body is valid
  }

  revalidateTag("projects", "max");
  if (slug) {
    revalidateTag(`project-${slug}`, "max");
    revalidatePath(`/projects/${slug}`);
  }
  revalidatePath("/");
  revalidatePath("/projects/[slug]", "page");

  return NextResponse.json({
    revalidated: true,
    slug: slug ?? null,
    now: Date.now(),
  });
}
