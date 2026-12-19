const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { TableClient } = require("../api/node_modules/@azure/data-tables");
const { makeHandler } = require("../api/lib/handler");
const { makeStore } = require("../api/lib/store");
const { hashPassword } = require("../api/lib/auth");
const { PREVIEW_USERNAME, PREVIEW_PASSWORD } = require("../test/fixture.cjs");

const root = path.resolve(__dirname, "..");
const publicRoot = path.join(root, "public");
let server, emulator;
let stopping = false;
async function stop() {
  if (stopping) return;
  stopping = true;
  server?.close();
  emulator?.kill();
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
process.on("exit", () => emulator?.kill());

async function start() {
  const executable = path.join(root, "node_modules", "azurite", "dist", "src", "table", "main.js");
  emulator = spawn(process.execPath, [
    executable, "--tableHost", "127.0.0.1", "--tablePort", "10002",
    "--inMemoryPersistence", "--silent", "--disableTelemetry"
  ], { stdio: ["ignore", "pipe", "pipe"] });
  let emulatorError = "";
  emulator.stdout.on("data", data => { emulatorError += data.toString(); });
  emulator.stderr.on("data", data => { emulatorError += data.toString(); });
  const tableName = `StudyPreview${Date.now()}`;
  const client = TableClient.fromConnectionString("UseDevelopmentStorage=true", tableName, {
    retryOptions: { maxRetries: 0 }
  });
  let ready = false;
  for (let attempt = 0; attempt < 200; attempt++) {
    if (emulator.exitCode !== null) throw new Error(`Azurite stopped. Port 10002 may be in use. ${emulatorError}`);
    try {
      await client.createTable();
      ready = true;
      break;
    } catch (error) {
      if (error.code !== "ECONNREFUSED" && error.code !== "REQUEST_SEND_ERROR") throw error;
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }
  if (!ready) throw new Error(`The local storage emulator did not become ready. ${emulatorError}`);
  const env = {
    TRACKER_USERNAME: PREVIEW_USERNAME,
    TRACKER_PASSWORD_HASH: await hashPassword(PREVIEW_PASSWORD),
    STORAGE_CONNECTION_STRING: "UseDevelopmentStorage=true",
    TABLE_NAME: tableName
  };
  const store = makeStore(env);
  const handler = makeHandler({ env, getStore: () => store });
  server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://127.0.0.1");
      if (url.pathname.startsWith("/api/")) {
        let raw = "";
        for await (const chunk of req) {
          raw += chunk;
          if (Buffer.byteLength(raw) > 32768) {
            res.writeHead(413, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Request too large." }));
            return;
          }
        }
        let body;
        try { body = raw ? JSON.parse(raw) : undefined; } catch {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Malformed JSON." }));
          return;
        }
        const result = await handler({
          method: req.method, headers: req.headers, body,
          params: { action: url.pathname.slice("/api/".length) }
        });
        res.writeHead(result.status, result.headers);
        res.end(result.body);
        return;
      }
      const name = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
      const file = path.resolve(publicRoot, `.${name}`);
      if (!file.startsWith(publicRoot + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
        res.writeHead(404); res.end("Not found"); return;
      }
      const mime = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".md": "text/plain" };
      const config = JSON.parse(fs.readFileSync(path.join(publicRoot, "staticwebapp.config.json")));
      res.writeHead(200, { ...config.globalHeaders, "Content-Type": `${mime[path.extname(file)] || "application/octet-stream"}; charset=utf-8` });
      fs.createReadStream(file).pipe(res);
    } catch (error) {
      console.error(error.message);
      if (!res.headersSent) res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Local preview failed. See terminal output." }));
    }
  });
  server.on("error", error => { console.error(error.message); stop(); process.exitCode = 1; });
  server.listen(4317, "127.0.0.1", () => {
    console.log("Local-only preview: http://127.0.0.1:4317");
    console.log(`Test username: ${PREVIEW_USERNAME}; test password: ${PREVIEW_PASSWORD}`);
    console.log("Disposable emulator data. These credentials are NEVER deployment defaults.");
  });
}
start().catch(error => { console.error(error.message); stop(); process.exitCode = 1; });
