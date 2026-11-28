import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-5xl content-center gap-4 px-6 py-24">
      <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">{site.name}</h1>
      <p className="max-w-prose text-lg text-muted">{site.description}</p>
    </main>
  );
}
