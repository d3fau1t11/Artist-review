"use strict";
const byId = (id) => document.getElementById(id);
function element(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
const choices = [
  ["meets", "yes"],
  ["misses", "no"],
  ["uncertain", "unsure"],
];
const allowed = (value) => choices.some(([key]) => key === value);
const round = new URLSearchParams(location.search).get("round");
const focused = round === "width-proportion";
const artwork = round === "paint-artwork-v1";
const studyPath = focused || artwork ? "./rounds/" + round + "/study.json" : "./study.json";
const drawingsPath = focused || artwork ? "./rounds/" + round + "/drawings/" : "./assets/drawings/";
const returnName = focused || artwork ? "artist-review-" + round + ".json" : "artist-review.json";
let study, state, storageKey;
let canSave = true;
const language = () => copy[state.lang];

function readDraft() {
  const draft = {
    lang: "am",
    index: 0,
    answers: {},
    notes: {},
    practice: "",
    missed: "",
    name: "",
    attest: false,
  };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || typeof saved !== "object") return draft;
    if (saved.lang === "en") draft.lang = "en";
    if (Number.isInteger(saved.index))
      draft.index = Math.max(0, Math.min(study.cases.length, saved.index));
    for (const sample of study.cases) {
      for (const rule of sample.criteria) {
        const value = saved.answers?.[sample.id]?.[rule.id];
        if (allowed(value)) (draft.answers[sample.id] ??= {})[rule.id] = value;
      }
      if (typeof saved.notes?.[sample.id] === "string")
        draft.notes[sample.id] = saved.notes[sample.id].slice(0, 2000);
    }
    for (const key of ["practice", "missed", "name"]) {
      if (typeof saved[key] === "string")
        draft[key] = saved[key].slice(0, key === "name" ? 80 : 2000);
    }
    draft.attest = saved.attest === true;
  } catch {
    canSave = false;
  }
  return draft;
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    canSave = true;
  } catch {
    canSave = false;
  }
  byId("saved").textContent = canSave ? language().saved : language().unsaved;
}
function progress() {
  const n = study.cases.reduce((sum, s) => sum + s.criteria.length, 0);
  const answered = study.cases.reduce(
    (sum, s) =>
      sum +
      s.criteria.filter((c) => allowed(state.answers[s.id]?.[c.id])).length,
    0,
  );
  byId("progress-text").textContent = language().progress(answered, n);
  const bar = byId("progress");
  bar.max = n;
  bar.value = answered;
  bar.setAttribute("aria-label", language().progressLabel);
}
function question(rule) {
  const t = language(),
    n = Math.round(rule.minimum * 100);
  const map = {
    "path-coverage": t.coverage(n),
    "path-adherence": t.adherence(n),
    "landmark-coverage": t.landmarks,
    "stroke-width": t.width,
    enclosure: t.closure,
    "bounds-proportion": t.proportion,
  };
  return map[rule.id];
}
function board(label, path, guide, sample) {
  const figure = element("figure", undefined, guide ? "guide" : "observed");
  const caption = element("figcaption", undefined, "board-title");
  caption.append(element("span", undefined, "swatch"), label);
  const frame = element("div", undefined, "board"),
    img = element("img");
  img.src = path;
  img.width = sample.width;
  img.height = sample.height;
  img.alt = label + " · " + (artwork ? sample.title[state.lang] : language().titles[sample.exercise]);
  img.addEventListener("error", () => {
    if (img.isConnected)
      byId("message").textContent =
        state.lang === "am"
          ? "ምስሉ አልተጫነም። ገጹን ዳግም ይክፈቱ።"
          : "The image could not load. Please reload the page.";
  });
  frame.append(img);
  figure.append(caption, frame);
  return figure;
}
function inputField(parent, labelText, key, current, multiline, onEdit) {
  const label = element("label", labelText);
  const field = element(multiline ? "textarea" : "input");
  if (!multiline) field.type = "text";
  field.id = key;
  field.maxLength = multiline ? 2000 : 80;
  field.value = current || "";
  field.addEventListener("input", () => {
    onEdit(field.value);
    save();
  });
  label.append(field);
  parent.append(label);
  return field;
}
function samplePage(parent, sample) {
  const t = language();
  const boards = element("div", undefined, "boards");
  if (artwork) boards.classList.add("single-board");
  else boards.append(board(t.guide, "./assets/guides/" + sample.exercise + ".png", true, sample));
  boards.append(board(t.drawing, drawingsPath + sample.id + ".png", false, sample));
  parent.append(boards);
  if (!artwork)
    parent.append(element("p", t.legend + (sample.hasProbe ? t.probe : ""), "caption"));
  parent.append(element("h2", t.questions));
  for (const rule of sample.criteria) {
    const group = element("fieldset");
    group.dataset.metric = rule.id;
    group.append(element("legend", artwork ? rule.question[state.lang] : question(rule)));
    const options = element("div", undefined, "options");
    for (const [value, label] of choices) {
      const option = element("label", undefined, "option"),
        radio = element("input");
      radio.type = "radio";
      radio.name = rule.id;
      radio.value = value;
      radio.checked = state.answers[sample.id]?.[rule.id] === value;
      radio.addEventListener("change", () => {
        (state.answers[sample.id] ??= {})[rule.id] = value;
        state.attest = false;
        byId("message").textContent = "";
        progress();
        save();
      });
      option.append(radio, element("span", t[label]));
      options.append(option);
    }
    group.append(options);
    parent.append(group);
  }
  const notes = element("details", undefined, "notes");
  notes.append(element("summary", t.note));
  notes.open = Boolean(state.notes[sample.id]);
  const field = inputField(
    notes,
    t.note,
    "drawing-note",
    state.notes[sample.id],
    true,
    (v) => {
      state.notes[sample.id] = v;
    },
  );
  field.parentElement.firstChild.textContent = "";
  field.setAttribute("aria-label", t.note);
  parent.append(notes);
}
function finishPage(parent) {
  const t = language(),
    area = element("div", undefined, "finish");
  if (!focused) {
    inputField(area, t.feedback1, "practice", state.practice, true, (v) => {
      state.practice = v;
    });
    inputField(area, t.feedback2, "missed", state.missed, true, (v) => {
      state.missed = v;
    });
  }
  inputField(area, t.name, "reviewer", state.name, false, (v) => {
    state.name = v;
    state.attest = false;
    byId("attest").checked = false;
  });
  const label = element("label", undefined, "attest"),
    box = element("input");
  box.type = "checkbox";
  box.id = "attest";
  box.checked = state.attest;
  box.addEventListener("change", () => {
    state.attest = box.checked;
    save();
  });
  label.append(box, t.attest);
  area.append(label, element("p", t.privacy, "caption"));
  parent.append(area);
}
function render(focus = false) {
  const t = language(),
    n = study.cases.length,
    end = state.index === n,
    sample = study.cases[state.index];
  document.documentElement.lang = state.lang;
  document.title = t.brand + " · " + (artwork ? study.title[state.lang] : "Drawing Foundations");
  byId("am").setAttribute("aria-pressed", String(state.lang === "am"));
  byId("en").setAttribute("aria-pressed", String(state.lang === "en"));
  byId("brand").textContent = t.brand;
  byId("step").textContent = end ? t.finalStep : t.step(state.index + 1, n);
  const finishTitle = focused ? t.finalStep : t.finalTitle;
  byId("title").textContent = end
    ? finishTitle
    : artwork ? sample.title[state.lang] : t.titles[sample.exercise];
  const quick =
    state.lang === "am"
      ? " ለእያንዳንዱ ጥያቄ መልስ ይምረጡ። በመጨረሻ መልሶችዎን አውርደው ይላኩ።"
      : " Choose an answer for each question. At the end, download your answers and send the file back.";
  if (end) {
    byId("intro").textContent = focused ? t.focusedFinish : t.finalIntro;
  } else {
    const intents = focused ? t.focusedIntents : t.intents;
    byId("intro").textContent =
      (artwork ? sample.intent[state.lang] : intents[sample.exercise]) +
      (state.index === 0 ? quick : "");
  }
  byId("help-title").textContent = t.help;
  byId("help-text").textContent = artwork ? study.instructions[state.lang] : t.instructions;
  byId("help").hidden = end;
  byId("message").textContent = "";
  const content = byId("content");
  content.replaceChildren();
  if (end) finishPage(content);
  else samplePage(content, sample);
  byId("back").hidden = state.index === 0;
  byId("back").textContent = t.back;
  byId("next").textContent = end
    ? t.download
    : state.index === n - 1
      ? t.finish
      : t.next;
  byId("saved").textContent = canSave ? t.saved : t.unsaved;
  progress();
  if (focus) {
    byId("title").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
function go(index) {
  state.index = index;
  save();
  render(true);
}
function warn(text, field) {
  byId("message").textContent = text;
  if (field) field.focus();
}
function incomplete(sample) {
  return sample.criteria.find(
    (c) => !allowed(state.answers[sample.id]?.[c.id]),
  );
}
function download() {
  const t = language(),
    missing = study.cases.findIndex((s) => incomplete(s));
  if (missing >= 0) {
    go(missing);
    warn(
      t.missing,
      document.querySelector(
        'fieldset[data-metric="' +
          incomplete(study.cases[missing]).id +
          '"] input',
      ),
    );
    return;
  }
  if (!state.name.trim()) {
    warn(t.needName, byId("reviewer"));
    return;
  }
  if (!state.attest) {
    warn(t.needAttest, byId("attest"));
    return;
  }
  const review = {
    schema_version: 1,
    protocol: study.protocol,
    dataset_sha256: study.digest,
    source: "human",
    reviewer: state.name.trim(),
    reviewed_on: new Date().toISOString().slice(0, 10),
    independent_visual_review: true,
    judgments: state.answers,
  };
  const notes = Object.fromEntries(
    Object.entries(state.notes).filter(([, value]) => value.trim()),
  );
  const file = {
    schema: "artist-review-return-v1",
    g4_review: review,
    artist_feedback: {
      language: state.lang,
      drawing_notes: notes,
      practice_advice: state.practice.trim(),
      other_observations: state.missed.trim(),
    },
  };
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(file, null, 2) + "\n"], {
      type: "application/json",
    }),
  );
  const link = element("a");
  link.href = url;
  link.download = returnName;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  byId("message").textContent = t.complete(returnName);
  byId("message").focus();
}
async function start() {
  if (round && !focused && !artwork) throw Error("unknown study");
  const response = await fetch(studyPath);
  if (!response.ok) throw Error("study");
  study = await response.json();
  storageKey = "artist-review:v1:" + study.digest;
  state = readDraft();
  for (const lang of ["am", "en"])
    byId(lang).addEventListener("click", () => {
      state.lang = lang;
      save();
      render();
    });
  byId("form").addEventListener("submit", (e) => e.preventDefault());
  byId("back").addEventListener("click", () =>
    go(Math.max(0, state.index - 1)),
  );
  byId("next").addEventListener("click", () => {
    if (state.index === study.cases.length) {
      download();
      return;
    }
    const missing = incomplete(study.cases[state.index]);
    if (missing) {
      warn(
        language().missing,
        document.querySelector(
          'fieldset[data-metric="' + missing.id + '"] input',
        ),
      );
      return;
    }
    const images = [...document.querySelectorAll(".board img")];
    if (images.some((img) => !img.complete || img.naturalWidth === 0)) {
      warn(
        artwork
          ? state.lang === "am" ? "ሥዕሉ እስኪታይ ይጠብቁ።" : "Wait for the drawing to load."
          : state.lang === "am" ? "ሁለቱም ምስሎች እስኪታዩ ይጠብቁ።" : "Wait for both drawings to load.",
        byId("message"),
      );
      return;
    }
    go(state.index + 1);
  });
  render();
  byId("loading").hidden = true;
  byId("workspace").hidden = false;
  byId("app").setAttribute("aria-busy", "false");
}
start().catch(() => {
  byId("loading").textContent =
    "ጥያቄዎቹ አልተጫኑም። ገጹን ዳግም ይክፈቱ። / The questions could not load. Please reload the page.";
  byId("app").setAttribute("aria-busy", "false");
});
