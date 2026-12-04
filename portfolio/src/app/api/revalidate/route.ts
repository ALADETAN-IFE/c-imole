import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const providedSecret =
    req.headers.get("x-sanity-secret") ?? req.nextUrl.searchParams.get("secret");

  if (secret && providedSecret !== secret) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  revalidateTag("projects", "max");
  revalidatePath("/");

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
