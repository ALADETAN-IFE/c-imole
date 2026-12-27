import Link from "next/link";
import { ArrowLeft, FileX2 } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text">
      <header className="mx-auto w-full max-w-[1440px] px-6 pt-8 sm:px-8 md:px-12 md:pt-12 lg:px-section-x">
        <Link
          href="/#projects"
          aria-label="Back to projects"
          className="inline-flex items-center gap-2 rounded-md p-2 text-text transition-colors hover:bg-surface hover:text-primary"
        >
          <ArrowLeft className="h-6 w-6" aria-hidden="true" />
          <span className="text-sm font-medium">Back to Projects</span>
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg rounded-xl border border-border bg-surface p-8 text-center shadow-card sm:p-12">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/15 text-secondary">
            <FileX2 className="h-7 w-7" aria-hidden="true" />
          </div>

          <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">
            Case Study Unavailable
          </p>
          <h1 className="mt-2 font-display text-3xl text-text sm:text-4xl">
            Project Not Found
          </h1>
          <p className="mt-3 text-base leading-relaxed text-text-muted">
            We couldn&apos;t find that case study. It may have been unpublished,
            renamed, or removed from the portfolio.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/#projects"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover sm:w-auto"
            >
              Browse All Projects
            </Link>
            <Link
              href="/"
              className="inline-flex h-11 w-full items-center justify-center rounded-md border border-border bg-surface px-6 text-sm font-semibold text-text transition-colors hover:bg-muted/50 sm:w-auto"
            >
              Go Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
