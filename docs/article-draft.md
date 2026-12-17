# ShipDate: Stop promising dates. Start quoting probabilities.

*Draft for AWS Builder Center — Amplify Your Ideas, #workplace-efficiency.
Live URL and repo link to be inserted before publishing.*

Every project plan I have ever seen contains the same polite lie. A task
estimated at “three days” takes a week. Not because anyone was lazy, but
because a single number cannot hold uncertainty — and plans are built by
adding those single numbers together, as if the optimistic case were the
only case.

ShipDate is a small web app that answers a different question. Not “when
will we finish?” but “what is the probability we finish by the deadline?”
You list your tasks, give each one three estimates — optimistic, likely,
pessimistic — say which task each one waits for, and mark the ones that
cannot be cut. ShipDate then simulates the whole project 8,000 times and
shows you the honest answer: a percentage, the dates by which you have a
50%, 80% and 95% chance of finishing, and a distribution chart with your
deadline drawn across it.

## Why it matters

Deadline conversations usually go wrong in a predictable way. Someone asks
“can we ship by Friday?” and the only tools available are optimism and
vibes. ShipDate turns that conversation into arithmetic. If the answer is
38%, nobody has to be the pessimist in the room — the simulation says it.
And the follow-up question gets a concrete answer too: the cut analysis
re-runs the simulation with each optional task removed and reports exactly
how many probability points cutting it buys. “Cut the content migration and
we go from 38% to 71%” is a decision a team can actually make.

Each task also shows its critical-path rate — how often it was the task
dragging the finish date in simulation. That number quietly settles another
argument: which task deserves help first.

## How it is built

ShipDate is deliberately boring under the hood, and that is a feature. It is
a single static HTML file: no framework, no build step, no backend, no
accounts, no tracking. Your plan autosaves in your browser, and a share
link encodes the whole plan in the URL, so you can send a probability to a
teammate without either of you signing up for anything.

The simulation core is about sixty lines. Each task duration is sampled
from a triangular distribution between its optimistic and pessimistic
estimates, peaked at the likely value. A task starts when its predecessor
finishes; the project finish is the longest dependency chain. I installed
the AWS Amplify skill from the Agent Toolkit for AWS into the project, and
it shaped the deployment: a plain-HTML site served from `public/` with
`aws amplifygen3 deploy --prebuilt public`, which is exactly the right size
of infrastructure for an app like this.

## The aha moment

My first version used a fresh random seed on every run. The probability
jittered — 74%, 76%, 73% — every time I touched anything, and I immediately
stopped trusting it. If the number moves when the plan has not, users learn
to ignore the number. Switching to a fixed seed made the output perfectly
reproducible: the probability now only moves when your plan does. That one
line of code did more for the app's credibility than any visual polish.

The second lesson was about honesty in presentation. A probability is only
as good as the estimates fed into it, so ShipDate never prints a single
promised date. It shows ranges, names its method on the page, and phrases
the verdict in plain language — including “hoping is not a strategy” when
the odds are bad.

## A tip that helped

The Amplify skill's getting-started reference has a short, specific section
on plain-HTML sites: put what the site serves in `public/` and deploy with
`--prebuilt`. Without that, I would probably have scaffolded a framework I
did not need just to feel like a “real” Amplify app. Matching the
infrastructure to the app — static file, free tier, zero moving parts — is
what makes the running cost below possible.

## What I learned, and what I would do differently

I learned that the hardest part of a probability tool is not the maths; it
is calibration of trust. Every design choice — fixed seed, ranges instead
of dates, must-keep tasks never suggested for cutting — came from asking
“would I believe this number in a meeting?”

Next I would add working-day calendars (weekends and holidays are where
real plans quietly die), multiple predecessors per task, and a calibration
log: record what you estimated, then what actually happened, so the app can
show you your personal optimism factor. That last one is the feature I most
want to use myself.

## Evidence, not vibes

The simulation core is covered by automated tests: dependency chains,
parallel tasks taking the maximum, cycle detection, the triangular mean
matching (optimistic + likely + pessimistic) / 3, cut analysis keeping the
dependency chain intact, and fixed-seed reproducibility. The default
Website launch preset (21-day budget) computes 75% on time, P50 19.3 days,
P80 21.5, P95 23.5 — the same numbers on desktop and mobile, verified by
screenshot QA with a clean console. After the page loads, running the
simulation makes zero network requests: your plan never leaves your
browser. The Amplify skill proof lives in the repo at
`.agents/skills/aws-amplify/` with `skills-lock.json` recording the source
(aws/agent-toolkit-for-aws) and commit.

## What it costs to run

Zero. ShipDate is static hosting on the AWS Amplify free tier, and all
8,000 simulations run in the visitor's browser. There is no database, no
API, and nothing to scale. The most expensive part of this project was
deciding what not to build.

## Links

- Live app: *(Amplify URL to be inserted)*
- Code: https://github.com/Kylevisleng/shipdate
- Demo video: *(link to be inserted)*

Category: Workplace efficiency (#workplace-efficiency). Built for the AWS
Amplify Your Ideas competition. #AWSAmplifyCompetition
