## EPAM — Targeted Answers (React/Next.js JD)

Keep answers 2–3 minutes, use STARL. Map to JD bullets.

1) Improve code quality / refactor legacy
- S/T: Legacy FE modules hard to test and extend.
- A: Introduced ESLint/Prettier rules, modularized components, added RTL/MSW tests for critical flows, created shared UI libs.
- R: Code health improved (SonarQube), regression risk dropped, faster reviews.
- L: Invest in testability and conventions to sustain velocity.

2) Manage complex state & side effects (Redux/Context)
- S/T: Global state caused prop drilling and inconsistent updates.
- A: Consolidated into Redux Toolkit + RTK Query; isolated side effects; added selectors and memoization.
- R: Fewer bugs, predictable data flow, better perf.
- L: Clear boundaries + RTK patterns reduce accidental complexity.

3) Unit/integration tests (RTL, MSW)
- S/T: Low coverage; flaky tests.
- A: Wrote unit tests for logic-heavy hooks/components; integration tests with MSW to mock APIs; stable fixtures.
- R: Coverage 35%→75%; fewer production bugs ~30%.
- L: Test by risk and user journeys first.

4) E2E with Playwright
- S/T: Critical checkout/login flows lacked E2E.
- A: Added Playwright smoke and critical-path suites; parallelized in CI; visual diffs for key pages.
- R: Early catch of regressions; faster, safer releases.
- L: Small, reliable E2E suite > huge flaky suite.

5) Cross-team collaboration
- S/T: FE blocked by BE response shape and release cadence.
- A: Proposed BFF; defined contracts, caching, typed SDK; async RFCs and demos.
- R: Shorter lead time, fewer FE-BE iterations; quicker experiments.
- L: Decoupling + docs enable async-first collaboration.

6) Performance & observability (tooling familiarity)
- S/T: Some pages slow and error spikes unseen.
- A: Added Web Vitals tracking, Sentry, and basic profiling; fixed high-impact issues.
- R: Better visibility; targeted perf wins when needed.
- L: Measure before optimize; keep observability by default.

7) CI/CD workflows
- S/T: Slow, unreliable pipeline.
- A: Caching deps, splitting jobs, running tests in parallel, adding quality gates.
- R: ~50% faster pipeline; more predictable releases.
- L: CI is a product—iterate on it.

8) Async-first communication
- S/T: Distributed team, time zones.
- A: Wrote concise RFCs, design docs, meeting notes; recorded demos; clear owners and deadlines.
- R: Fewer meetings, faster decisions.
- L: Clarity scales; meetings become exception.
