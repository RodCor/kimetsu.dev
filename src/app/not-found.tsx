import { ArrowLeft, BookOpen } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center px-6 py-16">
      <p className="font-mono text-sm font-semibold text-fd-primary">
        404 · Kimetsu
      </p>
      <h1 className="mt-4 font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
        This page isn’t here.
      </h1>
      <p className="mt-4 leading-7 text-fd-muted-foreground">
        The link may be out of date, or the page may have moved. Start with the
        documentation to find installation steps, memory guides, and Kimetsu
        Network.
      </p>
      <nav aria-label="Page recovery" className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/docs"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-fd-primary px-4 py-3 text-sm font-medium text-fd-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fd-primary"
        >
          <BookOpen aria-hidden className="size-4" /> Browse documentation
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-fd-border px-4 py-3 text-sm font-medium hover:bg-fd-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fd-primary"
        >
          <ArrowLeft aria-hidden className="size-4" /> Back to home
        </Link>
      </nav>
    </main>
  );
}
