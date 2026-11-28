"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto grid min-h-dvh max-w-5xl content-center gap-4 px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Something went wrong.</h1>
      <button type="button" onClick={retry} className="w-fit underline underline-offset-4">
        Try again
      </button>
    </main>
  );
}
