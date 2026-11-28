import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-5xl content-center gap-4 px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Page not found.</h1>
      <Link href="/" className="w-fit underline underline-offset-4">
        Go home
      </Link>
    </main>
  );
}
