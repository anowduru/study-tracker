const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
for (const folder of ["api", "public", "scripts", "test"]) {
  function check(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (entry.name === "node_modules") continue;
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) check(file);
      else if (/\.(cjs|js|mjs)$/.test(file)) execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
      else if (file.endsWith(".json")) JSON.parse(fs.readFileSync(file, "utf8"));
    }
  }
  check(path.join(root, folder));
}
console.log("JavaScript syntax and JSON checks passed.");
