/*
  ============================================
   app.js  --  draws everything on the page
  ============================================

  plan.js figures out WHAT this week is.
  This file turns that into things you can see and click.

  It also remembers which boxes you ticked, using something
  called localStorage: a tiny notepad your browser keeps.
  The notepad is labelled with the week, so when a new week
  starts the old ticks are ignored and you begin fresh.
*/

const STORAGE_KEY = "roman-dinner-v1";

/* ---------------------------------------------------------
   The notepad: save and load
   --------------------------------------------------------- */

function loadState(currentWeekKey) {
  const fresh = { week: currentWeekKey, nonce: 0, checked: [] };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    // Different week than last time? Then it is Monday-ish. Start over.
    if (!saved || saved.week !== currentWeekKey) return fresh;

    return { week: saved.week, nonce: saved.nonce || 0, checked: saved.checked || [] };
  } catch (err) {
    return fresh;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    /* Private browsing blocks saving. The page still works, it just forgets. */
  }
}

/* ---------------------------------------------------------
   Little helpers
   --------------------------------------------------------- */

const $ = (id) => document.getElementById(id);

/* Never drop text straight into HTML without cleaning it first. */
function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const shortDate = (d) => MONTHS[d.getMonth()] + " " + d.getDate();

function recipeSearchLink(name) {
  return "https://www.google.com/search?q=" + encodeURIComponent(name + " recipe dairy free");
}

/* ---------------------------------------------------------
   State for the page while it is open
   --------------------------------------------------------- */

let week;
let state;

/* ---------------------------------------------------------
   The bar at the top
   --------------------------------------------------------- */

function renderWeekMeta() {
  $("week-dates").textContent =
    "Week of " + shortDate(week.monday) + " – " + shortDate(week.sunday);

  const days = week.daysUntilReset;
  $("week-reset").textContent =
    days <= 1 ? "New plan tomorrow" : "New plan in " + days + " days";
}

/* ---------------------------------------------------------
   Hero: what is happening tonight
   --------------------------------------------------------- */

function renderTonight() {
  const today = week.days.find((d) => d.isToday) || week.days[0];
  const label = today.isToday ? "Tonight · " + today.day : today.day;

  $("tonight-label").textContent = label;

  if (today.takeout) {
    $("tonight-heading").innerHTML = '<span class="meal-emoji">🥡</span>Takeout night';
    $("tonight-blurb").textContent = "No cooking on Thursdays. That is the rule.";
    $("tonight-facts").innerHTML = "";
    return;
  }

  const recipe = today.recipe;

  $("tonight-heading").innerHTML =
    '<span class="meal-emoji">' + recipe.emoji + "</span>" + esc(recipe.name);
  $("tonight-blurb").textContent = recipe.blurb;

  $("tonight-facts").innerHTML = `
    <span class="fact">${recipe.minutes} minutes</span>
    <span class="fact">${recipe.ingredients.length} ingredients</span>
    <button type="button" class="btn btn-solid" data-jump="${esc(today.day)}">
      How to make it
    </button>
  `;

  const jump = $("tonight-facts").querySelector("[data-jump]");
  if (jump) {
    jump.addEventListener("click", () => openDay(today.day, true));
  }
}

/* ---------------------------------------------------------
   The seven day cards
   --------------------------------------------------------- */

function renderDays() {
  $("day-grid").innerHTML = week.days
    .map((day, index) => {
      const todayClass = day.isToday ? " is-today" : "";

      if (day.takeout) {
        return `
          <article class="day-card is-takeout${todayClass}" data-day="${esc(day.day)}">
            <div class="day-top day-top-static">
              <p class="day-name">${esc(day.day)}</p>
              <p class="day-date">${shortDate(day.date)}</p>
              <p class="day-meal"><span class="day-emoji">🥡</span>Takeout</p>
              <p class="day-time">Nobody cooks</p>
            </div>
          </article>
        `;
      }

      const r = day.recipe;
      return `
        <article class="day-card${todayClass}" data-day="${esc(day.day)}">
          <button class="day-top" type="button" aria-expanded="false" aria-controls="panel-${index}">
            <p class="day-name">${esc(day.day)}</p>
            <p class="day-date">${shortDate(day.date)}</p>
            <p class="day-meal"><span class="day-emoji">${r.emoji}</span>${esc(r.name)}</p>
            <p class="day-time">${r.minutes} min<span class="day-open">Show</span></p>
          </button>

          <div class="day-panel" id="panel-${index}" hidden>
            <p class="panel-blurb">${esc(r.blurb)}</p>

            <div class="panel-col">
              <h4 class="panel-head">What goes in it</h4>
              <ul class="ing-list">
                ${r.ingredients
                  .map((ing) => {
                    const words = describeIngredient({ ...ing });
                    return `<li class="ing" data-aisle="${ing.aisle}">
                      <span class="ing-amount">${esc(words.amount)}</span>
                      ${esc(words.name)}
                    </li>`;
                  })
                  .join("")}
              </ul>
            </div>

            <div class="panel-col">
              <h4 class="panel-head">How to cook it</h4>
              <ol class="step-list">
                ${r.steps.map((s) => "<li>" + esc(s) + "</li>").join("")}
              </ol>
            </div>

            <a class="recipe-link" href="${recipeSearchLink(r.name)}" target="_blank" rel="noopener">
              Look up the full recipe
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  // Make every card's button open and close its panel.
  $("day-grid")
    .querySelectorAll(".day-card:not(.is-takeout) .day-top")
    .forEach((button) => {
      button.addEventListener("click", () => {
        const isOpen = button.getAttribute("aria-expanded") === "true";
        setDayOpen(button, !isOpen);
      });
    });
}

function setDayOpen(button, open) {
  button.setAttribute("aria-expanded", String(open));
  button.closest(".day-card").classList.toggle("is-open", open);
  button.parentElement.querySelector(".day-panel").hidden = !open;
  button.querySelector(".day-open").textContent = open ? "Hide" : "Show";
}

function openDay(dayName, scroll) {
  const card = $("day-grid").querySelector(`.day-card[data-day="${dayName}"]`);
  if (!card) return;

  const button = card.querySelector(".day-top");
  if (button && button.tagName === "BUTTON") setDayOpen(button, true);

  if (scroll) card.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* ---------------------------------------------------------
   The receipt
   --------------------------------------------------------- */

function renderReceipt() {
  const shop = week.shopping;

  $("receipt-sub").textContent =
    shop.count + " things · " + week.dinners.length + " dinners · week of " + shortDate(week.monday);

  $("receipt-body").innerHTML = shop.sections
    .map(
      (section) => `
      <section class="aisle" data-aisle="${section.id}">
        <h3 class="aisle-head">
          <span class="aisle-name">${esc(section.label)}</span>
          <span class="aisle-count">${section.items.length}</span>
        </h3>
        <ul class="buy-list">
          ${section.items
            .map((item) => {
              const checked = state.checked.includes(item.id);
              return `
              <li class="buy-row${checked ? " is-checked" : ""}">
                <label>
                  <input type="checkbox" value="${esc(item.id)}" ${checked ? "checked" : ""} />
                  <span class="buy-box" aria-hidden="true"></span>
                  <span class="buy-name">${esc(item.name)}</span>
                  <span class="buy-dots" aria-hidden="true"></span>
                  <span class="buy-amount">${esc(item.amount)}</span>
                </label>
                <p class="buy-for">for ${esc(item.usedIn.join(", "))}</p>
              </li>`;
            })
            .join("")}
        </ul>
      </section>`
    )
    .join("");

  $("receipt-body")
    .querySelectorAll('input[type="checkbox"]')
    .forEach((box) => {
      box.addEventListener("change", () => {
        const id = box.value;

        if (box.checked && !state.checked.includes(id)) state.checked.push(id);
        if (!box.checked) state.checked = state.checked.filter((x) => x !== id);

        box.closest(".buy-row").classList.toggle("is-checked", box.checked);
        saveState(state);
        renderProgress();
      });
    });

  $("kitchen-list").innerHTML = shop.alreadyHome
    .map(
      (item) =>
        `<li data-aisle="${item.aisle}"><span class="kitchen-amount">${esc(item.amount)}</span> ${esc(item.name)}</li>`
    )
    .join("");

  renderProgress();
}

function renderProgress() {
  const total = week.shopping.count;
  const done = Math.min(state.checked.length, total);
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  $("progress-fill").style.width = percent + "%";
  $("progress-label").textContent =
    done === total && total > 0 ? "Everything is in the cart" : done + " of " + total + " in the cart";

  $("receipt").classList.toggle("is-complete", done === total && total > 0);
}

/* ---------------------------------------------------------
   Snacks
   --------------------------------------------------------- */

function renderSnacks() {
  $("snack-row").innerHTML = week.snacks
    .map((s) => `<li class="snack"><span class="snack-emoji">${s.emoji}</span>${esc(s.name)}</li>`)
    .join("");
}

/* ---------------------------------------------------------
   Buttons
   --------------------------------------------------------- */

function listAsText() {
  const lines = ["Shopping list — week of " + shortDate(week.monday), ""];

  week.shopping.sections.forEach((section) => {
    lines.push(section.label.toUpperCase());
    section.items.forEach((item) => lines.push("- " + item.amount + " " + item.name));
    lines.push("");
  });

  return lines.join("\n").trim();
}

function wireButtons() {
  $("copy-list").addEventListener("click", async (event) => {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(listAsText());
      button.textContent = "Copied";
    } catch (err) {
      button.textContent = "Could not copy";
    }
    setTimeout(() => (button.textContent = "Copy the list"), 1600);
  });

  $("clear-checks").addEventListener("click", () => {
    state.checked = [];
    saveState(state);
    renderReceipt();
  });

  // Surprise me: swap in a different set of six for this week only.
  $("surprise").addEventListener("click", () => {
    state.nonce = (state.nonce || 0) + 1;
    state.checked = []; // the list changed, so old ticks make no sense
    saveState(state);
    rebuild();
  });

  $("restore").addEventListener("click", () => {
    state.nonce = 0;
    state.checked = [];
    saveState(state);
    rebuild();
  });
}

/* ---------------------------------------------------------
   Build (and rebuild) the page
   --------------------------------------------------------- */

function rebuild() {
  week = buildWeek(new Date(), state.nonce);

  renderWeekMeta();
  renderTonight();
  renderDays();
  renderReceipt();
  renderSnacks();

  // Only offer "go back" once you have wandered off the real plan.
  $("restore").hidden = !state.nonce;
  document.body.classList.toggle("is-shuffled", Boolean(state.nonce));
}

function start() {
  // Work out the week once with no nonce, just to get its name for the notepad.
  const thisWeekKey = buildWeek(new Date(), 0).key;

  state = loadState(thisWeekKey);
  state.week = thisWeekKey;

  rebuild();
  wireButtons();
  saveState(state);

  document.body.classList.add("is-ready");
}

start();
