"use client";

import Link from "next/link";
import { useEffect } from "react";
import { buttonClass } from "@/components/ui";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-navy-50">
      <div className="container-page py-20 text-center sm:py-28">
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl">Something went wrong</h1>
        <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-ink-muted">
          This page could not be displayed. Please try again. If the problem continues, you can still reach us from the
          contact page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className={buttonClass("primary", "lg")}>
            Try again
          </button>
          <Link href="/contact" className={buttonClass("secondary", "lg")}>
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
