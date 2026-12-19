const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { makeHandler } = require("../api/lib/handler");
const { validateRecord } = require("../api/lib/schema");
const auth = require("../api/lib/auth");
const { PREVIEW_PASSWORD } = require("./fixture.cjs");
const day = () => ({ steps: false, exercise: false, devotional: false, studyA: false, studyB: false, review: false, notes: "" });
const headers = { "content-type": "application/json", "x-tracker-request": "1" };

test("API deployment dependencies cannot link recursively to the parent project", () => {
  const root = path.join(__dirname, "..");
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "api", "package.json")));
  const lock = JSON.parse(fs.readFileSync(path.join(root, "api", "package-lock.json")));
  assert.deepEqual(lock.packages[""].dependencies, manifest.dependencies);
  for (const version of Object.values(manifest.dependencies)) {
    assert.doesNotMatch(version, /^(file:|link:|workspace:|\.{1,2}[\\/])/);
  }
  for (const [name, entry] of Object.entries(lock.packages)) {
    assert.notEqual(entry.link, true, `Linked dependency: ${name}`);
    assert.ok(!name.startsWith(".."), `Parent package entry: ${name}`);
  }
});
test("built plan preserves all days, tasks, and mock guidance", () => {
  const plan = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "public", "plan.json")));
  assert.equal(plan.days.length, 180);
  assert.equal(plan.questions.length, 40);
  for (let i = 0; i < 180; i++) {
    assert.equal(plan.days[i].number, i + 1);
    assert.equal(plan.days[i].tasks.length, i < 28 ? 6 : 7);
    assert.equal(plan.days[i].tasks.some(task => task.id === "studyC"), i >= 28);
    assert.ok(plan.days[i].tasks.every(task => task.id && task.text));
  }
  assert.ok(plan.questions.every(question => question.prompt && question.followups && question.criteria));
});

test("record validation rejects bad keys, dates, payloads, and oversized notes", () => {
  assert.equal(validateRecord("day180", day()), true);
  assert.equal(validateRecord("day181", day()), false);
  assert.equal(validateRecord("day000", day()), false);
  assert.equal(validateRecord("day001", { ...day(), steps: "true" }), false);
  assert.equal(validateRecord("day001", { ...day(), notes: "x".repeat(4001) }), false);
  assert.equal(validateRecord("day001", { ...day(), extra: "hidden" }), false);
  assert.equal(validateRecord("day029", day()), true);
  assert.equal(validateRecord("day029", { ...day(), studyC: true }), true);
  assert.equal(validateRecord("day180", { ...day(), studyC: false }), true);
  assert.equal(validateRecord("day029", { ...day(), studyC: "true" }), false);
  assert.equal(validateRecord("day028", { ...day(), studyC: true }), false);
  assert.equal(validateRecord("settings", { startDate: "2027-02-29" }), false);
  assert.equal(validateRecord("settings", { startDate: "2028-02-29" }), true);
  assert.equal(validateRecord("mock040", { practiced: true, score: 3, notes: "" }), true);
  assert.equal(validateRecord("mock041", { practiced: true, score: 3, notes: "" }), false);
  assert.equal(validateRecord("mock001", { practiced: true, score: 4, notes: "" }), false);
});

test("passwords are salted hashes and verify correctly", async () => {
  const hash = await auth.hashPassword(PREVIEW_PASSWORD);
  assert.ok(!hash.includes(PREVIEW_PASSWORD));
  assert.equal(await auth.verifyPassword(PREVIEW_PASSWORD, hash), true);
  assert.equal(await auth.verifyPassword("incorrect-password", hash), false);
  await assert.rejects(auth.hashPassword("short"));
});

test("authentication, expiry, credential rotation, and error paths fail closed", async () => {
  const hash = await auth.hashPassword(PREVIEW_PASSWORD);
  const env = { TRACKER_USERNAME: "owner", TRACKER_PASSWORD_HASH: hash, STORAGE_CONNECTION_STRING: "test" };
  let now = 1000000, reservations = 0;
  const sessions = new Map();
  const store = {
    reserveLogin: async () => ++reservations > 5 ? 900 : 0,
    cleanExpiredSessions: async () => {},
    createSession: async (key, version, expiresAt) => sessions.set(key, { version, expiresAt }),
    getSession: async key => sessions.get(key),
    deleteSession: async key => sessions.delete(key),
    list: async () => [],
    save: async () => { throw Object.assign(new Error("changed"), { statusCode: 412 }); }
  };
  const handle = makeHandler({ env, getStore: () => store, clock: () => now });
  const call = (action, method = "GET", body, cookie) =>
    handle({ params: { action }, method, headers: { ...headers, cookie }, body });
  assert.equal((await call("progress")).status, 401);
  assert.equal((await handle({ params: { action: "login" }, method: "POST", headers: {}, body: {} })).status, 415);
  assert.equal((await call("login", "POST", { username: "owner", password: "incorrect-password" })).status, 401);
  const login = await call("login", "POST", { username: "owner", password: PREVIEW_PASSWORD });
  assert.equal(login.status, 200);
  const cookie = login.headers["Set-Cookie"];
  assert.match(cookie, /HttpOnly; Secure; SameSite=Strict/);
  assert.equal((await call("progress", "GET", undefined, cookie)).status, 200);
  assert.equal((await call("progress", "PUT", { key: "day001", value: day(), etag: "*" }, cookie)).status, 400);
  assert.equal((await call("progress", "PUT", { key: "day001", value: day(), etag: null }, cookie)).status, 409);
  now += auth.SESSION_MS + 1;
  assert.equal((await call("progress", "GET", undefined, cookie)).status, 401);
  now = 1000000;
  env.TRACKER_USERNAME = "changed";
  assert.equal((await call("progress", "GET", undefined, cookie)).status, 401);
  env.TRACKER_USERNAME = "owner";
  await call("logout", "POST", {}, cookie);
  assert.equal((await call("progress", "GET", undefined, cookie)).status, 401);
  reservations = 5;
  assert.equal((await call("login", "POST", { username: "owner", password: PREVIEW_PASSWORD })).status, 429);
  const notConfigured = makeHandler({ env: {}, getStore: () => assert.fail("must not open storage") });
  assert.equal((await notConfigured({})).status, 503);
});

test("dates span DST and year boundaries; progress measures separate study and habits", async () => {
  const { dateForDay, currentDay, totals } = await import("../public/utils.mjs");
  assert.equal(dateForDay("2026-12-28", 7), "2027-01-03");
  assert.equal(dateForDay("2028-02-28", 3), "2028-03-01");
  assert.equal(currentDay("2027-01-04", new Date(2027, 0, 5, 23)), 2);
  assert.equal(currentDay("2027-01-04", new Date(2026, 0, 1)), 1);
  const plan = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "public", "plan.json")));
  const counts = totals(new Map([
    ["day001", { value: { ...day(), steps: true, studyA: true } }],
    ["day029", { value: { ...day(), studyB: true, studyC: true } }],
    ["day030", { value: day() }],
    ["mock001", { value: { practiced: true } }]
  ]), plan.days);
  assert.equal(counts.checked, 4);
  assert.equal(counts.habits, 1);
  assert.equal(counts.study, 3);
  assert.equal(counts.mocks, 1);
  assert.equal(counts.taskTotal, 1232);
  assert.equal(counts.studyTotal, 512);
  const complete = new Map(plan.days.map(item => [
    `day${String(item.number).padStart(3, "0")}`,
    { value: Object.fromEntries(item.tasks.map(task => [task.id, true])) }
  ]));
  assert.equal(totals(complete, plan.days).percent, 100);
});
