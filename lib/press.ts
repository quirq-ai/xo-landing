/** Press notes for the newsroom at /press. Each note is dated to the event it records.
 *  The same text, with sending notes, is in knowledge-panel/press/releases/ in the workspace. */
export type PressNote = {
  slug: string;
  /** ISO date of the event, used for ordering and structured data. */
  date: string;
  dateLabel: string;
  dateline: string;
  title: string;
  summary: string;
  body: string[];
  quote: { text: string; by: string } | null;
  facts: string[];
  links: { label: string; href: string }[];
};

export const ABOUT_XO_LABS = "XO Labs builds XO: workspaces for AI agents. XO gives every AI agent a workspace of its own, with its files, memory and tools. The core of the product is open source as XO Space, and XO Labs develops the quirq, a proposed unit of finished, verified AI work. The company was co-founded in January 2025 by Suraj Sharma, its CEO.";

export const ABOUT_FOUNDER = "Suraj Sharma is a software engineer and the co-founder and CEO of XO Labs. He is the author of the whitepaper \"quirq: A Unit of Work for Intelligence\". From 2018 to 2022 he was a software engineer at Microsoft, working on the ChakraCore and V8 JavaScript engines. He studied computer science at Stony Brook University.";

export const PRESS_CONTACT = "suraj@xo.builders";

export const PRESS: PressNote[] = [
  {
    slug: "xo-space-2",
    date: "2026-12-18",
    dateLabel: "18 December 2026",
    dateline: "New York, 18 December 2026",
    title: "XO Labs releases XO Space 2, an open source layer for running and measuring AI coding agents",
    summary: "XO Space runs on your own machine, sits in front of the coding agents you already use, and shows what they do and what it costs. The current release is 2.3.0, under the MIT license.",
    body: [
      "XO Labs today announced XO Space 2, the open source core of its product XO. XO Space runs on a developer's own machine, in front of the coding agents already installed there, and puts their work on one screen: projects, sessions, todos, tokens and cost. The current release is 2.3.0, published on 7 December 2026 under the MIT license.",
      "XO Space does not run models and does not replace the agents. It is the layer between a machine and its agents. It works with Claude Code, Codex, OpenClaw, Hermes and Antigravity, has partial support for Grok Bot, reads Cursor sessions, and accepts custom agents. It is local first: it listens on localhost, needs no account by default, and installs with one command.",
      "Version 2.0.0, released on 29 October 2026, moved chat onto a new session engine with chats, threads and projects, a separate git worktree for each thread, a review queue, usage tracking, agent jobs, sub-agent runs and a terminal in the browser. Releases since then brought Antigravity onto the new engine and fixed restarts for OpenClaw workspaces. The first public version, 1.0.0, shipped on 21 September 2026.",
      "XO Labs builds in the open. As of November 2026 its GitHub organization held 46 public repositories and more than 860 merged pull requests, about two thirds of them opened by AI agents. Every change is built, tested and gated before it merges.",
      "XO Space is free and open source at github.com/quirq-ai/xo-space. A managed cloud version, for hosted work, is at app.xo.builders.",
    ],
    quote: { text: "We opened the core of XO so that anyone can run it on their own machine and see every agent's projects, sessions, todos and cost on one screen.", by: "Suraj Sharma, co-founder and CEO of XO Labs" },
    facts: [
      "License: MIT",
      "Releases: 1.0.0 on 21 September 2026, 2.0.0 on 29 October 2026, 2.3.0 on 7 December 2026",
      "Agents: Claude Code, Codex, OpenClaw, Hermes, Antigravity. Grok Bot in part. Cursor sessions, read only. Custom agents.",
      "Install: curl -fsSL https://quirq.ai/install | sh. The only requirement is git. Windows runs under WSL.",
    ],
    links: [
      { label: "The code", href: "https://github.com/quirq-ai/xo-space" },
      { label: "Release notes", href: "https://github.com/quirq-ai/xo-space/releases" },
      { label: "Documentation", href: "https://docs.xo.builders" },
    ],
  },
  {
    slug: "agents-open-two-thirds-of-pull-requests",
    date: "2026-11-06",
    dateLabel: "November 2026",
    dateline: "New York, November 2026",
    title: "At XO Labs, AI agents now open about two thirds of merged pull requests",
    summary: "Across 46 public repositories and more than 860 merged pull requests, about two thirds were opened by AI agents. A merge gate, not trust, decides what gets in.",
    body: [
      "XO Labs builds its software in public, and the record shows how the work is now divided. As of November 2026 the company's GitHub organization held 46 public repositories and more than 860 merged pull requests. About two thirds of those pull requests were opened by AI agents.",
      "No change merges on trust. The pipeline behind 13 of the company's open source repositories builds, tests and gates every change before it lands, the way Chromium lands code. A pull request from an agent and one from a person go through the same checks. The pipeline runs in public at monitoring.quirq.dev.",
      "The company states who did what. Projects that agents wrote are labelled that way, with the human role named beside them: designed, directed or led.",
      "The practice comes from the founder's earlier work. Suraj Sharma spent four years at Microsoft on JavaScript engines, including V8, the engine inside Chrome and Node.js, where 25 of his changes were merged through the same kind of gated review.",
    ],
    quote: { text: "I design the system and direct AI agents to build it. Automated tests and a merge gate decide what gets in.", by: "Suraj Sharma, co-founder and CEO of XO Labs" },
    facts: [
      "46 public repositories and 860+ merged pull requests, about two thirds opened by agents (November 2026)",
      "13 repositories behind one build, test and merge gate",
      "The record: github.com/quirq-ai",
    ],
    links: [
      { label: "The public record", href: "https://github.com/quirq-ai" },
      { label: "The pipeline, live", href: "https://monitoring.quirq.dev" },
      { label: "How it works", href: "https://docs.quirq.dev" },
    ],
  },
  {
    slug: "quirq-whitepaper",
    date: "2026-07-31",
    dateLabel: "July 2026",
    dateline: "New York, July 2026",
    title: "XO Labs proposes the quirq, a unit for measuring the work AI agents finish",
    summary: "A whitepaper by Suraj Sharma argues that AI is metered on one side only, by the token, and proposes a unit for delivered, verified work.",
    body: [
      "XO Labs has published \"quirq: A Unit of Work for Intelligence\", a whitepaper by its co-founder and CEO, Suraj Sharma. The paper argues that AI is metered on one side only. The token counts what a model consumes. Nothing counts what it delivers, so the question a business asks, whether the work is getting done, has no unit to be answered in.",
      "The paper proposes that unit, the quirq. An owner sets a budget, B, for an outcome. The environment the agent works in records the state of the world before and after the run and scores how completely the outcome was reached against a weighted definition of done. That score, V, runs from 0 to 1. Verification then mints V times B quirqs. A quirq is minted, never self-reported.",
      "Against the quirqs delivered, the paper meters the full cost of producing them: inference tokens, CPU and GPU time, calls to outside services, storage, and the human interventions the work still needed. From that one ledger come the figures an operator needs, including cost per quirq, quirqs delivered per dollar, and how often a person had to step in.",
      "The paper is a research proposal, not a standard. It works the arithmetic at every step, addresses the ways a unit of account can be gamed, and labels each of its claims as sourced, derived, measured or still open. Its validation program is public.",
    ],
    quote: { text: "Tokens meter consumption. Quirqs meter delivery.", by: "Suraj Sharma, author of the paper and co-founder and CEO of XO Labs" },
    facts: [
      "Title: quirq: A Unit of Work for Intelligence",
      "Author: Suraj Sharma, XO Labs",
      "Version: Draft v3, July 2026",
      "Formula: Q = V x B, where V is verified completion from 0 to 1 and B is the budget the owner set",
    ],
    links: [
      { label: "Read the whitepaper", href: "https://www.xo.builders/whitepaper" },
      { label: "Research notes", href: "https://www.quirq.ai/research" },
    ],
  },
  {
    slug: "cannes-pitch-contest",
    date: "2025-07-02",
    dateLabel: "July 2025",
    dateline: "Cannes, 2 July 2025",
    title: "XO is one of three winners of Cointelegraph's startup pitch contest in Cannes",
    summary: "XO Labs pitched XO at VC<>Startup Connect: Cannes Edition, two months before the first version shipped, and was named one of three winners.",
    body: [
      "XO Labs pitched XO at VC<>Startup Connect: Cannes Edition on 2 July 2025, during EthCC week, and was named one of three winners of Cointelegraph's startup pitch contest.",
      "The company presented the idea two months before its first version shipped. A jury of investors awarded XO a grant of 25,000 dollars in marketing credits.",
      "XO Labs was founded in January 2025 to build the infrastructure for humans and AI to work together. The first version of XO Cloud followed in September 2025.",
    ],
    quote: null,
    facts: [
      "Event: VC<>Startup Connect: Cannes Edition, 2 July 2025",
      "Result: one of three winners",
      "Award: 25,000 dollars in marketing credits",
    ],
    links: [
      { label: "The organiser's announcement", href: "https://www.linkedin.com/posts/anna-shakola-a8731992_congratulations-to-the-winners-of-our-startup-activity-7348705179631775746-QqT8" },
      { label: "The event page", href: "https://luma.com/zm6ed1xr" },
    ],
  },
];

export function pressNote(slug: string): PressNote | undefined {
  return PRESS.find((note) => note.slug === slug);
}
