import React from "react";

// Route config in the "use client" page is ignored, so opt out of prerendering
// here: the auth client needs Supabase settings a showcase build lacks.
export const dynamic = "force-dynamic";

export default function DebugAuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
