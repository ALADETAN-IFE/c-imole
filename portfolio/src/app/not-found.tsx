import Link from "next/link";
import { ArrowLeft, FolderSearch } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-16 text-text">
      <div className="w-full max-w-lg rounded-xl border border-border bg-surface p-8 text-center shadow-card sm:p-12">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <FolderSearch className="h-7 w-7" aria-hidden="true" />
        </div>

        <p className="text-sm font-semibold tracking-[0.2em] text-secondary uppercase">
          404 Error
        </p>
        <h1 className="mt-2 font-display text-3xl text-text sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-text-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/#projects"
            className="inline-flex h-11 w-full items-center justify-center rounded-md border border-border bg-surface px-6 text-sm font-semibold text-text transition-colors hover:bg-muted/50 sm:w-auto"
          >
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
