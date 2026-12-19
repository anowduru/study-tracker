const { validateRecord } = require("./schema");
const auth = require("./auth");

function reply(status, body, headers = {}) {
  return {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
    body: JSON.stringify(body)
  };
}

function makeHandler({ env, getStore, clock = Date.now }) {
  return async (req, context = console) => {
    if (!auth.configured(env) || !env.STORAGE_CONNECTION_STRING) {
      return reply(503, { code: "SETUP_REQUIRED", error: "Complete the username, password-hash, and storage settings from DEPLOY.md in Azure Portal, then reload." });
    }
    const action = req.params?.action;
    const method = req.method?.toUpperCase();
    const methods = { session: ["GET"], login: ["POST"], logout: ["POST"], progress: ["GET", "PUT"] };
    if (!Object.hasOwn(methods, action)) return reply(404, { error: "Not found." });
    if (!methods[action].includes(method)) return reply(405, { error: "Method not allowed." });
    if (method !== "GET" && (!/^application\/json(?:;|$)/i.test(req.headers?.["content-type"] ?? "") ||
        req.headers?.["x-tracker-request"] !== "1")) {
      return reply(415, { error: "Use the tracker application to submit JSON requests." });
    }
    try {
      const store = getStore();
      const now = clock();
      if (action === "login") {
        const { username, password } = req.body ?? {};
        if (typeof username !== "string" || username.length > 64 ||
            typeof password !== "string" || password.length > 128 || password.length === 0) {
          return reply(400, { error: "Enter a valid username and password." });
        }
        const wait = await store.reserveLogin(now);
        if (wait > 0) {
          return reply(429, { error: "Login attempt limit reached. Try again after 15 minutes." }, { "Retry-After": String(wait) });
        }
        const correct = await auth.verifyPassword(password, env.TRACKER_PASSWORD_HASH);
        if (!correct || username.trim() !== env.TRACKER_USERNAME.trim()) {
          return reply(401, { error: "Incorrect username or password." });
        }
        await store.cleanExpiredSessions(now);
        return reply(200, { username: env.TRACKER_USERNAME }, { "Set-Cookie": await auth.issueSession(env, store, now) });
      }
      if (action === "logout") {
        const token = auth.readToken(req);
        if (token) await store.deleteSession(auth.digest(token));
        return reply(200, { signedOut: true }, { "Set-Cookie": auth.cookie("", true) });
      }
      if (!await auth.authenticate(req, env, store, now)) {
        return reply(401, { error: "Sign in to access your progress." }, { "Set-Cookie": auth.cookie("", true) });
      }
      if (action === "session") return reply(200, { username: env.TRACKER_USERNAME });
      if (method === "GET") return reply(200, { records: await store.list("owner") });
      const body = req.body;
      if (!body || typeof body !== "object" || Array.isArray(body) ||
          Object.keys(body).some(key => !["key", "value", "etag"].includes(key)) ||
          typeof body.key !== "string" || !validateRecord(body.key, body.value) ||
          !(body.etag === null || (typeof body.etag === "string" &&
            body.etag.length <= 200 && /^W\/"[^"\r\n]+"$/.test(body.etag)))) {
        return reply(400, { error: "Invalid progress record. Notes are limited to 4,000 characters." });
      }
      const record = await store.save("owner", body.key, body.value, body.etag);
      return reply(200, { record });
    } catch (error) {
      if (method === "PUT" && [409, 412].includes(error.statusCode)) {
        return reply(409, {
          code: "CONFLICT",
          error: "This record changed on another device. Copy any unsaved notes, then reload before editing again."
        });
      }
      const log = context.log?.error ?? context.error ?? console.error;
      log("Tracker storage request failed", error.statusCode ?? "unknown", error.code ?? "unknown");
      if (error.statusCode === 404) {
        return reply(503, { error: "Storage table was not found. Create the table named by TABLE_NAME, then retry." });
      }
      return reply(503, { error: "Database request failed. Your change was not confirmed. Check storage configuration and retry." });
    }
  };
}

module.exports = { makeHandler };
