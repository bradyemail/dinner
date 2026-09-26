# Dinner This Week

A weekly dinner planner at **https://www.footbolzano.com/roman/dinner**

It picks 6 dinners, skips Thursday because that is takeout night, and adds up
everything you need into one shopping list you can take to the store.

It resets by itself every Monday. Nobody has to press anything.

## The rules it follows

- 6 cooked dinners: Monday, Tuesday, Wednesday, Friday, Saturday, Sunday
- Thursday is takeout. It still shows up so nobody plans a meal for it.
- No dairy anywhere. No milk, butter, cheese, cream, or yogurt.
- No dinner repeats for 4 weeks. All 24 get used, then the deck reshuffles.
- The same week always shows the same plan, so the shopping list is safe to
  trust on Saturday even though you looked at it on Monday.

## Files

| File | Language | Job |
|------|----------|-----|
| `index.html` | HTML | The shape of the page. Mostly empty boxes. |
| `style.css` | CSS | Colors, fonts, the paper receipt |
| `recipes.js` | JavaScript | **The cookbook. Edit this one.** |
| `plan.js` | JavaScript | Picks the week and adds up the shopping list |
| `app.js` | JavaScript | Draws it all and remembers your checkmarks |

No server needed. It is just files, so you can open `index.html` straight from
your computer and it works.

## The colors mean something

Each color is a part of the supermarket, so you can find things by color
instead of reading the whole list:

- green = produce
- tan = bakery
- red = meat and fish
- yellow = pantry
- blue = frozen

## Add a dinner

1. Open `recipes.js`
2. Copy any block between `{` and `}`
3. Paste it at the bottom of the list and change the words
4. Save, then refresh the browser

Keep it dairy free. Every ingredient needs an `aisle` so it knows where in the
store to put it.

Adding 6 more dinners means 5 weeks go by before anything repeats instead of 4.

## Version one

The files you wrote first are still here, untouched:

- `dinner.py` — the Python version that printed the plan in the terminal
- `html1` — the page of days
- `html2` — the checkbox list

Every idea in those three files made it into the website: the random dinners,
the days with Thursday missing, the grocery list that skips repeats, the
snacks, and the checkboxes.

## Things to try

1. Change `--paper` in `style.css` and watch the receipt change color
2. Add your own snack to the `SNACKS` list at the bottom of `recipes.js`
3. Change `TAKEOUT_DAY` in `plan.js` to move takeout night to a different day
4. Press "Surprise me" to see a different week, then press "Back to this
   week's plan" to undo it
