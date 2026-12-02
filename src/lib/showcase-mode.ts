/**
 * Showcase mode serves a static product page (src/app/showcase) instead of the
 * chat client, which is only useful with a reachable agent backend.
 *
 * next.config.mjs resolves the value once at build time and inlines it as
 * NEXT_PUBLIC_SHOWCASE_MODE, so the browser bundle, server and middleware agree.
 */
export const showcaseMode = process.env.NEXT_PUBLIC_SHOWCASE_MODE === "true";

export const SHOWCASE_UNAVAILABLE_MESSAGE =
  "This deployment is a DootAgent showcase without a hosted agent backend. " +
  "See https://github.com/Veer376/doot-agent#run-it-locally to run it.";
