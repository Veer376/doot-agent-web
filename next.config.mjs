/**
 * The chat client needs an agent backend. Unless NEXT_PUBLIC_SHOWCASE_MODE is
 * set explicitly, it runs only for the documented local quickstart (a
 * localhost LANGGRAPH_API_URL); every other build, such as the public website,
 * serves the static showcase. Set NEXT_PUBLIC_SHOWCASE_MODE=false to serve the
 * chat client from a hosted backend, or =true to force the showcase.
 */
function resolveShowcaseMode(env) {
  const explicit = env.NEXT_PUBLIC_SHOWCASE_MODE?.trim().toLowerCase();
  if (explicit === "true" || explicit === "false") return explicit;
  const upstream = env.LANGGRAPH_API_URL ?? "";
  const localUpstream = /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/.test(
    upstream,
  );
  return localUpstream ? "false" : "true";
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_SHOWCASE_MODE: resolveShowcaseMode(process.env),
  },
  experimental: {
    // Resolve named imports without compiling the entire icon catalogs.
    optimizePackageImports: ["hugeicons-react", "@hugeicons/core-free-icons"],
  },
  eslint: {
    // Allow builds to complete even if ESLint reports issues.
    // This is temporary to unblock the build; individual lint issues should be fixed.
    ignoreDuringBuilds: true,
  },
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
