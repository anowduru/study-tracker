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

export function totals(records, days) {
  let checked = 0, study = 0, habits = 0, mocks = 0;
  let taskTotal = 0, studyTotal = 0;
  for (const day of days) {
    const value = records.get(dayKey(day.number))?.value ?? {};
    for (const task of day.tasks) {
      taskTotal++;
      const complete = value[task.id] === true;
      if (complete) checked++;
      if (["studyA", "studyB", "studyC"].includes(task.id)) {
        studyTotal++;
        if (complete) study++;
      }
      if (["steps", "exercise", "devotional"].includes(task.id) && complete) habits++;
    }
  }
  for (const [key, record] of records) {
    if (key.startsWith("mock") && record.value.practiced) mocks++;
  }
  return { checked, study, habits, mocks, taskTotal, studyTotal, percent: taskTotal ? Math.round(checked / taskTotal * 100) : 0 };
}
