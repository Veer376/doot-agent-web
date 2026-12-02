import type { Metadata } from "next";
import React from "react";

/**
 * Public product page for deployments without an agent backend.
 * Middleware serves it at `/` in showcase mode (see src/lib/showcase-mode.ts).
 */

export const metadata: Metadata = {
  title: { absolute: "DootAgent · Stateful agents with human approval" },
  alternates: { canonical: "/" },
};

const REPO = "https://github.com/Veer376/doot-agent";
const WEB_REPO = "https://github.com/Veer376/doot-agent-web";
const src = (path: string) => `${REPO}/blob/main/${path}`;

type Demo = {
  title: string;
  duration: string;
  video: string;
  poster: string;
  aspect: string;
  description: string;
};

const FEATURED_DEMO: Demo = {
  title: "Desktop agent",
  duration: "0:32",
  video: "/showcase/desktop-demo.mp4",
  poster: "/showcase/desktop-demo.jpg",
  aspect: "aspect-video",
  description:
    "The original desktop app answers with browser-researched information and keeps the conversation going. Tool calls such as browser_navigate stream into the thread while the browser works beside it.",
};

const DEMOS: Demo[] = [
  {
    title: "Inspect → approve → save → reload",
    duration: "0:37",
    video: "/showcase/approval-resume.mp4",
    poster: "/showcase/approval-resume.jpg",
    // Letterboxed to 16:9 so captions line up across the grid.
    aspect: "aspect-video",
    description:
      "A live Gemini run on six synthetic support tickets. The graph pauses with the proposed triage report, writes it only after approval, and the thread restores after a reload. Two captures of one thread, with the pause omitted.",
  },
  {
    title: "Browser task in a real session",
    duration: "1:06",
    video: "/dootagent-demo.mp4",
    poster: "/showcase/browser-task-demo.jpg",
    aspect: "aspect-video",
    description:
      "The earlier browser agent works through a job-search flow, reading the page and acting on its elements while tool activity streams to the UI. Sped up for playback.",
  },
];

const RUN_STEPS = [
  {
    title: "Proxy",
    body: "The Next.js server forwards LangGraph SDK calls to FastAPI, so provider secrets never reach the browser.",
  },
  {
    title: "Run",
    body: "FastAPI takes a per-thread lock, records the run and starts the worker. A second active run on the thread gets 409.",
  },
  {
    title: "Stream",
    body: "The worker executes the LangGraph graph and writes events to Redis Streams. SSE event IDs are cursors, so a client can rejoin mid-run.",
  },
  {
    title: "Pause",
    body: "Before a write, the graph interrupts with the proposed content. Checkpoints in PostgreSQL hold the state while it waits.",
  },
  {
    title: "Resume",
    body: "Approve or reject resumes the same checkpoint. Reloading the thread restores the conversation from saved state.",
  },
];

const HIGHLIGHTS = [
  {
    title: "A useful view of a changing page",
    body: "Combines a screenshot with numbered DOM elements and selects tools from page context and prior actions.",
    links: [
      {
        label: "Perception",
        href: src(
          "packages/orbit-core/orbit_core/agents/browser_agent/perception.py",
        ),
      },
      {
        label: "Tool registry",
        href: src(
          "packages/orbit-core/orbit_core/agents/browser_agent/toolkit/registry.py",
        ),
      },
    ],
  },
  {
    title: "Conversations that outlive a request",
    body: "Graph checkpoints live in PostgreSQL; FastAPI exposes thread state and history.",
    links: [
      {
        label: "Checkpointer",
        href: src("packages/orbit-core/orbit_core/clients/checkpointer.py"),
      },
      {
        label: "Thread routes",
        href: src(
          "packages/agent-platform/agent_platform/api/release_threads.py",
        ),
      },
    ],
  },
  {
    title: "A human decision before a write",
    body: "The graph interrupts with the proposed content and resumes from the checkpoint with approve or reject.",
    links: [
      {
        label: "Example graph",
        href: src("packages/orbit-core/orbit_core/agents/showcase_agent.py"),
      },
    ],
  },
  {
    title: "Streams that survive a disconnect",
    body: "Run events go to Redis Streams, and clients replay from an SSE event cursor.",
    links: [
      {
        label: "Run worker",
        href: src("packages/agent-platform/agent_platform/worker.py"),
      },
      {
        label: "Run routes",
        href: src("packages/agent-platform/agent_platform/api/routes/runs.py"),
      },
    ],
  },
  {
    title: "More than final chat text",
    body: "The web client shows tool calls, run activity, approvals and restored conversation state.",
    links: [{ label: "Web client", href: WEB_REPO }],
  },
];

const BACKEND_COMMANDS = `git clone https://github.com/Veer376/doot-agent.git
cd doot-agent
cp .env.example .env
mkdir -p .doot/reports
# Set GOOGLE_API_KEY in .env with your own key.
docker compose -f compose.showcase.yml up --build`;

const WEB_COMMANDS = `git clone https://github.com/Veer376/doot-agent-web.git
cd doot-agent-web
cp .env.local.example .env.local
corepack pnpm install --frozen-lockfile
corepack pnpm dev --hostname 127.0.0.1`;

function DootMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="43"
        cy="60"
        r="26"
        strokeWidth="3"
        style={{ fill: "var(--doot-left-start)", stroke: "var(--background)" }}
      />
      <circle
        cx="77"
        cy="60"
        r="26"
        strokeWidth="3"
        style={{
          fill: "var(--doot-right-start)",
          stroke: "var(--background)",
        }}
      />
    </svg>
  );
}

function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

function DemoVideo({
  demo,
  preload,
}: {
  demo: Demo;
  preload: "none" | "metadata";
}) {
  return (
    <video
      controls
      playsInline
      preload={preload}
      poster={demo.poster}
      aria-label={`${demo.title} recording`}
      className={`${demo.aspect} w-full bg-black object-contain`}
    >
      <source
        src={demo.video}
        type="video/mp4"
      />
      <a href={demo.video}>Download the {demo.title} recording</a>
    </video>
  );
}

function DemoCaption({ demo }: { demo: Demo }) {
  return (
    <div className="space-y-1.5 px-4 py-3.5 sm:px-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-foreground text-base font-semibold">
          {demo.title}
        </h3>
        <span className="text-muted-foreground shrink-0 font-mono text-xs tabular-nums">
          {demo.duration}
        </span>
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {demo.description}
      </p>
    </div>
  );
}

function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <figure className="border-border bg-muted/60 min-w-0 overflow-hidden rounded-xl border">
      <figcaption className="text-muted-foreground border-border border-b px-4 py-2 text-xs font-medium">
        {label}
      </figcaption>
      <pre className="overflow-x-auto px-4 py-3 font-mono text-[13px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </figure>
  );
}

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl space-y-2">
      <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
        {eyebrow}
      </p>
      <h2 className="text-foreground text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {children && (
        <p className="text-muted-foreground text-base leading-relaxed">
          {children}
        </p>
      )}
    </div>
  );
}

export default function ShowcasePage() {
  return (
    <div className="bg-background text-foreground min-h-dvh overflow-x-hidden">
      <header className="border-border/70 bg-background/85 sticky top-0 z-10 border-b backdrop-blur">
        <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="#top"
            className="flex items-center gap-2 font-semibold"
          >
            <DootMark className="size-7" />
            <span>DootAgent</span>
          </a>
          <div className="text-muted-foreground flex items-center gap-4 text-sm sm:gap-6">
            <a
              href="#demos"
              className="hover:text-foreground hidden transition-colors sm:inline"
            >
              Demos
            </a>
            <a
              href="#how-it-works"
              className="hover:text-foreground hidden transition-colors sm:inline"
            >
              How it works
            </a>
            <a
              href="#run"
              className="hover:text-foreground transition-colors"
            >
              Run locally
            </a>
            <ExternalLink
              href={REPO}
              className="border-border text-foreground hover:bg-muted rounded-full border px-3 py-1.5 font-medium transition-colors"
            >
              GitHub
            </ExternalLink>
          </div>
        </nav>
      </header>

      <div
        id="top"
        className="mx-auto max-w-5xl px-4 sm:px-6"
      >
        <section className="pt-14 pb-10 sm:pt-20">
          <p className="text-muted-foreground mb-4 text-sm font-medium">
            Python · FastAPI · LangGraph · Next.js
          </p>
          <h1 className="max-w-3xl text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl">
            Agents that use tools, keep state, and pause for a human decision.
          </h1>
          <p className="text-muted-foreground mt-5 max-w-2xl text-lg leading-relaxed">
            DootAgent runs LangGraph agents behind a FastAPI service.
            PostgreSQL checkpoints keep every thread, Redis Streams let a
            client replay a run after a disconnect, browser tools act on real
            pages, and the graph stops before a write until a person approves
            or rejects it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#demos"
              className="bg-foreground text-background rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-85"
            >
              Watch the demos
            </a>
            <a
              href="#run"
              className="border-border hover:bg-muted rounded-full border px-5 py-2.5 text-sm font-medium transition-colors"
            >
              Run it locally
            </a>
            <ExternalLink
              href={`${REPO}/blob/main/docs/ARCHITECTURE.md`}
              className="border-border hover:bg-muted rounded-full border px-5 py-2.5 text-sm font-medium transition-colors"
            >
              Read the architecture
            </ExternalLink>
          </div>
        </section>

        <section
          id="demos"
          className="scroll-mt-20 pb-16"
        >
          <figure className="border-border overflow-hidden rounded-2xl border shadow-sm">
            <DemoVideo
              demo={FEATURED_DEMO}
              preload="metadata"
            />
            <figcaption>
              <DemoCaption demo={FEATURED_DEMO} />
            </figcaption>
          </figure>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {DEMOS.map((demo) => (
              <figure
                key={demo.video}
                className="border-border flex flex-col overflow-hidden rounded-2xl border"
              >
                <DemoVideo
                  demo={demo}
                  preload="none"
                />
                <figcaption>
                  <DemoCaption demo={demo} />
                </figcaption>
              </figure>
            ))}
          </div>

          <aside className="border-border bg-muted/50 mt-6 rounded-2xl border px-5 py-4 sm:px-6">
            <h2 className="text-foreground text-sm font-semibold">
              Why there is no live chat on this page
            </h2>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              Every run makes paid model calls, and the runtime&apos;s local
              profile uses a fixed demo identity rather than user accounts, so
              the agent backend is not exposed publicly. The recordings above
              are real runs. The quickstart below starts the same stack
              (FastAPI, PostgreSQL, Redis and this web client) on your own
              machine.
            </p>
          </aside>
        </section>

        <section
          id="how-it-works"
          className="border-border scroll-mt-20 border-t py-16"
        >
          <SectionHeading
            eyebrow="How it works"
            title="Follow one approval through the runtime"
          >
            The same path serves every conversation: a run is streamed,
            checkpointed, paused for a decision and resumed.
          </SectionHeading>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {RUN_STEPS.map((step, index) => (
              <li
                key={step.title}
                className="border-border rounded-xl border p-4"
              >
                <span className="bg-foreground text-background inline-flex size-6 items-center justify-center rounded-full text-xs font-semibold tabular-nums">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-sm font-semibold">{step.title}</h3>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
          <p className="text-muted-foreground mt-6 text-sm leading-relaxed">
            Checkpoints persist on their own; run events are kept in Redis for
            24 hours. The worker runs inside the API process, so an API restart
            does not resume unfinished runs.{" "}
            <ExternalLink
              href={`${REPO}/blob/main/docs/ARCHITECTURE.md`}
              className="text-foreground underline underline-offset-4"
            >
              Architecture and API
            </ExternalLink>
          </p>
        </section>

        <section className="border-border border-t py-16">
          <SectionHeading
            eyebrow="Inside the code"
            title="Engineering problems worth exploring"
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item.title}
                className="border-border flex flex-col rounded-xl border p-5"
              >
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="text-muted-foreground mt-1.5 flex-1 text-sm leading-relaxed">
                  {item.body}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {item.links.map((link) => (
                    <ExternalLink
                      key={link.href}
                      href={link.href}
                      className="text-foreground underline decoration-current/30 underline-offset-4 hover:decoration-current"
                    >
                      {link.label}
                    </ExternalLink>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="run"
          className="border-border scroll-mt-20 border-t py-16"
        >
          <SectionHeading
            eyebrow="Run it locally"
            title="Start the backend, then the web client"
          >
            Needs Docker with Compose, Node.js 22, pnpm 9.15.4 and your own
            Google Gemini API key.
          </SectionHeading>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <CodeBlock
              label="Terminal 1 · backend"
              code={BACKEND_COMMANDS}
            />
            <CodeBlock
              label="Terminal 2 · web client"
              code={WEB_COMMANDS}
            />
          </div>
          <p className="text-muted-foreground mt-6 max-w-2xl text-sm leading-relaxed">
            Open http://127.0.0.1:3000 and ask Doot to inspect the support
            tickets and save a triage report. Review the proposed report,
            approve or reject the write, then reload the conversation.{" "}
            <ExternalLink
              href={`${REPO}/blob/main/docs/DEVELOPMENT.md`}
              className="text-foreground underline underline-offset-4"
            >
              Setup and troubleshooting
            </ExternalLink>
          </p>
        </section>
      </div>

      <footer className="border-border border-t">
        <div className="text-muted-foreground mx-auto max-w-5xl space-y-3 px-4 py-10 text-sm leading-relaxed sm:px-6">
          <p>
            Built by{" "}
            <ExternalLink
              href="https://github.com/Veer376"
              className="text-foreground underline underline-offset-4"
            >
              Aryaveer
            </ExternalLink>
            . The web client extends LangChain&apos;s{" "}
            <ExternalLink
              href="https://github.com/langchain-ai/open-agent-platform"
              className="text-foreground underline underline-offset-4"
            >
              Open Agent Platform
            </ExternalLink>{" "}
            (MIT). Backend service code adapts LangChain&apos;s langgraph-api
            (Elastic License 2.0), and the browser utilities derive from{" "}
            <ExternalLink
              href="https://github.com/browser-use/browser-use"
              className="text-foreground underline underline-offset-4"
            >
              browser-use
            </ExternalLink>{" "}
            (MIT).
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <ExternalLink
              href={REPO}
              className="hover:text-foreground"
            >
              Backend · Elastic License 2.0
            </ExternalLink>
            <ExternalLink
              href={WEB_REPO}
              className="hover:text-foreground"
            >
              Web client · MIT
            </ExternalLink>
            <ExternalLink
              href={`${REPO}/blob/main/NOTICE.md`}
              className="hover:text-foreground"
            >
              Attribution
            </ExternalLink>
          </p>
        </div>
      </footer>
    </div>
  );
}
