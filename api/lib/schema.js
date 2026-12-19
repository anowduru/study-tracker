const TASKS = ["steps", "exercise", "devotional", "studyA", "studyB", "review"];
const MAX_NOTES = 4000;

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function hasOnlyKeys(value, keys) {
  return isObject(value) && Object.keys(value).every(key => keys.includes(key));
}

function validDate(value) {
  if (value === "") return true;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value &&
    value >= "2000-01-01" && value <= "2100-12-31";
}

function validateRecord(key, value) {
  if (key === "settings") {
    return hasOnlyKeys(value, ["startDate"]) && validDate(value.startDate);
  }
  if (/^day(00[1-9]|0[1-9]\d|1[0-7]\d|180)$/.test(key)) {
    const supportsFrontend = Number(key.slice(3)) >= 29;
    return hasOnlyKeys(value, [...TASKS, "notes", ...(supportsFrontend ? ["studyC"] : [])]) &&
      TASKS.every(task => typeof value[task] === "boolean") &&
      (!Object.hasOwn(value, "studyC") || typeof value.studyC === "boolean") &&
      typeof value.notes === "string" && value.notes.length <= MAX_NOTES;
  }
  if (/^mock(00[1-9]|0[1-3]\d|040)$/.test(key)) {
    return hasOnlyKeys(value, ["practiced", "score", "notes"]) &&
      typeof value.practiced === "boolean" &&
      (value.score === null || (Number.isInteger(value.score) && value.score >= 0 && value.score <= 3)) &&
      typeof value.notes === "string" && value.notes.length <= MAX_NOTES;
  }
  return false;
}

module.exports = { TASKS, MAX_NOTES, validateRecord };
