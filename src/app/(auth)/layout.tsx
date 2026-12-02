import React from "react";
import AuthLayout from "./auth-layout";
import { AuthProvider } from "@/providers/Auth";
import type { Metadata } from "next";
import { DOCS_LINK } from "@/constants";
import { config } from "@/config";

export const metadata: Metadata = {
  title: "DootAgent - Browser Automation Agent",
  description: "Let the Doot Agent handle your boring tasks.",
};

// Render on request: the auth client needs Supabase settings that a showcase
// build (where middleware never serves these pages) does not have.
export const dynamic = "force-dynamic";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDemoApp = config.features.isDemoApp;
  return (
    <>
      {isDemoApp && (
        <div className="bg-brand-accent-light text-foreground fixed top-0 right-0 left-0 z-10 py-2 text-center shadow-md">
          You're currently using the demo application. To use your own agents,
          and run in production, check out the{" "}
          <a
            className="underline underline-offset-2"
            href={DOCS_LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            documentation
          </a>
        </div>
      )}
      <AuthProvider>
        <AuthLayout>{children}</AuthLayout>
      </AuthProvider>
    </>
  );
}
