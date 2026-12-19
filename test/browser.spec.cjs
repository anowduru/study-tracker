const { test, expect } = require("@playwright/test");
const { TableClient } = require("../api/node_modules/@azure/data-tables");
const { makeStore } = require("../api/lib/store");
const { PREVIEW_USERNAME, PREVIEW_PASSWORD } = require("./fixture.cjs");

async function login(page) {
  await page.goto("/");
  await page.getByLabel("Username", { exact: true }).fill(PREVIEW_USERNAME);
  await page.getByLabel("Password", { exact: true }).fill(PREVIEW_PASSWORD);
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(page.locator("#identity")).toContainText(`Logged in as ${PREVIEW_USERNAME}`);
}

test("database-backed login, daily progress, notes, dates, mocks, and logout", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("#day-1 input[type=checkbox]").first()).toBeDisabled();
  await login(page);
  await page.locator("#start-date").fill("2027-01-04");
  await page.getByRole("button", { name: "Save start date", exact: true }).click();
  await expect(page.locator("#day-1 .badge")).toHaveText("2027-01-04");
  await page.locator("#day-1 [data-task=steps]").check();
  await expect(page.locator("#habit-progress")).toHaveText("1 / 540");
  await page.locator("#day-1 textarea").fill("Evidence: <script>alert('not executable')</script>");
  await page.locator("#day-1").getByRole("button", { name: "Save notes", exact: true }).click();
  await expect(page.locator("#day-1 .save-status")).toHaveText("Saved");
  await page.reload();
  await expect(page.locator("#day-1 [data-task=steps]")).toBeChecked();
  await expect(page.locator("#day-1 textarea")).toHaveValue("Evidence: <script>alert('not executable')</script>");
  await page.locator("#week").selectOption("0");
  await page.locator("#search").fill("PACELC");
  await expect(page.locator("#days .day-card").first()).toBeVisible();
  await expect(page.locator("#day-summary")).not.toContainText("0 days");
  await page.getByRole("button", { name: "Mock interviews", exact: true }).click();
  await expect(page.locator(".mock-card")).toHaveCount(40);
  const mock = page.locator('[data-key="mock001"]');
  await mock.getByText("Reveal strong-answer criteria", { exact: true }).click();
  await mock.locator("select").selectOption("2");
  await mock.locator("textarea").fill("Revisit private DNS.");
  await mock.getByRole("button", { name: "Save score & notes", exact: true }).click();
  await expect(mock.locator(".save-status")).toHaveText("Saved");
  await mock.getByLabel("Practiced", { exact: true }).check();
  await expect(page.locator("#mock-progress")).toHaveText("1 / 40");
  await page.reload();
  await page.getByRole("button", { name: "Mock interviews", exact: true }).click();
  await expect(mock.locator("select")).toHaveValue("2");
  await expect(mock.getByLabel("Practiced", { exact: true })).toBeChecked();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export progress" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/^architect-progress-.*\.json$/);
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await expect(page.locator("#identity")).toHaveText("Not logged in");
  expect((await page.request.get("/api/progress")).status()).toBe(401);
  expect(errors).toEqual([]);
});

test("two devices cannot silently overwrite the same record; failed saves roll back", async ({ browser }) => {
  const first = await browser.newContext();
  const second = await browser.newContext();
  const a = await first.newPage(), b = await second.newPage();
  try {
    await login(a);
    await login(b);
    await a.locator("#day-2 [data-task=steps]").check();
    await expect(a.locator("#day-2 .save-status")).toHaveText("Saved");
    await b.locator("#day-2 [data-task=exercise]").check();
    await expect(b.locator("#notice")).toContainText("changed on another device");
    await expect(b.locator("#day-2 [data-task=exercise]")).not.toBeChecked();
    await b.getByRole("button", { name: "Reload progress", exact: true }).click();
    await expect(b.locator("#day-2 [data-task=steps]")).toBeChecked();
    await b.locator("#day-2 [data-task=exercise]").check();
    await expect(b.locator("#day-2 .save-status")).toHaveText("Saved");
    await b.route("**/api/progress", route => route.request().method() === "PUT"
      ? route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ error: "Database temporarily unavailable." }) })
      : route.continue());
    await b.locator("#day-3 [data-task=steps]").check();
    await expect(b.locator("#notice")).toContainText("Database temporarily unavailable");
    await expect(b.locator("#day-3 [data-task=steps]")).not.toBeChecked();
  } finally { await first.close(); await second.close(); }
});

test("frontend starts on Day 29, preserves old progress, and saves independently", async ({ page }) => {
  await login(page);
  expect(await page.locator("#day-1 [data-task=studyC]").count()).toBe(0);
  await page.locator("#week").selectOption("5");
  await expect(page.locator("#day-29 [data-task=studyC]")).toBeVisible();
  await page.locator("#day-29 [data-task=steps]").check();
  await expect(page.locator("#day-29 .save-status")).toHaveText("Saved");
  // Simulate a saved record written before the frontend field existed.
  const legacyStatus = await page.evaluate(async () => {
    const saved = await fetch("/api/progress");
    const record = (await saved.json()).records.find(item => item.key === "day029");
    delete record.value.studyC;
    const legacy = await fetch("/api/progress", {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Tracker-Request": "1" },
      body: JSON.stringify({ key: record.key, value: record.value, etag: record.etag })
    });
    return legacy.status;
  });
  expect(legacyStatus).toBe(200);
  await page.reload();
  await page.locator("#week").selectOption("5");
  await expect(page.locator("#day-29 [data-task=steps]")).toBeChecked();
  await expect(page.locator("#day-29 [data-task=studyC]")).not.toBeChecked();
  await page.locator("#day-29 [data-task=studyC]").check();
  await expect(page.locator("#day-29 .save-status")).toHaveText("Saved");
  await page.reload();
  await page.locator("#week").selectOption("5");
  await expect(page.locator("#day-29 [data-task=studyC]")).toBeChecked();
  await expect(page.locator("#day-29 [data-task=steps]")).toBeChecked();
  await expect(page.locator("#study-progress")).toContainText("/ 512");
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
});

test("mobile layout is usable without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("#day-1")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("button", { name: "Mock interviews", exact: true }).click();
  await expect(page.locator(".mock-card").first()).toBeVisible();
});

test("real Table Storage adapter limits concurrent logins and cleans expired sessions", async () => {
  const table = `StudyIntegration${Date.now()}`;
  const client = TableClient.fromConnectionString("UseDevelopmentStorage=true", table);
  await client.createTable();
  const store = makeStore({ STORAGE_CONNECTION_STRING: "UseDevelopmentStorage=true", TABLE_NAME: table });
  try {
    const now = Date.now();
    const limits = await Promise.all(Array.from({ length: 10 }, () => store.reserveLogin(now)));
    expect(limits.filter(wait => wait === 0)).toHaveLength(5);
    expect(await store.reserveLogin(now + 15 * 60 * 1000 + 1)).toBe(0);
    await store.createSession("expired", "v1", now - 1);
    await store.createSession("current", "v1", now + 10000);
    await store.cleanExpiredSessions(now);
    expect(await store.getSession("expired")).toBeNull();
    expect(await store.getSession("current")).toMatchObject({ version: "v1" });
  } finally { await client.deleteTable(); }
});
