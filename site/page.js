// Draws working previews with the same day logic and texts as the real widgets.
const today = new Date();
const colour = (red) => (red ? "red" : "navy");
const event = (text) => `<p class="event">${text}</p>`;
const SAMPLE_EVENTS = ["3:00 PM  Dentist", "7:00 PM  Dinner with Lola"];
const CITY = cityNamed("", SKY);
// Partly cloudy: a sample, like the events.
const WEATHER = '<span class="weather"><svg viewBox="0 0 24 24" role="img" aria-label="Partly cloudy"><g transform="translate(8 -1) scale(.62)"><circle cx="12" cy="12" r="5"/><path d="M12 4.700v-2M12 19.300v2M4.700 12h-2M19.300 12h2M6.800 6.800L5.400 5.400M17.200 6.800l1.400-1.400M6.800 17.200l-1.400 1.400M17.200 17.200l1.400 1.400"/></g><path d="M5.650 21.150a4.370 4.370 0 0 1-.47-8.700A5.700 5.700 0 0 1 16.100 13.840 3.800 3.800 0 0 1 15.630 21.150z" stroke="none"/></svg>31°</span>';
const moon = (phase) => (phase < 0 ? "" : `<i class="moon phase-${phase}" role="img" aria-label="${MOONS[phase]}"></i>`);

const button = (by, name, text) => `<button type="button" data-go="${by}" aria-label="${name}">${text}</button>`;

function band(day, small, browsing) {
  const year = `<span class="year">${day.year}</span>`;
  const last = small || browsing ? year : `<span class="year">${WEATHER}</span>`;
  const name = small ? day.month.slice(0, 3) : day.month;
  const month = small && browsing
    ? `<button type="button" class="month" data-go="0" aria-label="${day.month}, back to today">${name}</button>`
    : `<span class="month">${name}</span>`;
  return `<div class="band">${small ? "" : year}${month}${last}</div>`;
}

const cells = (tide) => `<td>${clock(tide)}</td><td>${metres(tide)}</td>`;
const tideRow = (name, red, content) => `<tr class="${colour(red)}"><th>${name}</th>${content}</tr>`;

// A line for each high and low, or across in two lines.
function tideTable({ high, low }, title, across) {
  const count = Math.max(high.length, low.length);
  const rows = (name, red, tides) => (across
    ? tideRow(name, red, Array.from({ length: count }, (_, i) => cells(tides[i])).join(""))
    : tides.map((tide, i) => tideRow(i ? "" : name, red, cells(tide))).join(""));
  return `<div class="tides"><p>${title}</p><table>${rows("High", false, high)}${rows("Low", true, low)}</table></div>`;
}

function monthTable(date) {
  const moons = moonBoxes(date, SKY.moon);
  const box = ([phase, ...days]) => `${moon(phase)}${MONTHS[date.getMonth()].slice(0, 3)} ${days.join(", ")}`;
  const empty = (i) => (moons[i] ? `<td class="moon-box">${box(moons[i])}</td>` : "<td></td>");
  const row = (week, n) => `<tr>${week.map((cell, i) => (cell ? `<td class="${colour(cell.red)}"${cell.today ? ' aria-current="date"' : ""}><button type="button" data-day="${cell.day}" aria-pressed="${cell.day === date.getDate()}">${cell.day}</button></td>` : empty(n * 7 + i))).join("")}</tr>`;
  return `<table class="grid"><thead><tr>${WEEKDAYS.map((name) => `<th>${name.slice(0, 3)}</th>`).join("")}</tr></thead><tbody>${monthWeeks(date, today, HOLIDAYS).map(row).join("")}</tbody></table>`;
}

function draw(widget, date) {
  const kind = widget.dataset.preview;
  const large = kind === "large" || kind === "quiet";
  const unit = large ? "month" : "day";
  const browsing = date !== today;
  const otherMonth = large && !sameMonth(date, today);
  const day = dayInfo(date, HOLIDAYS);
  const holiday = otherMonth ? monthHolidays(date, HOLIDAYS) : day.holiday;
  const holidayLine = holiday ? `<div class="holiday red">${holiday}</div>` : "";
  const [tagalog, english] = sayingFor(date, SAYINGS, day.holiday);
  const saying = `<p class="saying">${tagalog}</p><p class="meaning">${english}</p>`;
  const phase = moonOn(date, SKY.moon);
  const tides = tidesOn(date, CITY, SKY);
  const title = large && browsing ? `${CITY}, ${day.month.slice(0, 3)} ${day.day}` : `Tides in ${CITY}`;
  const previous = button(-1, `Previous ${unit}`, "‹");
  const next = button(1, `Next ${unit}`, "›");
  const buttons = `<div class="buttons">${previous}${button(0, "Today", "Today")}${next}</div>`;

  let body;
  if (large) {
    const notes = otherMonth ? holidayLine || saying : holidayLine + (kind === "quiet" || browsing ? saying : SAMPLE_EVENTS.map(event).join(""));
    body = `${monthTable(date)}<div class="foot"><div class="notes${otherMonth ? " month-notes" : ""}">${notes}</div>${tideTable(tides, title)}</div>${buttons}`;
  } else {
    body = `<div class="today ${colour(day.red)}"><div class="weekday">${day.weekday}</div><div class="number">${day.day}</div>${holidayLine}${kind === "medium" && phase >= 0 ? `<div class="phase">${moon(phase)}${MOONS[phase]}</div>` : ""}</div>`;
    if (kind === "medium") {
      const notes = browsing ? saying : SAMPLE_EVENTS.map(event).join("");
      body = `<div class="columns">${body}<div class="side"><div class="notes">${notes}</div>${tideTable(tides, title, true)}${buttons}</div></div>`;
    } else {
      body = `<div class="columns">${previous}${body}${next}${moon(phase)}${browsing ? "" : WEATHER}</div><div class="day-tides"><div>High ${clock(dayTide(tides.high))}&ensp;${metres(dayTide(tides.high))}</div><div class="red">Low ${clock(dayTide(tides.low))}&ensp;${metres(dayTide(tides.low))}</div></div>`;
    }
  }
  widget.innerHTML = band(day, kind === "small", browsing) + body;

  const show = (target) => draw(widget, target.toDateString() === today.toDateString() ? today : target);
  for (const control of widget.querySelectorAll("[data-day]")) {
    control.addEventListener("click", () => {
      show(new Date(date.getFullYear(), date.getMonth(), Number(control.dataset.day)));
      widget.querySelector(`[data-day="${control.dataset.day}"]`).focus({ preventScroll: true });
    });
  }
  for (const control of widget.querySelectorAll("[data-go]")) {
    const by = Number(control.dataset.go);
    const target = by ? step(date, today, unit, by, HOLIDAYS) : today;
    control.disabled = !target;
    control.addEventListener("click", () => {
      show(target);
      (widget.querySelector(`[data-go="${by}"]:enabled`) || widget.querySelector("[data-go]:enabled")).focus({ preventScroll: true });
    });
  }
}
const icons = document.createElement("style");
icons.textContent = MOON_ICONS.map((png, i) => `.phase-${i} { mask-image: url(data:image/png;base64,${png}); -webkit-mask-image: url(data:image/png;base64,${png}); }`).join("\n");
document.head.append(icons);
for (const widget of document.querySelectorAll("[data-preview]")) draw(widget, today);

// Loaded ahead of the tap: Safari only allows copying directly inside it.
let script = "";
fetch("downloads/kalendaryo.js").then((r) => (r.ok ? r.text() : "")).then((text) => { script = text; }).catch(() => {});

document.getElementById("copy").addEventListener("click", async () => {
  const status = document.getElementById("copy-status");
  try {
    if (!script) throw new Error("Script not loaded");
    await navigator.clipboard.writeText(script);
    status.textContent = "Copied. Now paste it into a new script in Scriptable.";
  } catch (error) {
    status.innerHTML = 'Copying did not work. <a href="downloads/kalendaryo.js">Open the script</a> and copy it from there.';
  }
});
