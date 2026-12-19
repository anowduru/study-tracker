export const taskIds = ["steps", "exercise", "devotional", "studyA", "studyB", "review"];
export const dayKey = number => `day${String(number).padStart(3, "0")}`;
export const mockKey = number => `mock${String(number).padStart(3, "0")}`;
export const emptyDay = () => Object.fromEntries([...taskIds.map(key => [key, false]), ["notes", ""]]);
export const emptyMock = () => ({ practiced: false, score: null, notes: "" });

export function dateForDay(start, number) {
  if (!start) return "";
  const date = new Date(`${start}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + number - 1);
  return date.toISOString().slice(0, 10);
}

export function currentDay(start, today = new Date()) {
  if (!start) return 1;
  const midnight = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.max(1, Math.min(180, Math.floor((midnight - Date.parse(`${start}T00:00:00Z`)) / 86400000) + 1));
}

export function totals(records) {
  let checked = 0, study = 0, habits = 0, mocks = 0;
  for (const [key, record] of records) {
    if (key.startsWith("day")) {
      for (const task of taskIds) if (record.value[task]) checked++;
      study += Number(record.value.studyA) + Number(record.value.studyB);
      habits += Number(record.value.steps) + Number(record.value.exercise) + Number(record.value.devotional);
    } else if (key.startsWith("mock") && record.value.practiced) mocks++;
  }
  return { checked, study, habits, mocks, percent: Math.round(checked / 1080 * 100) };
}
