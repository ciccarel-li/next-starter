export const site = {
  name: "Next Starter",
  description: "A minimal Next.js starting point.",
} as const;

export function pageTitle(title?: string): string {
  return title ? `${title} · ${site.name}` : site.name;
}
