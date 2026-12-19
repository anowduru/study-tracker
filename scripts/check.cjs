const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
const apiRoot = path.join(root, "api");
const manifest = JSON.parse(fs.readFileSync(path.join(apiRoot, "package.json"), "utf8"));
const lock = JSON.parse(fs.readFileSync(path.join(apiRoot, "package-lock.json"), "utf8"));
for (const dependencies of [manifest.dependencies, manifest.devDependencies, lock.packages?.[""]?.dependencies]) {
  for (const [name, version] of Object.entries(dependencies ?? {})) {
    if (/^(file:|link:|workspace:|\.{1,2}[\\/])/.test(version)) {
      throw new Error(`API dependency ${name} must not link to a local folder: ${version}`);
    }
  }
}
for (const [name, entry] of Object.entries(lock.packages ?? {})) {
  if (entry.link || name === ".." || name.startsWith("../")) {
    throw new Error(`API lockfile contains a local dependency link: ${name}`);
  }
}
function checkDependencyLinks(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) {
      const target = fs.realpathSync(file);
      if (!target.startsWith(apiRoot + path.sep) || fs.statSync(file).isDirectory()) {
        throw new Error(`Unsafe API dependency link: ${file}`);
      }
    } else if (entry.isDirectory()) {
      checkDependencyLinks(file);
    }
  }
}
const installed = path.join(apiRoot, "node_modules");
if (fs.existsSync(installed)) checkDependencyLinks(installed);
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
