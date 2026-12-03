"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

// Shown instead of a page when loading it fails, for example when the backend is not running.
// The header and footer from the layout stay visible.
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="page-container flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="font-display text-3xl uppercase lg:text-4xl">Something went wrong</h1>
      <p className="max-w-md text-muted">
        We could not load this page. Please check your connection and try again.
      </p>
      <Button onClick={retry} className="mt-2 px-12">
        Try again
      </Button>
    </section>
  );
}
