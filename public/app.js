import { dayKey, mockKey, emptyDay, emptyMock, dateForDay, currentDay, totals } from "./utils.mjs";

const $ = id => document.getElementById(id);
const state = { plan: null, records: new Map(), drafts: new Map(), signedIn: false, pending: 0 };

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function notice(message, error = false) {
  $("notice").textContent = message;
  $("notice").classList.toggle("error", error);
}

async function request(action, method = "GET", body) {
  const response = await fetch(`/api/${action}`, {
    method,
    credentials: "same-origin",
    cache: "no-store",
    headers: method === "GET" ? {} : { "Content-Type": "application/json", "X-Tracker-Request": "1" },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(`The API returned an unexpected response (${response.status}). Check the deployment.`);
  }
  if (!response.ok) {
    const error = new Error(data.error || `Request failed (${response.status}).`);
    error.status = response.status;
    throw error;
  }
  return data;
}

function setAccount(username) {
  state.signedIn = Boolean(username);
  $("identity").textContent = username ? `Logged in as ${username}` : "Not logged in";
  $("login-panel").hidden = Boolean(username);
  $("logout").hidden = !username;
  for (const card of document.querySelectorAll(".day-card,.mock-card")) {
    if (!state.signedIn) lockCard(card, true);
  }
  controls();
}

function controls() {
  for (const id of ["save-start", "export", "logout"]) $(id).disabled = !state.signedIn || state.pending > 0;
  for (const id of ["reload", "week", "search", "incomplete", "mock-search", "today", "tab-days", "tab-mocks", "tab-guide"]) {
    $(id).disabled = state.pending > 0;
  }
}

function stats() {
  const count = totals(state.records, state.plan?.days ?? []);
  $("total-progress").textContent = `${count.percent}%`;
  $("progress-bar").value = count.checked;
  $("progress-bar").max = count.taskTotal || 1;
  $("study-progress").textContent = `${count.study} / ${count.studyTotal}`;
  $("habit-progress").textContent = `${count.habits} / 540`;
  $("mock-progress").textContent = `${count.mocks} / 40`;
}

async function persist(key, value) {
  state.pending++;
  controls();
  try {
    const { record } = await request("progress", "PUT", {
      key, value, etag: state.records.get(key)?.etag ?? null
    });
    state.records.set(key, record);
    state.drafts.delete(key);
    stats();
    notice("Saved to Azure Table Storage.");
    return true;
  } catch (error) {
    notice(error.message, true);
    if (error.status === 401) setAccount(null);
    return false;
  } finally {
    state.pending--;
    controls();
  }
}

function addNotes(card, key, value, save) {
  const label = element("label", "Notes / evidence / next review", "notes");
  const textarea = element("textarea");
  textarea.maxLength = 4000;
  textarea.value = state.drafts.get(key)?.notes ?? value.notes;
  textarea.addEventListener("input", () => {
    state.drafts.set(key, { ...state.drafts.get(key), notes: textarea.value });
  });
  label.append(textarea);
  const row = element("div", undefined, "save-row");
  const button = element("button", "Save notes", "secondary");
  button.type = "button";
  const status = element("span", "", "save-status");
  status.setAttribute("aria-live", "polite");
  button.addEventListener("click", save);
  row.append(button, status);
  card.append(label, row);
  return { textarea, button, status };
}

function lockCard(card, locked) {
  for (const control of card.querySelectorAll("input,select,textarea,button")) {
    control.disabled = locked || !state.signedIn;
  }
}

function renderDays() {
  if (!state.plan) return;
  const week = Number($("week").value);
  const query = $("search").value.trim().toLowerCase();
  const onlyIncomplete = $("incomplete").checked;
  const start = state.records.get("settings")?.value.startDate ?? "";
  const visible = state.plan.days.filter(day => {
    const value = state.records.get(dayKey(day.number))?.value ?? emptyDay();
    return (!week || day.week === week) &&
      (!query || `${day.section} ${day.tasks.map(task => task.text).join(" ")}`.toLowerCase().includes(query)) &&
      (!onlyIncomplete || !day.tasks.every(task => value[task.id]));
  });
  $("days").replaceChildren();
  $("day-summary").textContent = `${visible.length} days shown. ${state.signedIn ? "Checkboxes save immediately; notes use Save notes." : "Log in to save progress."}`;
  for (const day of visible) {
    const key = dayKey(day.number);
    const value = state.records.get(key)?.value ?? emptyDay();
    const card = element("article", undefined, "day-card");
    card.id = `day-${day.number}`;
    card.dataset.key = key;
    card.classList.toggle("complete", day.tasks.every(task => value[task.id]));
    const header = element("div", undefined, "card-header");
    const heading = element("div");
    heading.append(element("h2", `Day ${day.number}`), element("p", day.section, "muted"));
    const date = dateForDay(start, day.number);
    header.append(heading, element("span", date || day.weekday, "badge"));
    card.append(header);
    const inputs = new Map();
    let notes;
    const save = async () => {
      const next = {
        ...Object.fromEntries([...inputs].map(([id, input]) => [id, input.checked])),
        notes: notes.textarea.value
      };
      lockCard(card, true);
      notes.status.textContent = "Saving...";
      const ok = await persist(key, next);
      notes.status.textContent = ok ? "Saved" : "Not saved. See the message above.";
      if (!ok) {
        const previous = state.records.get(key)?.value ?? emptyDay();
        for (const [id, input] of inputs) input.checked = previous[id];
      }
      card.classList.toggle("complete", day.tasks.every(task => (state.records.get(key)?.value ?? emptyDay())[task.id]));
      lockCard(card, false);
    };
    for (const task of day.tasks) {
      const label = element("label", undefined, "task");
      const input = element("input");
      input.type = "checkbox";
      input.checked = value[task.id] === true;
      input.dataset.task = task.id;
      input.addEventListener("change", save);
      inputs.set(task.id, input);
      label.append(input, element("span", task.text));
      card.append(label);
    }
    notes = addNotes(card, key, value, save);
    lockCard(card, false);
    $("days").append(card);
  }
}

function renderMocks() {
  if (!state.plan) return;
  const query = $("mock-search").value.trim().toLowerCase();
  $("mocks").replaceChildren();
  for (const question of state.plan.questions) {
    if (query && !`${question.title} ${question.prompt} ${question.followups} ${question.criteria}`.toLowerCase().includes(query)) continue;
    const key = mockKey(question.number);
    const value = state.records.get(key)?.value ?? emptyMock();
    const card = element("article", undefined, "mock-card");
    card.dataset.key = key;
    card.append(element("h2", `Q${question.number}. ${question.title}`),
      element("p", question.prompt), element("p", `Follow-ups: ${question.followups}`, "muted"));
    const details = element("details");
    details.append(element("summary", "Reveal strong-answer criteria"), element("p", question.criteria));
    card.append(details);
    const row = element("div", undefined, "toolbar");
    const practicedLabel = element("label", undefined, "inline");
    const practiced = element("input");
    practiced.type = "checkbox";
    practiced.checked = value.practiced;
    practicedLabel.append(practiced, element("span", "Practiced"));
    const scoreLabel = element("label", "Self / reviewer score");
    const score = element("select");
    for (const [number, text] of [["", "Not scored"], ["0", "0 - Cannot explain yet"], ["1", "1 - Substantial help"], ["2", "2 - Mostly independent"], ["3", "3 - Independently defended"]]) {
      const option = element("option", text);
      option.value = number;
      score.append(option);
    }
    score.value = String(state.drafts.get(key)?.score ?? value.score ?? "");
    score.addEventListener("change", () => {
      state.drafts.set(key, { ...state.drafts.get(key), score: score.value });
    });
    scoreLabel.append(score);
    row.append(practicedLabel, scoreLabel);
    card.append(row);
    let notes;
    const save = async () => {
      lockCard(card, true);
      notes.status.textContent = "Saving...";
      const ok = await persist(key, {
        practiced: practiced.checked,
        score: score.value === "" ? null : Number(score.value),
        notes: notes.textarea.value
      });
      if (!ok) practiced.checked = (state.records.get(key)?.value ?? emptyMock()).practiced;
      notes.status.textContent = ok ? "Saved" : "Not saved. See the message above.";
      lockCard(card, false);
    };
    notes = addNotes(card, key, value, save);
    notes.button.textContent = "Save score & notes";
    practiced.addEventListener("change", save);
    lockCard(card, false);
    $("mocks").append(card);
  }
}

function render() {
  stats();
  $("start-date").value = state.records.get("settings")?.value.startDate ?? "";
  renderDays();
  renderMocks();
}

async function load() {
  try {
    const session = await request("session");
    const data = await request("progress");
    state.records = new Map(data.records.map(record => [record.key, record]));
    setAccount(session.username);
    notice("Progress loaded from Azure Table Storage.");
  } catch (error) {
    setAccount(null);
    state.records.clear();
    notice(error.status === 401 ? "Log in to save and sync your progress. You can browse the plan without logging in." : error.message, error.status !== 401);
  }
  render();
}

$("login-form").addEventListener("submit", async event => {
  event.preventDefault();
  $("login-submit").disabled = true;
  try {
    await request("login", "POST", { username: $("username").value, password: $("password").value });
    $("password").value = "";
    await load();
  } catch (error) {
    notice(error.message, true);
  } finally {
    $("login-submit").disabled = false;
  }
});
$("logout").addEventListener("click", async () => {
  if (state.drafts.size && !window.confirm("Sign out and discard unsaved notes?")) return;
  try {
    await request("logout", "POST", {});
    state.records.clear();
    state.drafts.clear();
    setAccount(null);
    render();
    notice("Logged out. Your saved progress remains in the database.");
  } catch (error) { notice(error.message, true); }
});
$("reload").addEventListener("click", load);
$("save-start").addEventListener("click", async () => {
  if (!$("start-date").checkValidity()) {
    $("start-date").reportValidity();
    return;
  }
  if (await persist("settings", { startDate: $("start-date").value })) renderDays();
});
$("today").addEventListener("click", () => {
  const number = currentDay(state.records.get("settings")?.value.startDate);
  $("week").value = String(Math.ceil(number / 7));
  $("search").value = "";
  $("incomplete").checked = false;
  switchTab("days");
  renderDays();
  $(`day-${number}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
});
$("export").addEventListener("click", () => {
  const payload = { version: 1, planId: state.plan.planId, exportedAt: new Date().toISOString(), records: [...state.records.values()] };
  const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
  const anchor = element("a");
  anchor.href = url;
  anchor.download = `architect-progress-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
function switchTab(tab) {
  for (const id of ["days", "mocks", "guide"]) {
    $(`${id}-view`).hidden = id !== tab;
    $(`tab-${id}`).classList.toggle("active", id === tab);
    $(`tab-${id}`).setAttribute("aria-pressed", String(id === tab));
  }
}
for (const tab of ["days", "mocks", "guide"]) $(`tab-${tab}`).addEventListener("click", () => switchTab(tab));
for (const id of ["week", "incomplete"]) $(id).addEventListener("change", renderDays);
$("search").addEventListener("input", renderDays);
$("mock-search").addEventListener("input", renderMocks);
window.addEventListener("beforeunload", event => {
  if (state.pending || state.drafts.size) { event.preventDefault(); event.returnValue = ""; }
});

async function start() {
  try {
    const response = await fetch("/plan.json");
    if (!response.ok) throw new Error("The plan data is missing. Run the build before deploying.");
    state.plan = await response.json();
    const all = element("option", "All 180 days"); all.value = "0"; $("week").append(all);
    for (let week = 1; week <= 26; week++) {
      const option = element("option", `Week ${week}${week === 26 ? " (final 5 days)" : ""}`);
      option.value = String(week);
      $("week").append(option);
    }
    $("week").value = "1";
    for (const source of state.plan.references) {
      const li = element("li");
      const link = element("a", source.title);
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      li.append(link);
      $("resources").append(li);
    }
    await load();
  } catch (error) { notice(error.message, true); }
}
start();
