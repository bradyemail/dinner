/*
  ============================================
   recipes.js  --  the cookbook
  ============================================

  This is the ONLY file you need to touch to add a new dinner.
  Copy any block below, paste it at the bottom, and change the words.

  Every dinner needs:
    name        what shows up on the card
    emoji       a little picture
    minutes     how long it takes to cook
    blurb       one sentence about the meal
    ingredients the stuff you buy  (see the note below)
    steps       how to make it

  An ingredient looks like this:
    { item: "ground beef", qty: 1, unit: "lb", aisle: "meat" }

  aisle  = where it lives in the supermarket. Pick one of:
             "produce"  fruits and vegetables
             "bakery"   bread and buns
             "meat"     meat and fish
             "pantry"   cans, boxes, jars, rice, noodles
             "frozen"   the freezer aisle

  count: true  means you can count them, so the list can say
               "3 limes" instead of "3 lime".

  staple: true means it already lives in your kitchen (salt, oil),
               so it goes in the small "check your kitchen" list
               instead of the big shopping receipt.

  NOTHING IN HERE HAS DAIRY. No milk, no butter, no cheese, no cream.
  If you add a dinner, keep it that way.
*/

const RECIPES = [
  {
    name: "Beef Tacos",
    emoji: "🌮",
    minutes: 25,
    blurb: "Warm shells and seasoned beef, then everybody builds their own.",
    ingredients: [
      { item: "ground beef", qty: 1, unit: "lb", aisle: "meat" },
      { item: "taco shell", qty: 12, aisle: "pantry", count: true },
      { item: "taco seasoning", qty: 1, unit: "pkg", aisle: "pantry" },
      { item: "romaine lettuce", qty: 1, unit: "head", aisle: "produce" },
      { item: "tomato", qty: 2, aisle: "produce", count: true },
      { item: "avocado", qty: 1, aisle: "produce", count: true },
      { item: "lime", qty: 2, aisle: "produce", count: true },
      { item: "salsa", qty: 1, unit: "jar", aisle: "pantry" },
    ],
    steps: [
      "Cook the ground beef in a big pan until no pink is left, about 8 minutes.",
      "Stir in the taco seasoning and a splash of water. Let it bubble 2 minutes.",
      "Chop the lettuce and tomatoes. Slice the avocado and cut the limes.",
      "Warm the shells, then let everyone fill their own.",
    ],
  },

  {
    name: "Spaghetti and Meat Sauce",
    emoji: "🍝",
    minutes: 30,
    blurb: "The classic. Make extra, because it is better the next day.",
    ingredients: [
      { item: "spaghetti", qty: 1, unit: "lb", aisle: "pantry" },
      { item: "ground beef", qty: 1, unit: "lb", aisle: "meat" },
      { item: "marinara sauce", qty: 1, unit: "jar", aisle: "pantry" },
      { item: "yellow onion", qty: 1, aisle: "produce", count: true },
      { item: "garlic", qty: 3, unit: "clove", aisle: "produce" },
      { item: "fresh basil", qty: 1, unit: "bunch", aisle: "produce" },
      { item: "olive oil", qty: 2, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "salt", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Boil a big pot of salty water and cook the spaghetti until it is just soft.",
      "While it boils, cook the chopped onion and garlic in olive oil for 3 minutes.",
      "Add the beef, break it up, and cook until browned. Pour in the marinara.",
      "Drain the spaghetti, stir it into the sauce, and tear basil over the top.",
    ],
  },

  {
    name: "Chicken and Rice with Broccoli",
    emoji: "🍚",
    minutes: 35,
    blurb: "One pan, three things, zero complaints.",
    ingredients: [
      { item: "chicken breast", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "white rice", qty: 2, unit: "cup", aisle: "pantry" },
      { item: "broccoli", qty: 2, unit: "head", aisle: "produce" },
      { item: "chicken broth", qty: 1, unit: "can", aisle: "pantry" },
      { item: "lemon", qty: 1, aisle: "produce", count: true },
      { item: "olive oil", qty: 2, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "garlic powder", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Cook the rice in the broth instead of water. It tastes twice as good.",
      "Cut the chicken into chunks and cook in oil until golden, about 8 minutes.",
      "Cut the broccoli into trees and steam them for 5 minutes, until bright green.",
      "Pile it all in bowls and squeeze lemon over everything.",
    ],
  },

  {
    name: "Steak and Roasted Potatoes",
    emoji: "🥩",
    minutes: 40,
    blurb: "Crispy potatoes on the bottom rack, steak hot and fast on top.",
    ingredients: [
      { item: "sirloin steak", qty: 2, unit: "lb", aisle: "meat" },
      { item: "russet potato", qty: 6, aisle: "produce", count: true },
      { item: "green beans", qty: 1, unit: "lb", aisle: "produce" },
      { item: "rosemary", qty: 1, unit: "bunch", aisle: "produce" },
      { item: "olive oil", qty: 3, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "salt", qty: 2, unit: "tsp", aisle: "pantry", staple: true },
      { item: "black pepper", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Heat the oven to 425F. Cut the potatoes into chunks, toss with oil and salt.",
      "Roast the potatoes 30 minutes, turning them over once so both sides crisp.",
      "Salt and pepper the steak. Sear it in a very hot pan, 4 minutes each side.",
      "Let the steak rest 5 minutes before slicing, or the juice runs out.",
    ],
  },

  {
    name: "Egg Fried Rice",
    emoji: "🍳",
    minutes: 20,
    blurb: "Fastest dinner of the week. Cold leftover rice works best.",
    ingredients: [
      { item: "white rice", qty: 3, unit: "cup", aisle: "pantry" },
      { item: "egg", qty: 4, aisle: "pantry", count: true },
      { item: "frozen peas and carrots", qty: 1, unit: "pkg", aisle: "frozen" },
      { item: "green onion", qty: 1, unit: "bunch", aisle: "produce" },
      { item: "soy sauce", qty: 3, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "sesame oil", qty: 1, unit: "tbsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Cook the rice early and let it cool. Warm rice turns to mush.",
      "Scramble the eggs in a hot pan, then scoop them onto a plate.",
      "Fry the rice and the frozen vegetables hard for 5 minutes, stirring.",
      "Add the eggs back with soy sauce and sesame oil. Top with green onion.",
    ],
  },

  {
    name: "Salmon with Sesame Noodles",
    emoji: "🐟",
    minutes: 30,
    blurb: "Salmon roasts while the noodles boil, so both finish together.",
    ingredients: [
      { item: "salmon fillet", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "spaghetti", qty: 12, unit: "oz", aisle: "pantry" },
      { item: "broccoli", qty: 1, unit: "head", aisle: "produce" },
      { item: "green onion", qty: 1, unit: "bunch", aisle: "produce" },
      { item: "sesame seeds", qty: 2, unit: "tbsp", aisle: "pantry" },
      { item: "honey", qty: 2, unit: "tbsp", aisle: "pantry" },
      { item: "soy sauce", qty: 3, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "sesame oil", qty: 2, unit: "tbsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Heat the oven to 400F. Put the salmon on a lined tray.",
      "Mix the honey and soy sauce, brush it on the salmon, roast 12 to 14 minutes.",
      "Boil the noodles. Throw the broccoli in for the last 2 minutes.",
      "Toss noodles with sesame oil and seeds. Add the salmon and green onion.",
    ],
  },

  {
    name: "BBQ Chicken and Corn",
    emoji: "🍗",
    minutes: 35,
    blurb: "Sticky, sweet chicken and corn on the cob. Eat it with your hands.",
    ingredients: [
      { item: "chicken thighs", qty: 2, unit: "lb", aisle: "meat" },
      { item: "BBQ sauce", qty: 1, unit: "bottle", aisle: "pantry" },
      { item: "corn on the cob", qty: 4, aisle: "produce", count: true },
      { item: "red onion", qty: 1, aisle: "produce", count: true },
      { item: "olive oil", qty: 1, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "salt", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Heat the oven to 425F. Salt the chicken and roast it 20 minutes.",
      "Brush on the BBQ sauce and roast 10 more minutes so it gets sticky.",
      "Boil the corn for 5 minutes, no longer, or it goes chewy.",
      "Slice the red onion thin and scatter it over the chicken.",
    ],
  },

  {
    name: "Roast Chicken and Potatoes",
    emoji: "🍠",
    minutes: 50,
    blurb: "Everything goes on one tray and the oven does the work.",
    ingredients: [
      { item: "chicken thighs", qty: 2, unit: "lb", aisle: "meat" },
      { item: "baby potatoes", qty: 2, unit: "lb", aisle: "produce" },
      { item: "carrot", qty: 4, aisle: "produce", count: true },
      { item: "lemon", qty: 1, aisle: "produce", count: true },
      { item: "thyme", qty: 1, unit: "bunch", aisle: "produce" },
      { item: "olive oil", qty: 3, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "salt", qty: 2, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Heat the oven to 425F. Halve the potatoes and cut the carrots into sticks.",
      "Toss the vegetables with oil and salt and spread them on a big tray.",
      "Lay the chicken on top, skin up, and tuck lemon slices in the gaps.",
      "Roast 40 minutes without touching it. The skin needs to be left alone.",
    ],
  },

  {
    name: "Beef and Broccoli Stir-Fry",
    emoji: "🥦",
    minutes: 25,
    blurb: "Takeout at home, and faster than the delivery driver.",
    ingredients: [
      { item: "flank steak", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "broccoli", qty: 2, unit: "head", aisle: "produce" },
      { item: "white rice", qty: 2, unit: "cup", aisle: "pantry" },
      { item: "garlic", qty: 4, unit: "clove", aisle: "produce" },
      { item: "fresh ginger", qty: 1, unit: "piece", aisle: "produce" },
      { item: "cornstarch", qty: 2, unit: "tbsp", aisle: "pantry" },
      { item: "soy sauce", qty: 4, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "sesame oil", qty: 1, unit: "tbsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Start the rice first so it is ready when the stir-fry is.",
      "Slice the beef thin against the grain and toss it with the cornstarch.",
      "Fry the beef in a screaming hot pan for 2 minutes, then take it out.",
      "Fry garlic, ginger, and broccoli 4 minutes, add the beef and soy sauce back.",
    ],
  },

  {
    name: "Burgers and Oven Fries",
    emoji: "🍔",
    minutes: 30,
    blurb: "Fries go in first, burgers go on last. No cheese needed.",
    ingredients: [
      { item: "ground beef", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "hamburger bun", qty: 6, aisle: "bakery", count: true },
      { item: "frozen french fries", qty: 1, unit: "bag", aisle: "frozen" },
      { item: "tomato", qty: 2, aisle: "produce", count: true },
      { item: "romaine lettuce", qty: 1, unit: "head", aisle: "produce" },
      { item: "dill pickle", qty: 1, unit: "jar", aisle: "pantry" },
      { item: "ketchup", qty: 1, unit: "bottle", aisle: "pantry", staple: true },
      { item: "salt", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Get the fries in the oven first. They always take longer than you think.",
      "Make 6 patties. Press a dent in the middle so they cook flat.",
      "Salt them right before they hit the hot pan. 3 to 4 minutes each side.",
      "Toast the buns in the pan for 30 seconds. This is the important part.",
    ],
  },

  {
    name: "Teriyaki Chicken Bowls",
    emoji: "🍱",
    minutes: 30,
    blurb: "Rice on the bottom, sticky chicken on top, vegetables on the side.",
    ingredients: [
      { item: "chicken thighs", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "teriyaki sauce", qty: 1, unit: "bottle", aisle: "pantry" },
      { item: "white rice", qty: 2, unit: "cup", aisle: "pantry" },
      { item: "broccoli", qty: 1, unit: "head", aisle: "produce" },
      { item: "carrot", qty: 2, aisle: "produce", count: true },
      { item: "sesame seeds", qty: 1, unit: "tbsp", aisle: "pantry" },
      { item: "sesame oil", qty: 1, unit: "tbsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Cook the rice. Shred the carrots and cut the broccoli into trees.",
      "Cut the chicken into strips and cook in a hot pan for 7 minutes.",
      "Pour in the teriyaki sauce and let it bubble until it coats the chicken.",
      "Build the bowls: rice, chicken, vegetables, then sesame seeds on top.",
    ],
  },

  {
    name: "Chicken Noodle Soup",
    emoji: "🍲",
    minutes: 40,
    blurb: "For a cold week. Makes the whole house smell like it is taking care of you.",
    ingredients: [
      { item: "chicken breast", qty: 1, unit: "lb", aisle: "meat" },
      { item: "egg noodles", qty: 12, unit: "oz", aisle: "pantry" },
      { item: "chicken broth", qty: 2, unit: "can", aisle: "pantry" },
      { item: "carrot", qty: 4, aisle: "produce", count: true },
      { item: "celery", qty: 1, unit: "bunch", aisle: "produce" },
      { item: "yellow onion", qty: 1, aisle: "produce", count: true },
      { item: "parsley", qty: 1, unit: "bunch", aisle: "produce" },
      { item: "salt", qty: 2, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Chop the onion, carrots, and celery and soften them in a big pot, 6 minutes.",
      "Pour in the broth, add the whole chicken breasts, and simmer 15 minutes.",
      "Take the chicken out, shred it with two forks, and put it back in.",
      "Add the noodles and cook 7 more minutes. Finish with chopped parsley.",
    ],
  },

  {
    name: "Sloppy Joes",
    emoji: "🥪",
    minutes: 25,
    blurb: "Messy on purpose. Keep napkins nearby.",
    ingredients: [
      { item: "ground beef", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "hamburger bun", qty: 6, aisle: "bakery", count: true },
      { item: "tomato sauce", qty: 1, unit: "can", aisle: "pantry" },
      { item: "bell pepper", qty: 1, aisle: "produce", count: true },
      { item: "yellow onion", qty: 1, aisle: "produce", count: true },
      { item: "brown sugar", qty: 2, unit: "tbsp", aisle: "pantry" },
      { item: "ketchup", qty: 3, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "yellow mustard", qty: 1, unit: "tbsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Cook the chopped onion and pepper until soft, about 5 minutes.",
      "Add the beef and cook until brown, breaking up the lumps.",
      "Stir in tomato sauce, ketchup, mustard, and brown sugar. Simmer 10 minutes.",
      "Spoon it onto toasted buns. It should be thick, not runny.",
    ],
  },

  {
    name: "Sausage and Peppers Sheet Pan",
    emoji: "🌶️",
    minutes: 35,
    blurb: "Throw it on a tray, roast it, done. Almost no dishes.",
    ingredients: [
      { item: "italian sausage", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "bell pepper", qty: 3, aisle: "produce", count: true },
      { item: "red onion", qty: 1, aisle: "produce", count: true },
      { item: "baby potatoes", qty: 1.5, unit: "lb", aisle: "produce" },
      { item: "italian seasoning", qty: 1, unit: "tbsp", aisle: "pantry" },
      { item: "olive oil", qty: 3, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "salt", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Heat the oven to 425F. Cut the peppers, onion, and potatoes into big pieces.",
      "Toss everything with oil, salt, and italian seasoning on a big tray.",
      "Lay the sausages on top and roast 30 minutes.",
      "Shake the tray once halfway through so nothing sticks.",
    ],
  },

  {
    name: "Honey Garlic Shrimp and Rice",
    emoji: "🍤",
    minutes: 25,
    blurb: "Shrimp cook in 3 minutes, so have everything ready before you start.",
    ingredients: [
      { item: "shrimp", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "white rice", qty: 2, unit: "cup", aisle: "pantry" },
      { item: "honey", qty: 3, unit: "tbsp", aisle: "pantry" },
      { item: "garlic", qty: 5, unit: "clove", aisle: "produce" },
      { item: "snap peas", qty: 1, unit: "lb", aisle: "produce" },
      { item: "lemon", qty: 1, aisle: "produce", count: true },
      { item: "soy sauce", qty: 2, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "olive oil", qty: 1, unit: "tbsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Start the rice. Mix the honey, soy sauce, and chopped garlic in a cup.",
      "Fry the snap peas in oil for 3 minutes, then push them to the side.",
      "Add the shrimp. They are done the moment they curl and turn pink.",
      "Pour in the honey garlic mix, toss once, and squeeze lemon over the top.",
    ],
  },

  {
    name: "Turkey Meatballs and Marinara",
    emoji: "🧆",
    minutes: 40,
    blurb: "Bake the meatballs instead of frying them. Less mess, same result.",
    ingredients: [
      { item: "ground turkey", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "breadcrumbs", qty: 0.5, unit: "cup", aisle: "pantry" },
      { item: "egg", qty: 1, aisle: "pantry", count: true },
      { item: "marinara sauce", qty: 1, unit: "jar", aisle: "pantry" },
      { item: "penne pasta", qty: 1, unit: "lb", aisle: "pantry" },
      { item: "garlic", qty: 3, unit: "clove", aisle: "produce" },
      { item: "fresh basil", qty: 1, unit: "bunch", aisle: "produce" },
      { item: "salt", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Heat the oven to 400F. Mix turkey, breadcrumbs, egg, garlic, and salt.",
      "Roll 20 meatballs, all about the same size so they finish together.",
      "Bake 18 minutes, then slide them into a pot of warm marinara.",
      "Boil the penne, drain it, and spoon the meatballs and sauce over it.",
    ],
  },

  {
    name: "Pork Chops with Applesauce",
    emoji: "🍎",
    minutes: 30,
    blurb: "Sweet and salty together. Do not skip the applesauce.",
    ingredients: [
      { item: "pork chop", qty: 4, aisle: "meat", count: true },
      { item: "applesauce", qty: 1, unit: "jar", aisle: "pantry" },
      { item: "sweet potato", qty: 3, aisle: "produce", count: true },
      { item: "green beans", qty: 1, unit: "lb", aisle: "produce" },
      { item: "olive oil", qty: 2, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "salt", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
      { item: "black pepper", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Heat the oven to 425F. Cut the sweet potatoes into wedges, roast 30 minutes.",
      "Dry the pork chops with a paper towel, then salt and pepper both sides.",
      "Sear them in a hot pan 4 minutes each side. Let them rest 5 minutes.",
      "Steam the green beans 4 minutes. Serve with a big spoon of applesauce.",
    ],
  },

  {
    name: "Beef Chili with Chips",
    emoji: "🌽",
    minutes: 45,
    blurb: "Better the longer it sits. Scoop it up with tortilla chips.",
    ingredients: [
      { item: "ground beef", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "kidney beans", qty: 2, unit: "can", aisle: "pantry" },
      { item: "diced tomatoes", qty: 1, unit: "can", aisle: "pantry" },
      { item: "tomato paste", qty: 1, unit: "can", aisle: "pantry" },
      { item: "yellow onion", qty: 1, aisle: "produce", count: true },
      { item: "bell pepper", qty: 1, aisle: "produce", count: true },
      { item: "tortilla chips", qty: 1, unit: "bag", aisle: "pantry" },
      { item: "chili powder", qty: 2, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "cumin", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Brown the beef in a big pot, then add the chopped onion and pepper.",
      "Stir in the chili powder and cumin and cook 1 minute so they wake up.",
      "Add the beans, tomatoes, and tomato paste. Turn the heat low.",
      "Simmer 25 minutes, stirring now and then. Serve with the chips.",
    ],
  },

  {
    name: "Chicken Fajitas",
    emoji: "🫓",
    minutes: 30,
    blurb: "The pan comes to the table still sizzling. That is the whole trick.",
    ingredients: [
      { item: "chicken breast", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "flour tortilla", qty: 8, aisle: "bakery", count: true },
      { item: "bell pepper", qty: 3, aisle: "produce", count: true },
      { item: "yellow onion", qty: 1, aisle: "produce", count: true },
      { item: "lime", qty: 2, aisle: "produce", count: true },
      { item: "avocado", qty: 1, aisle: "produce", count: true },
      { item: "fajita seasoning", qty: 1, unit: "pkg", aisle: "pantry" },
      { item: "olive oil", qty: 2, unit: "tbsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Slice the chicken, peppers, and onion into long strips.",
      "Toss the chicken with the fajita seasoning and a squeeze of lime.",
      "Cook the chicken in a very hot pan 6 minutes, then add the vegetables.",
      "Warm the tortillas, slice the avocado, and bring the pan to the table.",
    ],
  },

  {
    name: "Lemon Baked Cod and Rice",
    emoji: "🍋",
    minutes: 30,
    blurb: "Light and fast. Cod is done when it flakes apart with a fork.",
    ingredients: [
      { item: "cod fillet", qty: 1.5, unit: "lb", aisle: "meat" },
      { item: "white rice", qty: 2, unit: "cup", aisle: "pantry" },
      { item: "lemon", qty: 2, aisle: "produce", count: true },
      { item: "asparagus", qty: 1, unit: "bunch", aisle: "produce" },
      { item: "parsley", qty: 1, unit: "bunch", aisle: "produce" },
      { item: "garlic", qty: 3, unit: "clove", aisle: "produce" },
      { item: "olive oil", qty: 3, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "salt", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Heat the oven to 400F and start the rice on the stove.",
      "Put the cod on a tray with the asparagus around it. Drizzle with oil.",
      "Add lemon slices, chopped garlic, and salt. Bake 14 minutes.",
      "Scatter parsley over the top and squeeze the second lemon on at the table.",
    ],
  },

  {
    name: "Hot Dogs and Baked Beans",
    emoji: "🌭",
    minutes: 20,
    blurb: "The easy night. Nobody has ever complained about this one.",
    ingredients: [
      { item: "hot dog", qty: 8, aisle: "meat", count: true },
      { item: "hot dog bun", qty: 8, aisle: "bakery", count: true },
      { item: "baked beans", qty: 2, unit: "can", aisle: "pantry" },
      { item: "coleslaw mix", qty: 1, unit: "bag", aisle: "produce" },
      { item: "apple cider vinegar", qty: 2, unit: "tbsp", aisle: "pantry" },
      { item: "ketchup", qty: 1, unit: "bottle", aisle: "pantry", staple: true },
      { item: "yellow mustard", qty: 1, unit: "bottle", aisle: "pantry", staple: true },
    ],
    steps: [
      "Warm the beans in a pot on low heat, stirring once in a while.",
      "Cut little slashes in the hot dogs so they crisp, then pan fry 6 minutes.",
      "Toss the coleslaw mix with vinegar and a pinch of salt. No creamy dressing.",
      "Toast the buns, load them up, and put the slaw right on top.",
    ],
  },

  {
    name: "Rice Noodles with Chicken",
    emoji: "🍜",
    minutes: 30,
    blurb: "Slurpy noodles with peanuts on top for crunch.",
    ingredients: [
      { item: "chicken breast", qty: 1, unit: "lb", aisle: "meat" },
      { item: "rice noodles", qty: 12, unit: "oz", aisle: "pantry" },
      { item: "carrot", qty: 2, aisle: "produce", count: true },
      { item: "green onion", qty: 1, unit: "bunch", aisle: "produce" },
      { item: "lime", qty: 2, aisle: "produce", count: true },
      { item: "peanuts", qty: 0.5, unit: "cup", aisle: "pantry" },
      { item: "egg", qty: 2, aisle: "pantry", count: true },
      { item: "soy sauce", qty: 3, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "sesame oil", qty: 1, unit: "tbsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Soak the rice noodles in hot water until bendy, then drain them.",
      "Slice the chicken thin and cook it in a hot pan for 6 minutes.",
      "Push the chicken aside and scramble the eggs in the same pan.",
      "Add noodles, carrots, and soy sauce. Top with peanuts, green onion, lime.",
    ],
  },

  {
    name: "Drumsticks and Sweet Potato Wedges",
    emoji: "🍖",
    minutes: 45,
    blurb: "Crispy skin, soft sweet potatoes, and you get to eat with your hands.",
    ingredients: [
      { item: "chicken drumstick", qty: 8, aisle: "meat", count: true },
      { item: "sweet potato", qty: 4, aisle: "produce", count: true },
      { item: "broccoli", qty: 1, unit: "head", aisle: "produce" },
      { item: "paprika", qty: 1, unit: "tbsp", aisle: "pantry" },
      { item: "honey", qty: 2, unit: "tbsp", aisle: "pantry" },
      { item: "olive oil", qty: 3, unit: "tbsp", aisle: "pantry", staple: true },
      { item: "garlic powder", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
      { item: "salt", qty: 2, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Heat the oven to 425F. Rub the drumsticks with oil, paprika, garlic, salt.",
      "Cut the sweet potatoes into wedges and put them on the same tray.",
      "Roast 35 minutes. Brush the honey on the chicken in the last 5 minutes.",
      "Steam the broccoli while the tray rests.",
    ],
  },

  {
    name: "Pesto Pasta with Chicken",
    emoji: "🌿",
    minutes: 30,
    blurb: "Green, garlicky, and no cheese in the pesto at all.",
    ingredients: [
      { item: "chicken breast", qty: 1, unit: "lb", aisle: "meat" },
      { item: "penne pasta", qty: 1, unit: "lb", aisle: "pantry" },
      { item: "fresh basil", qty: 2, unit: "bunch", aisle: "produce" },
      { item: "pine nuts", qty: 0.5, unit: "cup", aisle: "pantry" },
      { item: "garlic", qty: 2, unit: "clove", aisle: "produce" },
      { item: "cherry tomatoes", qty: 1, unit: "pint", aisle: "produce" },
      { item: "lemon", qty: 1, aisle: "produce", count: true },
      { item: "olive oil", qty: 0.5, unit: "cup", aisle: "pantry", staple: true },
      { item: "salt", qty: 1, unit: "tsp", aisle: "pantry", staple: true },
    ],
    steps: [
      "Blend basil, pine nuts, garlic, olive oil, lemon juice, and salt into pesto.",
      "Boil the penne. Save a cup of the pasta water before you drain it.",
      "Cook the sliced chicken in a pan for 7 minutes until golden.",
      "Stir pesto through the hot pasta with a splash of the water. Add tomatoes.",
    ],
  },
];

/*
  SNACKS  --  Roman's idea from the first version.
  Three get picked each week. All dairy free.
*/
const SNACKS = [
  { name: "Takis", emoji: "🔥" },
  { name: "Dried mango", emoji: "🥭" },
  { name: "Almonds", emoji: "🌰" },
  { name: "Apple slices with peanut butter", emoji: "🍏" },
  { name: "Pretzels", emoji: "🥨" },
  { name: "Oreos", emoji: "🍪" },
  { name: "Popcorn", emoji: "🍿" },
  { name: "Clementines", emoji: "🍊" },
  { name: "Tortilla chips and salsa", emoji: "🌶️" },
  { name: "Frozen grapes", emoji: "🍇" },
];
