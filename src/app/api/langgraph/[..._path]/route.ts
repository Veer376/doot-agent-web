import { initApiPassthrough } from "langgraph-nextjs-api-passthrough";
import { NextResponse } from "next/server";
import {
  showcaseMode,
  SHOWCASE_UNAVAILABLE_MESSAGE,
} from "@/lib/showcase-mode";

const apiUrl = process.env.LANGGRAPH_API_URL;
const gatewayToken = process.env.DOOT_GATEWAY_TOKEN;

const localUpstream =
  !!apiUrl &&
  (apiUrl.startsWith("http://127.0.0.1:") ||
    apiUrl.startsWith("http://localhost:"));

// Report a missing backend per request instead of throwing at import: `next
// build` imports this module, and a deployment without a backend (the public
// showcase) must still build.
const unavailableReason = showcaseMode
  ? SHOWCASE_UNAVAILABLE_MESSAGE
  : !apiUrl
    ? "LANGGRAPH_API_URL is not set."
    : !gatewayToken && !localUpstream
      ? "DOOT_GATEWAY_TOKEN is required for a non-local LANGGRAPH_API_URL."
      : null;

const passthrough =
  unavailableReason === null
    ? initApiPassthrough({
        apiUrl,
        baseRoute: "langgraph",
        disableWarningLog: true,
        headers: async () => ({
          "content-type": "application/json",
          ...(gatewayToken ? { "x-doot-token": gatewayToken } : {}),
          // Prevent an upstream CDN from compressing SSE and leaving a stale
          // content-encoding header after fetch has already decompressed the body.
          "accept-encoding": "identity",
        }),
      })
    : null;

function unavailable() {
  return NextResponse.json(
    { error: "agent_backend_unavailable", message: unavailableReason },
    { status: 503 },
  );
}

export const GET = passthrough?.GET ?? unavailable;
export const POST = passthrough?.POST ?? unavailable;
export const PUT = passthrough?.PUT ?? unavailable;
export const PATCH = passthrough?.PATCH ?? unavailable;
export const DELETE = passthrough?.DELETE ?? unavailable;
export const OPTIONS = passthrough?.OPTIONS ?? unavailable;
