# ShipDate — Will it ship on time?

Estimates lie politely: “three days” becomes a week. ShipDate takes your
**optimistic / likely / pessimistic** guess for each task, plus dependencies,
and simulates the project **8,000 times** (Monte Carlo, triangular
distributions) to answer one question honestly:

> What is the probability we actually ship by the deadline?

## What you get

- **On-time probability** for your deadline, with a plain-language verdict
- **P50 / P80 / P95 finish dates** — ranges, never a single promised date
- **Finish-date distribution chart** with the deadline marked
- **Critical-path rate** per task: how often each task is the one dragging
- **Cut analysis**: for every optional task, how many probability points
  cutting it buys you (must-keep tasks are never suggested)
- Four presets (website launch, home renovation, research paper, community
  event), autosave in your browser, and shareable links that encode the plan

## How it works

Each task duration is sampled from a triangular distribution
(optimistic–likely–pessimistic). A task starts when its predecessor finishes;
the project finish is the longest dependency chain. The simulation uses a
fixed random seed, so the numbers only move when your plan does — no jitter
between reloads. A probability is only as honest as the estimates you feed
it, so ShipDate shows its assumptions instead of hiding them.

Everything runs client-side. No accounts, no tracking, no data leaves the page.

## Run it

Open `public/index.html` in any browser. That is the whole app — one static
file, no build step, no dependencies.

Tests: `node tests/core.test.js`

## Built with

Built for the AWS Amplify **“Amplify Your Ideas”** hackathon
(category: `#workplace-efficiency`), deployed on the AWS Amplify free tier.
The AWS Amplify skill from the Agent Toolkit for AWS was installed into this
project (`.agents/skills/aws-amplify`, pinned in `skills-lock.json`) and used
to structure the deployment: a plain-HTML site served from `public/` via
`aws amplifygen3 deploy --prebuilt public`.

Running cost: **$0** — static hosting on the free tier, simulation in the
browser.
