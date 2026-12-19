const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "content", "plan.md"), "utf8").replace(/\r\n/g, "\n");
const frontend = fs.readFileSync(path.join(root, "content", "frontend.md"), "utf8").replace(/\r\n/g, "\n");
const taskIds = ["steps", "exercise", "devotional", "studyA", "studyB", "review"];
const days = [];
let section = "";
let day;
for (const line of source.split("\n")) {
  if (/^## (Week \d+:|Final five days:)/.test(line)) section = line.slice(3);
  const heading = /^### Day (\d+) - (\w+)$/.exec(line);
  if (heading) {
    day = { number: Number(heading[1]), weekday: heading[2], week: Math.ceil(Number(heading[1]) / 7), section, tasks: [] };
    days.push(day);
  } else if (line.startsWith("## Mock interview")) {
    day = null;
  } else if (day && line.startsWith("- [ ] ")) {
    day.tasks.push({ id: taskIds[day.tasks.length], text: line.slice(6) });
  }
}
if (days.length !== 180 || days.some((item, index) => item.number !== index + 1 || item.tasks.length !== 6)) {
  throw new Error("The source must contain 180 sequential days with six tasks each.");
}
const frontendSchedule = frontend.split("## Daily Frontend C checklist\n")[1]?.split("## Frontend mock prompts\n")[0] ?? "";
const frontendTasks = [...frontendSchedule.matchAll(/^\| (\d+) \| (.+) \|$/gm)];
if (frontendTasks.length !== 152 || frontendTasks.some((item, index) => Number(item[1]) !== index + 29)) {
  throw new Error("Expected one sequential frontend task for each day from 29 to 180.");
}
for (const match of frontendTasks) {
  days[Number(match[1]) - 1].tasks.push({ id: "studyC", text: `Frontend C (60 min): ${match[2]}` });
}
const questions = [];
const pattern = /^\*\*Q(\d+)\. (.+)\*\*\n+([\s\S]*?)(?=^\*\*Q\d+\.|^### |^## |$(?![\s\S]))/gm;
for (const match of source.matchAll(pattern)) {
  const content = match[3].trim();
  const followup = content.indexOf("\n\nFollow-ups: ");
  const criteria = content.indexOf("\n\nStrong answer: ");
  if (followup < 0 || criteria < 0) throw new Error(`Missing question guidance: ${match[1]}`);
  questions.push({
    number: Number(match[1]),
    title: match[2],
    prompt: content.slice(0, followup),
    followups: content.slice(followup + "\n\nFollow-ups: ".length, criteria),
    criteria: content.slice(criteria + "\n\nStrong answer: ".length)
  });
}
if (questions.length !== 40 || questions.some((question, index) => question.number !== index + 1)) {
  throw new Error("Expected 40 sequential mock questions.");
}
const combined = `${source}\n\n---\n\n${frontend}`;
const references = [...combined.matchAll(/^- \[([^\]]+)\]\((https:\/\/[^)]+)\)$/gm)]
  .map(match => ({ title: match[1], url: match[2] }));
const data = {
  version: 1,
  planId: createHash("sha256").update(combined).digest("hex").slice(0, 16),
  title: "Azure / AI Architect",
  days,
  questions,
  references
};
fs.writeFileSync(path.join(root, "public", "plan.json"), JSON.stringify(data));
fs.writeFileSync(path.join(root, "public", "checklist.md"), combined);
console.log(`Built ${days.length} days, ${questions.length} questions, ${references.length} reference links.`);
