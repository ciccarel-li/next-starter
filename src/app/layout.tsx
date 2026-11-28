import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { pageTitle, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: pageTitle(),
    template: pageTitle("%s"),
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0b" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
