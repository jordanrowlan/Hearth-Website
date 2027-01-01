// =====================================================================
// HEARTH KITCHEN CO. — EASY-EDIT SETTINGS
// Change prices, dates, links and contact details here. Every page reads
// from this file, so you only edit it in one place.
// =====================================================================

var HEARTH = {
  contact: {
    name: "Jordan Rowlan",
    phone: "918-968-5002",
    email: "chefjordan@hearthkitchencompany.com",
    area: "Tulsa Metro area",
    // Social handles (no @). Leave "" to hide a link.
    tiktok: "hearthkitchenco",
    instagram: "hearthkitchenco"
  },

  // Where the Contact form and email sign-up are sent (emailed to Jordan's Gmail).
  formsApi: "https://hearth-checkout.jordansrowlan.workers.dev/send-form",

  // ---------------- GIFT CARDS ----------------
  // Emailed to the recipient right after payment. Never expire.
  gifts: {
    checkoutApi: "https://hearth-checkout.jordansrowlan.workers.dev",
    cards: [
      { key: "g100", label: "$100", price: 100, line: "Good toward any Hearth service" },
      { key: "g250", label: "$250", price: 250, line: "Good toward any Hearth service" },
      { key: "g500", label: "$500", price: 500, line: "Good toward any Hearth service" },
      { key: "reset", label: "Kitchen Reset", price: 625, line: "One full Kitchen Reset, sales tax included, booked anytime." }
    ],
    resetWords: "About 4 hours refreshing your fridge, freezer and pantry, a starter pantry of fresh staples, and up to $95 of glass containers, sized to your household."
  },

  // ---------------- FRESH START (January 2027) ----------------
  freshStart: {
    price: 895,
    closeBy: "2027-01-03T23:59:59-06:00",   // sales close (Central time), extended from Dec 31 at Jordan's request; the homepage banner hides after this
    checkoutApi: "https://hearth-checkout.jordansrowlan.workers.dev",
    // bookBy (optional): last moment that day can be booked, so there is time to shop the pantry and glassware first.
    // Reset days (the checkout service also lists wed6am/wed6pm; Wednesday Jan 6 is held for a weekly client, so it is left out here). Each day takes one booking.
    days: [
      { key: "mon4am", label: "Monday, January 4, morning", bookBy: "2027-01-02T23:59:59-06:00" },
      { key: "mon4pm", label: "Monday, January 4, afternoon", bookBy: "2027-01-02T23:59:59-06:00" },
      { key: "thu7", label: "Thursday, January 7" },
      { key: "fri8", label: "Friday, January 8" }
    ],
    // Producer line printed on every LFFA label. Fill in regNo (like "OLFFA-000123") once ODAFF issues it;
    // per ODAFF (Dec 7) the registration number replaces the home address on labels and online.
    // While regNo is "", the page shows "Opening soon" instead of the Claim button.
    producer: { business: "Hearth Kitchen Co., LLC", name: "Jordan Rowlan", phone: "918-968-5002", regNo: "OLFFA-001696" },
    shots: [
      { key: "ruby", name: "Hearth Ruby Red Shot", color: "#9B1B30", ingredients: "beets, apples, lemon juice, ginger, honey, apple cider vinegar" },
      { key: "carrot", name: "Hearth Carrot & Orange Shot", color: "#E07B24", ingredients: "carrots, oranges, lemon juice, ginger, turmeric, honey, apple cider vinegar, black pepper" },
      { key: "green", name: "Hearth Green Shot", color: "#5E8C31", ingredients: "cucumbers, celery, green apples, spinach, lemon juice, ginger, honey, apple cider vinegar" },
      { key: "indigo", name: "Hearth Indigo Shot", color: "#3B3B8C", ingredients: "blueberries, blackberries, apples, lemon juice, honey, apple cider vinegar" }
    ],
    shotSize: "Cold-pressed juice shot, 2 fl oz."
  },

  // ---------------- NEW YEAR'S EVE 2026 ----------------
  newYears: {
    orderBy: "2026-12-28T23:59:59-06:00"    // orders close at the end of Monday, Dec 28 (Central time)
  },

  // ---------------- CHRISTMAS 2026 ----------------
  christmas: {
    orderBy: "2026-12-12T23:59:59-06:00",   // orders close at the end of Saturday, Dec 12 (Central time)
    orderByText: "Saturday, December 12",
    lateBy: "2026-12-19T23:59:59-06:00",    // Inner Circle late orders (private link only) close at the end of Saturday, Dec 19
    lateByText: "Saturday, December 19",
    deliveryText: "Wednesday, December 23",
    deliveryNote: "Free delivery",          // shown on the page and at checkout
    dinnerLimit: 12,                        // checkout closes after this many dinners are sold
    // The checkout service that turns a cart into a Stripe checkout.
    checkoutApi: "https://hearth-checkout.jordansrowlan.workers.dev",
    // Prices here are what customers see. The checkout service has the same
    // prices, so change both together (or ask Claude to).
    mains: [
      { key: "ham", name: "Glazed Spiral Ham", sizes: [
        { key: "ham2", serves: "2", price: 95 },
        { key: "ham8", serves: "4 to 8", note: "Plenty of leftovers for smaller groups", price: 260 }
      ]},
      { key: "ribs", name: "Braised Short Ribs", sizes: [
        { key: "ribs2", serves: "2", price: 125 },
        { key: "ribs8", serves: "4 to 8", note: "Plenty of leftovers for smaller groups", price: 390 }
      ]}
    ],
    includes: ["Potatoes au Gratin", "Caramelized Brussels Sprouts", "Winter Pear Salad", "Horseradish Cream Sauce", "Dinner Rolls", "Chocolate Fudge"],
    sweets: [
      { key: "datebites", name: "Chocolate Almond Date Bites", size: "One dozen", price: 30, allergen: "Contains tree nuts" },
      { key: "fudge", name: "Chocolate Fudge", size: "1 lb", price: 18, allergen: "" },
      { key: "brittle", name: "Peanut Brittle", size: "1 lb", price: 16, allergen: "Contains peanuts" }
    ],
    // Full LFFA labels for the home-made items, shown under "See what's in every dish".
    // The section shows while labelsReady is true. The web labels leave out the ODAFF number until
    // freshStart.producer.regNo is filled in; the printed labels need it.
    labelsReady: true,
    labels: [
      { name: "Potatoes au Gratin", storage: "Keep refrigerated. Reheat to 165°F.",
        parts: [{ ingredients: "potatoes, heavy cream, whole milk, gruyère cheese (milk, salt, cultures, enzymes), onions, butter (cream, salt), garlic, salt, thyme, black pepper, nutmeg" }],
        contains: "Milk" },
      { name: "Caramelized Brussels Sprouts", storage: "Keep refrigerated. Reheat to 165°F.",
        parts: [{ ingredients: "Brussels sprouts, olive oil, balsamic vinegar (wine vinegar, grape must), honey, salt, black pepper" }],
        contains: "" },
      { name: "Winter Pear Salad", storage: "Keep refrigerated.", note: "Candied pecans and dressing are packed on the side.",
        parts: [
          { title: "Salad", ingredients: "pears, mixed greens, goat cheese (pasteurized goat's milk, salt, cultures, enzymes), dried cranberries (cranberries, sugar, sunflower oil)" },
          { title: "Candied pecans", ingredients: "pecans, sugar, butter (cream, salt), cinnamon, salt" },
          { title: "Dressing", ingredients: "olive oil, apple cider vinegar, maple syrup, Dijon mustard (water, mustard seed, vinegar, salt, white wine, citric acid, tartaric acid, spices), salt, black pepper" }],
        contains: "Tree nuts (pecans), Milk (goat's milk, butter)" },
      { name: "Horseradish Cream Sauce", storage: "Keep refrigerated.",
        parts: [{ ingredients: "sour cream (cultured cream), mayonnaise (soybean oil, water, whole eggs and egg yolks, distilled vinegar, salt, sugar, lemon juice concentrate, calcium disodium EDTA, natural flavors), prepared horseradish (horseradish, vinegar, salt), lemon juice, chives, salt, black pepper" }],
        contains: "Milk, Eggs" },
      { name: "Dinner Rolls", storage: "",
        parts: [{ ingredients: "enriched wheat flour (wheat flour, malted barley flour, niacin, reduced iron, thiamine mononitrate, riboflavin, folic acid), whole milk, butter (cream, salt), eggs, sugar, salt, yeast" }],
        contains: "Wheat, Milk, Eggs" },
      { name: "Chocolate Fudge", storage: "",
        parts: [{ ingredients: "sugar, whole milk, corn syrup, cocoa powder, butter (cream, salt), vanilla extract, salt" }],
        contains: "Milk" },
      { name: "Chocolate Almond Date Bites", storage: "",
        parts: [{ ingredients: "dates, almonds, cocoa butter, pistachios, cocoa powder, maple syrup, vanilla extract, sea salt" }],
        contains: "Tree nuts (almonds, pistachios)" },
      { name: "Peanut Brittle", storage: "",
        parts: [{ ingredients: "sugar, corn syrup, peanuts, butter (cream, salt), baking soda, vanilla extract, salt" }],
        contains: "Peanuts, Milk" }
    ],
    // Made at The Tulsa Kitchen (not home-made), so a short note rather than an LFFA label.
    proteinNotes: [
      { name: "Glazed Spiral Ham", text: "Store-bought spiral-cut ham with a glaze of brown sugar, honey, butter, Dijon mustard, orange juice and cloves. Contains: Milk (butter)." },
      { name: "Braised Short Ribs", text: "Beef short ribs braised with onions, carrots, celery, red wine, store-bought beef stock, tomato paste, shallots, garlic and bay leaf." }
    ],
    allergyNote: "The salad's candied pecans and dressing come packed on the side. Date bites contain almonds and pistachios; peanut brittle contains peanuts. The ham and beef stock are store-bought; ask me if you'd like to see their labels. Please tell me about any allergies when you order."
  },

  thanksgiving: {
    orderBy: "2026-11-14T23:59:00-06:00",   // orders close (Central time)
    orderByText: "Saturday, Nov 14",
    deliveryText: "Wednesday, Nov 25",
    // Stripe checkout links (LIVE: real payments).
    dinnerLink: "https://buy.stripe.com/bJecMXbGC1553xO6NW0kE00",
    plateLink: "https://buy.stripe.com/cNi14faCy0113xO8W40kE01",
    // Website cart: the checkout service that turns a cart into a Stripe checkout.
    // Leave "" to use the plain checkout link above instead.
    checkoutApi: "https://hearth-checkout.jordansrowlan.workers.dev",
    platePrice: 39,
    // Sides a Plate for One can choose (3 per plate).
    plateSides: [
      { key: "stuffing", name: "Sage Stuffing" },
      { key: "gfstuffing", name: "Gluten-Free Sage Stuffing" },
      { key: "potatoes", name: "Mashed Potatoes" },
      { key: "greenbeans", name: "Green Beans with Mushrooms and Crispy Shallots" },
      { key: "sweetpotatoes", name: "Classic Sweet Potatoes" },
      { key: "bbsweetpotatoes", name: "Brown Butter Sweet Potatoes (No Added Sugar)" },
      { key: "mac", name: "Baked Three-Cheese Macaroni" },
      { key: "carrots", name: "Honey-Thyme Roasted Carrots" },
      { key: "cranberry", name: "Orange Cranberry Relish" }
    ],
    // Delivery area: ZIP codes within about 20 miles of Broken Arrow.
    // Add or remove ZIPs here. Orders from other ZIPs see a "sorry" message instead of the order buttons.
    deliveryZips: [
      "74011","74012","74013","74014",            // Broken Arrow
      "74008",                                     // Bixby
      "74037",                                     // Jenks
      "74055",                                     // Owasso
      "74429",                                     // Coweta
      "74033",                                     // Glenpool
      "74015",                                     // Catoosa
      "74103","74104","74105","74106","74107","74108","74110","74112","74114","74115","74116",
      "74119","74120","74126","74127","74128","74129","74130","74132","74133","74134","74135",
      "74136","74137","74145","74146"              // Tulsa
    ],
    dinnersStartAt: 150,
    menu: [
      { course: "The Main", note: "Cooked fully, sliced and ready to warm.", items: [
        { key: "turkey", name: "Herb-Roasted Turkey Breast", desc: "About 4 lb boneless breast with butter, sage and thyme, sliced, with a cup of pan gravy.", size: "About 4 lb, serves 8 with leftovers", price: 98 }
      ]},
      { course: "Sides", note: "Each tray comes in an oven-safe pan. Portions are generous, so expect leftovers.", items: [
        { key: "stuffing", name: "Sage Stuffing", desc: "Cubed bread, butter, celery, onion and fresh sage.", size: "9x13 pan, serves 8", price: 40 },
        { key: "gfstuffing", name: "Gluten-Free Sage Stuffing", desc: "The same stuffing made with gluten-free bread. Made in a kitchen that also uses wheat, so please tell me about any severe allergy.", size: "8x8 pan, serves 4 to 6", price: 31 },
        { key: "potatoes", name: "Mashed Potatoes", desc: "Russet potatoes whipped smooth with cream and butter.", size: "2-quart pan, serves 6 to 8", price: 31 },
        { key: "greenbeans", name: "Green Beans with Mushrooms and Crispy Shallots", desc: "Fresh green beans and sautéed mushrooms in a light, from-scratch sauce, topped with crispy shallots.", size: "2-quart pan, serves 6 to 8", price: 47 },
        { key: "sweetpotatoes", name: "Classic Sweet Potatoes", desc: "Whipped sweet potatoes with maple and brown butter, topped with toasted marshmallows and pecans.", size: "2-quart pan, serves 6 to 8", price: 36 },
        { key: "bbsweetpotatoes", name: "Brown Butter Sweet Potatoes (No Added Sugar)", desc: "Roasted sweet potatoes with brown butter, fresh sage, orange zest and toasted pecans.", size: "2-quart pan, serves 6 to 8", price: 36 },
        { key: "mac", name: "Baked Three-Cheese Macaroni", desc: "Sharp cheddar, gruyère and a golden crumb top.", size: "2-quart pan, serves 6 to 8", price: 42 },
        { key: "carrots", name: "Honey-Thyme Roasted Carrots", desc: "Whole carrots roasted until caramelized.", size: "1.5-quart pan, serves 6", price: 30 },
        { key: "gravy", name: "Turkey Gravy", desc: "Rich, smooth and made from roasted turkey stock.", size: "1 quart, serves 8 to 10", price: 17 },
        { key: "cranberry", name: "Orange Cranberry Relish", desc: "Fresh cranberries, orange zest and a little honey.", size: "1 pint, serves 8", price: 15 },
        { key: "rolls", name: "Soft Dinner Rolls", desc: "Buttery pull-apart rolls, baked the day before.", size: "One dozen", price: 26 }
      ]},
      { course: "Pies", note: "Nine-inch pies, baked fresh on Tuesday.", items: [
        { key: "pecan", name: "Pecan Pie", desc: "Toasted pecans in a brown sugar and vanilla filling.", size: "9 inch, serves 8", price: 46 },
        { key: "pumpkin", name: "Pumpkin Pie", desc: "Silky pumpkin custard with warm spices.", size: "9 inch, serves 8", price: 40 },
        { key: "apple", name: "Apple Crumble Pie", desc: "Tart and sweet apples under a buttery oat crumble.", size: "9 inch, serves 8", price: 46 }
      ]}
    ]
  }
};
