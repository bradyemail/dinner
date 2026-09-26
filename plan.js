/*
  ============================================
   plan.js  --  the brain
  ============================================

  This file answers three questions:

    1. What week is it right now?
    2. Which 6 dinners belong to this week?
    3. Add up every ingredient into one shopping list.

  THE IMPORTANT IDEA: the plan is not random every time you load
  the page. If it were, you would get a different dinner every time
  you hit refresh, and the shopping list would be useless.

  Instead the week itself is the "seed". Every day from Monday to
  Sunday gives the same answer. When the next Monday arrives the
  seed changes, so a brand new week appears all by itself.
*/

/* Which days do we cook? Thursday is takeout night, so it is not here. */
const COOK_DAYS = ["Monday", "Tuesday", "Wednesday", "Friday", "Saturday", "Sunday"];
const TAKEOUT_DAY = "Thursday";

/* The supermarket, in the order you actually walk through it. */
const AISLES = [
  { id: "produce", label: "Produce" },
  { id: "bakery", label: "Bakery" },
  { id: "meat", label: "Meat & Fish" },
  { id: "pantry", label: "Pantry" },
  { id: "frozen", label: "Frozen" },
];

/* A few words that do not just add an "s" on the end. */
const IRREGULAR_PLURALS = {
  "tomato": "tomatoes",
  "russet potato": "russet potatoes",
  "sweet potato": "sweet potatoes",
  "corn on the cob": "ears of corn",
};

/* Short units like lb and tbsp never change: "3 lb", not "3 lbs". */
const UNITS_THAT_NEVER_CHANGE = new Set(["lb", "oz", "tbsp", "tsp", "pkg"]);

/* ---------------------------------------------------------
   Part 1: what week is it?
   --------------------------------------------------------- */

/*
  Every week in the world has a number, 1 to 52. This finds the
  number for any date, the same way the rest of the world counts
  weeks (weeks start on Monday).
*/
function isoWeekOf(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const weekday = d.getUTCDay() || 7; // Sunday is 0, so turn it into 7
  d.setUTCDate(d.getUTCDate() + 4 - weekday); // hop to Thursday of this week
  const jan1 = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d - jan1) / 86400000 + 1) / 7);
  return { year: d.getUTCFullYear(), week };
}

/* Walk backwards to the Monday that starts this week. */
function mondayOf(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const weekday = d.getDay() || 7;
  d.setDate(d.getDate() - (weekday - 1));
  return d;
}

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

/* ---------------------------------------------------------
   Part 2: controlled randomness

   A normal random number is different every time. We want random
   numbers that are ALWAYS THE SAME for the same week. So we turn
   the week into a number (the seed) and build our own dice from it.
   --------------------------------------------------------- */

/* Turn any text into a number. Same text in, same number out. */
function hashText(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/* Our own dice. Give it a seed and it rolls the same way forever. */
function makeDice(seed) {
  let state = seed >>> 0;
  return function roll() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Shuffle a list using our dice, so the shuffle is repeatable. */
function shuffleWithDice(list, roll) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(roll() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/* ---------------------------------------------------------
   Part 3: pick this week's dinners

   We deal the cookbook out like a deck of cards. 24 dinners,
   6 per week, means 4 weeks before any dinner comes back around.
   Then the deck gets shuffled again and the cycle restarts.
   --------------------------------------------------------- */

const PER_WEEK = COOK_DAYS.length;                                          // 6 dinners
const WEEKS_PER_CYCLE = Math.max(1, Math.floor(RECIPES.length / PER_WEEK)); // 24 / 6 = 4 weeks

/* Cut 6 dinners out of the deck. Slot 0 is the first 6, slot 1 the next 6... */
function handFromDeck(deck, slot) {
  return deck.slice(slot * PER_WEEK, slot * PER_WEEK + PER_WEEK);
}

/*
  Shuffle the whole cookbook into a deck of 24.

  "avoid" is last week's dinners. After shuffling we walk the first 6
  cards and swap any of them with a card from the back of the deck, so
  nothing you just ate lands on you again straight away. Swapping keeps
  all 24 dinners in the deck, just in different places, so the promise
  that no dinner repeats inside 4 weeks is safe.

  There are always enough safe cards: 6 to avoid out of 24 leaves 18.
*/
function dealDeck(year, cycle, nonce, avoid) {
  const roll = makeDice(hashText(year + "-" + cycle + "-" + nonce));
  const deck = shuffleWithDice(RECIPES, roll);

  for (let front = 0; front < PER_WEEK; front++) {
    if (!avoid.includes(deck[front].name)) continue;

    for (let back = PER_WEEK; back < deck.length; back++) {
      if (avoid.includes(deck[back].name)) continue;
      [deck[front], deck[back]] = [deck[back], deck[front]];
      break;
    }
  }

  return deck;
}

/*
  Each deck lasts 4 weeks, and each deck needs to know how the one
  before it ended. So we start at the first deck of the year and walk
  forward to the one we want.

  (The very first week of January starts a fresh deck with nothing to
  avoid, so once a year a dinner could land on New Year's week twice
  in a row. Nobody is going to notice that.)
*/
function deckForCycle(year, cycle, nonce) {
  let deck = dealDeck(year, 0, nonce, []);

  for (let c = 1; c <= cycle; c++) {
    const endOfLastDeck = handFromDeck(deck, WEEKS_PER_CYCLE - 1).map((r) => r.name);
    deck = dealDeck(year, c, nonce, endOfLastDeck);
  }

  return deck;
}

function pickDinners(weekId, nonce) {
  const weekIndex = weekId.week - 1; // week 1 of the year is index 0
  const cycle = Math.floor(weekIndex / WEEKS_PER_CYCLE);
  const slot = weekIndex % WEEKS_PER_CYCLE;

  // "nonce" is bumped by the Surprise me button. Normally it is 0.
  return handFromDeck(deckForCycle(weekId.year, cycle, nonce), slot);
}

function pickSnacks(weekId, nonce) {
  const roll = makeDice(hashText("snacks-" + weekId.year + "-" + weekId.week + "-" + nonce));
  return shuffleWithDice(SNACKS, roll).slice(0, 3);
}

/* ---------------------------------------------------------
   Part 4: add up the shopping list

   Three dinners might each need chicken. We do not want chicken
   written down three times, we want one line that says how much
   chicken to buy in total.
   --------------------------------------------------------- */

function pluralize(word, qty) {
  // Half a cup is still "cup", not "cups".
  if (qty <= 1) return word;
  if (IRREGULAR_PLURALS[word]) return IRREGULAR_PLURALS[word];
  if (/(s|x|ch|sh)$/.test(word)) return word + "es";
  if (/[^aeiou]y$/.test(word)) return word.slice(0, -1) + "ies";
  return word + "s";
}

/* People read "1½ lb" faster than "1.5 lb". */
function formatQty(qty) {
  const whole = Math.floor(qty);
  const bit = +(qty - whole).toFixed(2);
  const fractions = { 0.25: "¼", 0.33: "⅓", 0.5: "½", 0.67: "⅔", 0.75: "¾" };
  const symbol = fractions[bit];

  if (!symbol) return String(+qty.toFixed(2));
  return whole === 0 ? symbol : whole + symbol;
}

/* Turn one totalled-up ingredient into the words on the receipt. */
function describeIngredient(entry) {
  const amount = formatQty(entry.qty);

  if (entry.unit) {
    const unit = UNITS_THAT_NEVER_CHANGE.has(entry.unit)
      ? entry.unit
      : pluralize(entry.unit, entry.qty);
    return { amount: amount + " " + unit, name: entry.item };
  }

  // No unit means you just count them: "3 limes"
  return { amount, name: entry.count ? pluralize(entry.item, entry.qty) : entry.item };
}

/*
  One recipe might ask for spaghetti in pounds and another in ounces.
  On the shopping list that has to end up as ONE line, so weights all
  get turned into pounds before we add anything up.
*/
function toPounds(ing) {
  if (ing.unit === "oz") return { ...ing, qty: ing.qty / 16, unit: "lb" };
  return ing;
}

function buildShoppingList(dinners) {
  const totals = new Map();

  dinners.forEach((recipe) => {
    recipe.ingredients.forEach((raw) => {
      const ing = toPounds(raw);

      // Same item AND same unit can be added together. "1 lb" + "0.5 lb".
      const key = ing.item + "|" + (ing.unit || "") + "|" + ing.aisle;
      const found = totals.get(key);

      if (found) {
        found.qty += ing.qty;
        found.usedIn.push(recipe.name);
      } else {
        totals.set(key, { ...ing, qty: ing.qty, usedIn: [recipe.name] });
      }
    });
  });

  const entries = [...totals.values()].map((entry) => {
    const words = describeIngredient(entry);
    return {
      id: entry.item + "|" + (entry.unit || ""),
      amount: words.amount,
      name: words.name,
      aisle: entry.aisle,
      staple: Boolean(entry.staple),
      usedIn: [...new Set(entry.usedIn)],
    };
  });

  // Things you buy go on the receipt. Things you own go in a side note.
  const toBuy = entries.filter((e) => !e.staple);
  const alreadyHome = entries.filter((e) => e.staple);

  // Group the receipt by aisle, in walking order, A-Z inside each aisle.
  const sections = AISLES.map((aisle) => ({
    ...aisle,
    items: toBuy
      .filter((item) => item.aisle === aisle.id)
      .sort((a, b) => a.name.localeCompare(b.name)),
  })).filter((section) => section.items.length > 0);

  return {
    sections,
    alreadyHome: alreadyHome.sort((a, b) => a.name.localeCompare(b.name)),
    count: toBuy.length,
  };
}

/* ---------------------------------------------------------
   Part 5: put the whole week together
   --------------------------------------------------------- */

function buildWeek(today, nonce = 0) {
  const weekId = isoWeekOf(today);
  const monday = mondayOf(today);
  const dinners = pickDinners(weekId, nonce);

  // Walk Monday through Sunday and hand out the dinners in order.
  const allDayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  let nextDinner = 0;

  const days = allDayNames.map((dayName, offset) => {
    const date = addDays(monday, offset);
    const isToday = date.toDateString() === today.toDateString();

    if (dayName === TAKEOUT_DAY) {
      return { day: dayName, date, isToday, takeout: true };
    }
    return { day: dayName, date, isToday, recipe: dinners[nextDinner++] };
  });

  const sunday = addDays(monday, 6);
  const daysUntilReset = Math.round((addDays(monday, 7) - new Date(today.toDateString())) / 86400000);

  return {
    key: weekId.year + "-W" + String(weekId.week).padStart(2, "0"),
    weekNumber: weekId.week,
    monday,
    sunday,
    daysUntilReset,
    days,
    dinners,
    snacks: pickSnacks(weekId, nonce),
    shopping: buildShoppingList(dinners),
  };
}
