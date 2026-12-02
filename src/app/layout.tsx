import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { roobert } from "./fonts/roobert";
import { roobertMono } from "./fonts/roobert-mono";
import { AppProviders } from "@/providers";
import { ThemeProvider } from "@/providers/Theme";
import { showcaseMode } from "@/lib/showcase-mode";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.dootagent.com";
const DESCRIPTION =
  "Agents that use tools, keep state, and pause for a human decision. " +
  "LangGraph and FastAPI with PostgreSQL checkpoints, Redis stream replay, " +
  "browser tools, and approve/resume.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DootAgent",
    template: "%s · DootAgent",
  },
  description: DESCRIPTION,
  applicationName: "DootAgent",
  openGraph: {
    type: "website",
    siteName: "DootAgent",
    title: "DootAgent",
    description: DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "DootAgent",
    description: DESCRIPTION,
  },
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="black-white"
      className={`${roobert.variable} ${roobertMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className={roobert.className}
        suppressHydrationWarning
      >
        {/* The showcase talks to no backend, so it skips the data providers. */}
        {showcaseMode ? (
          <ThemeProvider>
            <main>{children}</main>
          </ThemeProvider>
        ) : (
          <AppProviders>
            <main>{children}</main>
          </AppProviders>
        )}
      </body>
    </html>
  );
}
