const { randomBytes, pbkdf2, timingSafeEqual, createHash } = require("node:crypto");
const { promisify } = require("node:util");
const derive = promisify(pbkdf2);
const COOKIE = "tracker_session";
const SESSION_MS = 12 * 60 * 60 * 1000;
const HASH_PATTERN = /^pbkdf2-sha256\$600000\$([a-f0-9]{32})\$([a-f0-9]{64})$/;

async function hashPassword(password) {
  if (typeof password !== "string" || password.length < 12 || password.length > 128) {
    throw new Error("Use a password between 12 and 128 characters.");
  }
  const salt = randomBytes(16).toString("hex");
  const result = await derive(password, Buffer.from(salt, "hex"), 600000, 32, "sha256");
  return `pbkdf2-sha256$600000$${salt}$${result.toString("hex")}`;
}

async function verifyPassword(password, encoded) {
  const parts = HASH_PATTERN.exec(encoded);
  if (!parts) throw new Error("Invalid password-hash configuration.");
  const result = await derive(password, Buffer.from(parts[1], "hex"), 600000, 32, "sha256");
  return timingSafeEqual(result, Buffer.from(parts[2], "hex"));
}

const digest = value => createHash("sha256").update(value).digest("hex");
const credentialVersion = env => digest(`${env.TRACKER_USERNAME}:${env.TRACKER_PASSWORD_HASH}`);
const configured = env => typeof env.TRACKER_USERNAME === "string" &&
  env.TRACKER_USERNAME.trim().length > 0 && env.TRACKER_USERNAME.length <= 64 &&
  HASH_PATTERN.test(env.TRACKER_PASSWORD_HASH ?? "");

function readToken(req) {
  const value = (req.headers?.cookie ?? "").split(";")
    .map(part => part.trim()).find(part => part.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  return typeof value === "string" && /^[a-f0-9]{64}$/.test(value) ? value : null;
}

function cookie(token, clear = false) {
  return `${COOKIE}=${clear ? "" : token}; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=${clear ? 0 : SESSION_MS / 1000}`;
}

async function authenticate(req, env, store, now) {
  const token = readToken(req);
  if (!token) return false;
  const session = await store.getSession(digest(token));
  return Boolean(session && session.expiresAt > now && session.version === credentialVersion(env));
}

async function issueSession(env, store, now) {
  const token = randomBytes(32).toString("hex");
  await store.createSession(digest(token), credentialVersion(env), now + SESSION_MS);
  return cookie(token);
}

module.exports = {
  configured, hashPassword, verifyPassword, readToken, digest,
  cookie, authenticate, issueSession, credentialVersion, SESSION_MS
};
