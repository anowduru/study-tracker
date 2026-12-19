# Architect Path

A small personal tracker for the 180-day Azure / AI architect plan:
180 daily checklists, 40 mock questions, notes, start date, progress totals, and JSON export.

Days 1-28 keep the original pace. Days 29-180 add a separate one-hour TypeScript/React/Next.js
block: weekdays become 3 study hours, weekend days 4 hours. See `content/frontend.md`.
The extra 152 checkboxes preserve existing progress records and add no runtime dependencies or hosting services.

## Deploy

**Use the hosted GitHub Actions deployment described at the top of [DEPLOY.md](DEPLOY.md).**
The local Windows SWA deployment helper consumed excessive memory during an attempted deployment;
do not rerun `Deploy.ps1` on the affected laptop. The GitHub workflow runs on a hosted Linux runner
and must be started manually after adding the deployment-token repository secret.

The ZIP is a source-and-built-assets package,
not an ARM template and not a ZIP that the Static Web App portal can directly import.
Use the existing Static Web App and Storage account if already created.
No Microsoft sign-in integration, Docker, SQL server, or Kubernetes is required.

## Architecture

Browser -> Azure Static Web Apps Free -> managed HTTP API -> Azure Table Storage (Standard LRS).

- Frontend: plain HTML/CSS/JavaScript, no framework, external scripts, analytics, or AI calls.
- Backend: Node.js 22 Azure Functions programming model v3 on Functions runtime v4.
- One production dependency: `@azure/data-tables`.
- One personal username/password; no registration, email, password reset service, or multiple-user feature.
- Password: salted PBKDF2-SHA256, 600,000 iterations; only its hash is configured server-side.
- Login: at most five attempts per 15-minute global window, persisted with optimistic concurrency.
  Successful attempts count too. Existing sessions are unaffected by the login limit.
- Sessions: random 256-bit tokens in HttpOnly/Secure/SameSite=Strict cookies, 12-hour expiry,
  hashed token keys stored in Table Storage. Logout revokes the session; changing credentials invalidates existing sessions.
- Writes: application/json plus a custom same-origin request header; no cross-origin API access is configured.
- Progress: per-day/mock records with ETag concurrency checks. No silent local-storage fallback.
- The generic learning plan and static assets are public. Progress, notes, and scores require login.
  This is a lightweight personal tracker, not enterprise identity infrastructure.

## Local development

Use Node.js 22. Install the dedicated test browser once; it does not use your personal browser profile.

```powershell
npm ci
npm ci --prefix api
npx playwright install chromium
npm run build
npm run check
npm test
npm run test:browser
```

Browser tests start a loopback-only preview server and the Azurite Table Storage emulator.
Ports 4317 and 10002 must be free. Tests use disposable emulator data; no Azure subscription is accessed.
Development dependencies (including the emulator/browser test runner) are not sent to the deployed API.

For an interactive, local-only preview:

```powershell
npm run preview
```

The terminal displays explicitly test-only credentials. Stop with Ctrl+C.
Preview data is disposable and must not be confused with deployed progress.
The preview server is not included in the API deployment and its test credentials are never production defaults.

## Updating the plan

Edit `content\plan.md`, keeping the sequential Day 1-180 and Q1-Q40 structure.
Edit `content\frontend.md` for the additional daily frontend tasks (Days 29-180).
Run `npm run build`, the checks/tests, commit the changes, and run the GitHub deployment workflow again.
Progress keys depend on day/question numbers: do not renumber them if you want to preserve their meaning.
Changing wording does not erase stored progress.

## Packaging

`scripts\Package.ps1` creates `dist\azure-study-tracker.zip`, including built static files,
source, API lockfile, deployment scripts, tests, and instructions; it excludes node_modules and secrets.
The script intentionally refuses to reuse an existing staging directory without inspection.
