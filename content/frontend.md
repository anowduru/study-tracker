# TypeScript, React, and Next.js - additional one-hour track

The plan remains 180 days. Keep Days 1-28 unchanged to establish your routine.
From Day 29 through Day 180, add **Frontend C: 60 minutes daily** alongside the original tasks.
This adds 152 hours: approximately **562 study hours total**.
From Week 5, weekdays become 3 study hours and weekend days 4 study hours (23 hours/week).
Your walking, exercise, and devotional commitments remain unchanged and outside study hours.

Use 10 minutes to learn, 40 minutes to implement/test, and 10 minutes to explain the result.
Review/mock sessions use the same hour rather than adding more work.
If the increased pace is unsustainable, carry an unfinished frontend task into the next frontend review block;
do not sacrifice sleep or double the next day's workload.

## Learning project and boundaries

You already know JavaScript. Concentrate on TypeScript, React, and the Next.js App Router.
Build a **separate learning prototype** of a study dashboard: schedule, search, notes, question practice,
and a small knowledge-assistant interface using synthetic data.
Start with a React client application, then implement a Next.js version to understand what changes.
Do not rewrite or replace the deployed lightweight tracker just to complete this curriculum.
Any Next.js deployment is a separate bounded lab; use mocks/local development until hosting requirements and cost are understood.

Use stable releases and their matching official documentation, recording versions in the learning project.
Do not assume caching defaults, Proxy/Middleware names, or Azure hosting support are identical across Next.js versions.
React Server Components, server rendering, client rendering, and hydration are related but different concepts.
Client Components can still be prerendered on the server; "use client" defines a module boundary, not simply "browser only."
Authentication/authorization must be enforced on the server, even if navigation or UI controls are hidden.

## Milestones

| By day | Evidence |
|---|---|
| 42 | Typed React components with tested domain models |
| 63 | Working accessible dashboard with API states and component tests |
| 84 | React application with integration/E2E tests and measured performance |
| 105 | Next.js App Router prototype with justified server/client boundaries |
| 126 | Correct caching/mutation behavior, authorization, and tests |
| 147 | Bounded hosting experiment and GitHub Actions/Azure Pipelines comparison |
| 168 | Accessible, tested AI interface with failure/recovery handling |
| 180 | Frontend architecture portfolio and role-appropriate mock performance |

## Daily Frontend C checklist

Every row becomes an additional, independently saved checkbox in the web tracker.
Original day IDs and original six checkboxes are preserved.

| Day | One-hour task |
|---|---|
| 29 | TypeScript: enable strict checking; type a small study-plan model and explain inference versus annotations. |
| 30 | Model nullable/optional values and unions; use narrowing instead of unsafe assertions. |
| 31 | Create discriminated unions for loading, success, empty, and error states; check exhaustive handling. |
| 32 | Use interfaces, type aliases, readonly data, and structural typing; compare their practical roles. |
| 33 | Practice function types, generics, keyof, and utility types by typing a small reusable helper. |
| 34 | Validate unknown JSON at runtime; explain why a TypeScript type alone cannot validate an API response. |
| 35 | Review the typed model and implement one changed requirement without any or unchecked casts. |
| 36 | Create a small React + TypeScript learning app; inspect its entry point, build scripts, and component tree. |
| 37 | Build typed components with props and composition; keep presentational components independent of storage. |
| 38 | Render lists with stable keys and conditional UI; reproduce and explain an incorrect-key state bug. |
| 39 | Use state and event handlers for one interactive day card; explain immutable updates and render snapshots. |
| 40 | Lift state to the closest shared owner; remove duplicated/derivable state from the component design. |
| 41 | Build controlled inputs with typed change/submit events and basic form validation. |
| 42 | Assemble a small typed dashboard; explain props, state, component identity, and data flow without notes. |
| 43 | Learn hook ordering and state update queues; reproduce a stale-state event-handler bug and fix it. |
| 44 | Use functional updates and a reducer for related transitions; compare against simpler useState code. |
| 45 | Learn Effects as synchronization with external systems; move derived values and event actions out of Effects. |
| 46 | Add an Effect with correct dependencies and cleanup; inspect development Strict Mode behavior. |
| 47 | Use refs for focus or an imperative integration; explain why ref changes do not trigger rendering. |
| 48 | Extract one focused custom hook; test that multiple callers do not accidentally share mutable state. |
| 49 | Review hooks through a bug-fix exercise: stale closures, missing cleanup, and unnecessary Effects. |
| 50 | Design context for a low-frequency shared concern; explain when props or local state are simpler. |
| 51 | Separate local UI state, URL state, server state, and persistent domain state in the dashboard. |
| 52 | Load data from a mock API with explicit loading, empty, success, and error states. |
| 53 | Handle cancellation and out-of-order responses during search; verify an old response cannot replace new results. |
| 54 | Implement a save action with pending state, validation errors, and a retry path that preserves user input. |
| 55 | Compare manual fetching with a server-state library; evaluate caching, invalidation, and dependency cost. |
| 56 | Review API-state behavior using slow responses, failed requests, and rapid navigation. |
| 57 | Learn semantic HTML and accessible names; use native buttons, labels, headings, and landmarks. |
| 58 | Implement keyboard navigation and visible focus; test the dashboard without a mouse. |
| 59 | Add accessible validation and live save-status feedback without excessive announcements. |
| 60 | Practice CSS layout with Flexbox/Grid, responsive sizing, and overflow handling. |
| 61 | Build reusable visual styles with CSS Modules or another justified approach; avoid framework churn. |
| 62 | Test narrow screens, zoom, long text, and reduced motion; fix the most important observed issue. |
| 63 | Demonstrate the accessible React dashboard and document remaining usability gaps. |
| 64 | Add component tests with a suitable runner and React Testing Library; assert user-visible behavior. |
| 65 | Test form validation and a successful save through accessible queries and user interactions. |
| 66 | Test an API failure and retry; avoid tests that merely mirror component internals. |
| 67 | Test cancellation or stale-response handling with controlled asynchronous requests. |
| 68 | Add a focused end-to-end browser test for opening a day, editing, and confirming persistence. |
| 69 | Test keyboard/mobile behavior and inspect console errors; fix one demonstrated regression. |
| 70 | Review the test portfolio: identify unit, integration, and E2E responsibilities and remove redundant checks. |
| 71 | Add client-side routing to the React prototype; model schedule and question pages with direct URLs. |
| 72 | Put shareable search/filter state in the URL; test refresh and back/forward navigation. |
| 73 | Design nested layout and not-found behavior; preserve valid navigation when a record is absent. |
| 74 | Distinguish frontend route protection from API authorization using a synthetic unauthorized request. |
| 75 | Design component/module boundaries for feature ownership; compare a monorepo with simpler project organization. |
| 76 | Evaluate a design-system approach: tokens, reusable primitives, accessibility, and adoption cost. |
| 77 | Architecture review: defend the React app's routing, state ownership, API contracts, and test boundaries. |
| 78 | Measure a baseline with browser performance tools; distinguish network, JavaScript, render, and layout costs. |
| 79 | Profile a slow interaction with React tools; identify the actual render bottleneck before optimizing. |
| 80 | Apply memoization only where measurement supports it; explain dependency and identity costs. |
| 81 | Explore code splitting and lazy loading; provide loading/error UX and measure transferred code. |
| 82 | Compare pagination and list virtualization for a large synthetic dataset; discuss accessibility tradeoffs. |
| 83 | Fix one measured performance problem and compare the same scenario before and after. |
| 84 | React checkpoint: demonstrate tested behavior, measured performance, and architecture decisions. |
| 85 | Start a separate Next.js TypeScript prototype using the App Router; record the stable version and build output. |
| 86 | Learn app-directory conventions, pages, layouts, and route segments; create schedule and question pages. |
| 87 | Implement dynamic routes with appropriate parameter validation and not-found handling. |
| 88 | Compare route groups, nested layouts, and persistent UI; avoid unnecessary route structure. |
| 89 | Use Link navigation and URL search parameters; inspect direct loads and client-side transitions. |
| 90 | Study Server Components and Client Components; move only interactive boundaries to client modules. |
| 91 | Review the App Router prototype and explain where each component executes and what crosses the boundary. |
| 92 | Compare CSR, SSR, static generation, streaming, and regeneration using concrete request flows. |
| 93 | Explain hydration and reproduce a server/client markup mismatch; fix its actual source. |
| 94 | Fetch server-side data for a page; keep private credentials and database access out of client bundles. |
| 95 | Add loading boundaries and Suspense for independent sections; test the experience on a slow connection. |
| 96 | Handle expected failures versus unexpected errors with appropriate page/error boundaries. |
| 97 | Study request waterfalls and parallel data fetching; improve one measured slow route. |
| 98 | Explain Server Components versus SSR without conflating them; sketch initial-load and navigation flows. |
| 99 | Inspect caching behavior for the installed Next.js version; distinguish browser, CDN, route, and data caches. |
| 100 | Classify data as public/static, user-specific, or frequently changing; select explicit cache behavior. |
| 101 | Implement a mutation and targeted revalidation; verify that refreshed data matches persisted state. |
| 102 | Test that cached user-specific data cannot be served to another synthetic user. |
| 103 | Compare time-based and event-driven revalidation; define stale-data UX and failure behavior. |
| 104 | Debug a stale page using logs and request traces; identify the responsible cache layer. |
| 105 | Next.js checkpoint: present rendering/cache decisions and one observed failure with its fix. |
| 106 | Implement a Route Handler with validated input, explicit status codes, and a narrow server-side operation. |
| 107 | Learn Server Functions/Actions and their request boundaries; compare with Route Handlers for the same task. |
| 108 | Build a form mutation with pending state, validation feedback, and preserved input after errors. |
| 109 | Add server-side authorization to every mutation path; test direct requests that bypass the page UI. |
| 110 | Design an optimistic update with rollback and conflict feedback; compare with simpler confirmed updates. |
| 111 | Handle duplicate submissions and uncertain outcomes using an idempotent API contract where required. |
| 112 | Review mutation paths and explain where validation, authorization, persistence, and revalidation belong. |
| 113 | Choose a supported authentication approach for the learning prototype; distinguish session management from identity providers. |
| 114 | Model cookie/session expiry and logout; compare browser storage choices and their risks. |
| 115 | Implement or mock authenticated server access; keep server-only modules separated from client imports. |
| 116 | Study CSRF, XSS, unsafe HTML, and open redirects in the context of your actual request flows. |
| 117 | Validate file-upload or rich-text requirements before adding them; design limits and safe rendering using synthetic input. |
| 118 | Review CSP, dependency updates, environment variables, and server/client secret exposure boundaries. |
| 119 | Security checkpoint: test authorization bypass, expired sessions, malformed input, and cross-user data access. |
| 120 | Test Client Components with React Testing Library using user-visible assertions. |
| 121 | Test server-side helpers and Route Handler validation independently of the UI. |
| 122 | Add an E2E test spanning a rendered page, mutation, refresh, and persisted result. |
| 123 | Test loading, not-found, and error states for direct navigation and client transitions. |
| 124 | Test a cache invalidation or authorization regression through the browser. |
| 125 | Run a production build and start locally; compare behavior with development mode. |
| 126 | Testing checkpoint: document gaps in framework-specific coverage and repair the most important one. |
| 127 | Add route metadata and useful page titles; compare SEO needs for public content and private dashboards. |
| 128 | Evaluate image/font handling, sizing, and layout shifts; use a small realistic asset rather than unnecessary dependencies. |
| 129 | Review accessibility across route changes, errors, focus restoration, and loading states. |
| 130 | Measure Core Web Vitals concepts and distinguish lab measurements from real-user field data. |
| 131 | Inspect client bundle size and server/client boundaries; remove one unnecessary client-side dependency. |
| 132 | Add privacy-conscious error/performance telemetry in a local or approved lab configuration. |
| 133 | Explain a performance/accessibility tradeoff and show before/after evidence for one improvement. |
| 134 | Compare static export with a server-hosted Next.js application; list features unavailable in a static-only deployment. |
| 135 | Compare Azure hosting choices for the selected Next.js version; verify current support, runtime needs, and costs. |
| 136 | Plan configuration, secret injection, build artifacts, health checks, and rollback for the prototype. |
| 137 | Create a GitHub Actions learning workflow for type-checking, tests, and a production build. |
| 138 | Write an equivalent Azure Pipelines YAML example; map jobs, tasks, variables, artifacts, and environments. |
| 139 | Compare deployment credentials with workload identity federation and approvals; use no real secrets in committed examples. |
| 140 | Delivery review: explain how the same release checks and artifacts map between Actions and Azure Pipelines. |
| 141 | Choose one bounded deployment lab; confirm the host supports the prototype's server features before provisioning. |
| 142 | Deploy to a separate approved environment or perform a documented local production run if cloud access is unavailable. |
| 143 | Verify deep links, sessions, server mutations, environment configuration, and static assets in the chosen environment. |
| 144 | Simulate a failed deployment and practice a rollback without losing stored data. |
| 145 | Compare rolling, blue-green, and canary release behavior for a frontend plus its API/schema dependencies. |
| 146 | Measure the lab's actual resource use and remove unneeded lab resources; keep the original tracker unchanged. |
| 147 | Deployment checkpoint: write the host-selection ADR and mark unexecuted cloud steps honestly. |
| 148 | Design a React interface for a knowledge assistant using mocked answers, evidence, and progress events. |
| 149 | Implement accessible streaming-output behavior with a simulated stream; preserve readable intermediate states. |
| 150 | Add cancellation and retry UX without silently submitting the same action twice. |
| 151 | Render citations and retrieved content as untrusted data; avoid unsafe HTML rendering. |
| 152 | Display proposed tool actions separately from completed actions; require explicit approval in the prototype. |
| 153 | Handle rate limits, unavailable models, missing evidence, and partial responses with clear user feedback. |
| 154 | Review the AI interface using failure scenarios; distinguish attractive UI from trustworthy task completion. |
| 155 | Frontend system-design mock: design an accessible multitenant dashboard and justify React/Next.js boundaries. |
| 156 | Coding mock: implement a debounced search with cancellation, loading, empty, and failure states. |
| 157 | React debugging mock: diagnose a stale closure or unnecessary Effect and explain the fix. |
| 158 | Next.js mock: explain rendering, hydration, cache invalidation, and user-specific authorization with request diagrams. |
| 159 | TypeScript mock: model API success/error states, validate unknown input, and enforce exhaustive handling. |
| 160 | Testing mock: write a focused regression test for a save failure or stale-response race. |
| 161 | Review mock feedback; choose one weak area to repair in the next frontend block. |
| 162 | Repair the weakest TypeScript or React topic using a new variation rather than memorized code. |
| 163 | Repair the weakest rendering/cache topic and demonstrate the corrected request behavior. |
| 164 | Repair an observed accessibility, performance, or test gap in the prototype. |
| 165 | Reconcile component diagrams, API contracts, server/client boundaries, and the implementation. |
| 166 | Rehearse a ten-minute frontend project deep dive with alternatives, measured results, and limitations. |
| 167 | Run the prototype's relevant checks and production build; fix regressions caused by recent changes. |
| 168 | Portfolio checkpoint: show a working frontend, test evidence, deployment decisions, and remaining gaps. |
| 169 | Map React/Next.js requirements in target job descriptions to your actual evidence; avoid unsupported resume claims. |
| 170 | Practice a frontend architecture decision under changed budget, latency, SEO, or team constraints. |
| 171 | Implement one small unfamiliar UI requirement within an hour, including its most important test. |
| 172 | Practice explaining server/client data ownership, optimistic updates, and concurrency to an interviewer. |
| 173 | Review GitHub Actions and Azure Pipelines examples; explain artifact promotion, approvals, and rollback. |
| 174 | Practice the frontend/AI project demonstration including a failed request and recovery. |
| 175 | Conduct a frontend mock with a peer or a recorded self-review; identify the most important remaining gap. |
| 176 | Review TypeScript narrowing, React state/Effects, and accessible component contracts from your error log. |
| 177 | Review Next.js routing, rendering, caching, mutation authorization, and hosting constraints without learning a new framework. |
| 178 | Verify the frontend demo and explain what is implemented, mocked, measured, or design-only. |
| 179 | Prepare concise frontend stories: difficult bug, design tradeoff, performance improvement, and collaboration. |
| 180 | Assess React/Next.js readiness from multiple attempts and record a sustainable maintenance practice. |

## Frontend mock prompts

Use these in the additional frontend mock blocks; the existing 40 architecture questions remain unchanged.

- A search screen sometimes shows results for an older query. Diagnose, fix, and test the race.
- When should state be local, lifted, in context, in the URL, or managed as server state?
- An Effect derives a filtered list and triggers repeated renders. What should change and why?
- Model loading/success/error states in TypeScript. Why is an assertion not runtime validation?
- Explain what "use client" changes, what can still render on the server, and how hydration can fail.
- A user sees stale information after a save. Which cache layers and revalidation paths do you inspect?
- A page hides an administrative action. How do you prevent direct unauthorized mutation requests?
- A dashboard is slow. What would you measure before adding memoization or virtualization?
- Which Next.js features prevent static export, and how does that affect Azure hosting and cost?
- Translate a tested frontend release from GitHub Actions to Azure Pipelines without weakening approvals or secret handling.

## Official resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [React: learn and think in components](https://react.dev/learn)
- [React: you might not need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Next.js App Router: getting started](https://nextjs.org/docs/app/getting-started)
- [Next.js learning course](https://nextjs.org/learn)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright: writing browser tests](https://playwright.dev/docs/writing-tests)
- [W3C WAI accessibility tutorials](https://www.w3.org/WAI/tutorials/)
