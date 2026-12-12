// ==============================================
// src/lib/categoryIcons.js
// ==============================================
//
// The icons offered when naming a category.
//
// The icon field itself is free text, so a shop can always type or paste any
// emoji it likes. This list is only what the picker shows, and what the search
// box searches.
//
// ----------------------------------------------
// ADDING ONE
// ----------------------------------------------
// Add `{ e: "🫒", k: "olive pickle jar" }` to whichever group it belongs to.
// `e` is the emoji; `k` is the words someone might type to find it, separated
// by spaces. The name of the group is searched too, so a plain "🫒" with no
// keywords is still findable under "Grocery & staples".
//
// Keywords are worth a moment's thought: a shop in Chennai looking for okra
// will type "ladies finger" or "bhindi" long before "okra", so both are here.
//

export const ICON_GROUPS = [
  {
    group: "Fruit & vegetables",
    items: [
      { e: "🍎", k: "apple fruit" },
      { e: "🍌", k: "banana kela" },
      { e: "🍊", k: "orange citrus mosambi" },
      { e: "🍋", k: "lemon lime nimbu" },
      { e: "🍇", k: "grapes" },
      { e: "🍉", k: "watermelon melon" },
      { e: "🥭", k: "mango aam" },
      { e: "🍍", k: "pineapple" },
      { e: "🥥", k: "coconut nariyal" },
      { e: "🍓", k: "strawberry berry" },
      { e: "🫐", k: "blueberry berry" },
      { e: "🍑", k: "peach" },
      { e: "🍐", k: "pear" },
      { e: "🥝", k: "kiwi" },
      { e: "🥦", k: "broccoli green vegetable" },
      { e: "🥬", k: "leafy greens spinach palak cabbage" },
      { e: "🥕", k: "carrot gajar root" },
      { e: "🧅", k: "onion pyaz" },
      { e: "🧄", k: "garlic lehsun" },
      { e: "🥔", k: "potato aloo" },
      { e: "🍅", k: "tomato tamatar" },
      { e: "🌶️", k: "chilli mirchi pepper spice" },
      { e: "🫑", k: "capsicum bell pepper shimla" },
      { e: "🥒", k: "cucumber kheera okra ladies finger bhindi" },
      { e: "🍆", k: "brinjal aubergine eggplant baingan" },
      { e: "🌽", k: "corn maize bhutta" },
      { e: "🍄", k: "mushroom" },
      { e: "🫚", k: "ginger adrak root" },
      { e: "🫛", k: "peas beans matar" },
      { e: "🥗", k: "salad fresh cut" },
    ],
  },
  {
    group: "Meat, fish & eggs",
    items: [
      { e: "🥩", k: "meat mutton beef steak" },
      { e: "🍗", k: "chicken poultry" },
      { e: "🍖", k: "meat bone" },
      { e: "🐟", k: "fish seafood" },
      { e: "🦐", k: "prawn shrimp seafood" },
      { e: "🦀", k: "crab seafood" },
      { e: "🥚", k: "egg anda" },
    ],
  },
  {
    group: "Dairy & bakery",
    items: [
      { e: "🥛", k: "milk dairy doodh" },
      { e: "🧀", k: "cheese paneer" },
      { e: "🧈", k: "butter ghee makhan" },
      { e: "🍦", k: "ice cream dessert" },
      { e: "🍞", k: "bread bakery loaf" },
      { e: "🥐", k: "croissant bakery pastry" },
      { e: "🥖", k: "baguette bread bakery" },
      { e: "🫓", k: "roti chapati naan flatbread" },
      { e: "🧁", k: "cupcake bakery cake" },
      { e: "🎂", k: "cake birthday bakery" },
      { e: "🥞", k: "pancake breakfast" },
    ],
  },
  {
    group: "Grocery & staples",
    items: [
      { e: "🌾", k: "grain wheat atta rice staples" },
      { e: "🍚", k: "rice chawal staples" },
      { e: "🫘", k: "dal pulses lentils beans rajma" },
      { e: "🥜", k: "peanut nuts dry fruit" },
      { e: "🧂", k: "salt namak seasoning" },
      { e: "🫙", k: "jar pickle achar masala jam" },
      { e: "🍯", k: "honey syrup jam" },
      { e: "🫗", k: "oil tel cooking" },
      { e: "🍝", k: "pasta noodles maggi" },
      { e: "🥫", k: "canned tin ready food" },
    ],
  },
  {
    group: "Snacks & sweets",
    items: [
      { e: "🍫", k: "chocolate sweet" },
      { e: "🍬", k: "candy sweet toffee" },
      { e: "🍪", k: "biscuit cookie" },
      { e: "🍿", k: "popcorn snack namkeen" },
      { e: "🥠", k: "snack namkeen" },
      { e: "🍮", k: "dessert sweet mithai" },
      { e: "🍩", k: "doughnut sweet" },
    ],
  },
  {
    group: "Drinks",
    items: [
      { e: "🥤", k: "soft drink cold cola beverage" },
      { e: "🧃", k: "juice carton beverage" },
      { e: "💧", k: "water bottle pani mineral" },
      { e: "☕", k: "coffee tea hot beverage" },
      { e: "🍵", k: "tea chai green" },
      { e: "🧋", k: "milkshake bubble tea" },
      { e: "🍶", k: "bottle drink" },
      { e: "🍺", k: "beer alcohol liquor" },
      { e: "🍷", k: "wine alcohol liquor" },
    ],
  },
  {
    group: "Household & cleaning",
    items: [
      { e: "🧴", k: "bottle detergent liquid cleaner" },
      { e: "🧹", k: "broom cleaning jhadu" },
      { e: "🧺", k: "laundry basket washing" },
      { e: "🧽", k: "sponge scrub cleaning" },
      { e: "🧼", k: "soap cleaning" },
      { e: "🪣", k: "bucket cleaning" },
      { e: "🧯", k: "safety extinguisher" },
      { e: "🕯️", k: "candle diya puja" },
      { e: "🪔", k: "diya lamp puja oil" },
      { e: "🔋", k: "battery cell electrical" },
      { e: "💡", k: "bulb light electrical" },
      { e: "🔌", k: "plug electrical" },
      { e: "🧊", k: "ice frozen cold" },
      { e: "🪴", k: "plant garden pot" },
    ],
  },
  {
    group: "Personal care",
    items: [
      { e: "🪥", k: "toothbrush toothpaste dental" },
      { e: "🧻", k: "tissue paper roll toilet" },
      { e: "💊", k: "medicine tablet pharmacy" },
      { e: "🩹", k: "bandage first aid pharmacy" },
      { e: "🪒", k: "razor shaving grooming" },
      { e: "💄", k: "cosmetics makeup beauty" },
      { e: "🧷", k: "pin safety" },
      { e: "🪞", k: "mirror grooming" },
    ],
  },
  {
    group: "Baby, pet & apparel",
    items: [
      { e: "🍼", k: "baby bottle infant feeding" },
      { e: "🧸", k: "toy baby kids" },
      { e: "🐾", k: "pet animal food" },
      { e: "🐕", k: "dog pet" },
      { e: "🐈", k: "cat pet" },
      { e: "👕", k: "clothes apparel shirt garment" },
      { e: "🧦", k: "socks apparel" },
      { e: "👟", k: "shoes footwear" },
    ],
  },
  {
    group: "Stationery & general",
    items: [
      { e: "✏️", k: "pencil stationery" },
      { e: "🖊️", k: "pen stationery" },
      { e: "📒", k: "notebook register stationery" },
      { e: "📎", k: "clip stationery office" },
      { e: "✂️", k: "scissors stationery" },
      { e: "📦", k: "box carton bulk packaged" },
      { e: "🎁", k: "gift festival" },
      { e: "🛒", k: "trolley general all items" },
      { e: "🏷️", k: "label tag offer" },
      { e: "⭐", k: "star featured popular" },
      { e: "🔥", k: "hot deal popular trending" },
      { e: "❄️", k: "frozen cold freezer" },
    ],
  },
];

/** Every icon, flattened — handy for a "recently used" row or a random pick. */
export const ALL_ICONS = ICON_GROUPS.flatMap((g) => g.items);

/**
 * The groups, keeping only the icons that match `query`.
 * An empty query returns everything. Groups left with nothing are dropped, so
 * the picker never renders a heading with no icons under it.
 */
export function searchIcons(query) {
  const q = String(query ?? "")
    .trim()
    .toLowerCase();
  if (!q) return ICON_GROUPS;

  // Typing the emoji itself should find it, so match the character too.
  return ICON_GROUPS.map((g) => {
    const groupMatches = g.group.toLowerCase().includes(q);
    return {
      ...g,
      items: g.items.filter(
        (i) => groupMatches || i.k.includes(q) || i.e === q,
      ),
    };
  }).filter((g) => g.items.length > 0);
}

/**
 * The first whole emoji in `value`, or ''.
 *
 * An emoji is frequently several code units joined together -- 🧑‍🍳 is five --
 * so trimming with `slice(0, 4)` cut them in half and stored half a character
 * that renders as a replacement box and can never match anything. This cuts on
 * grapheme boundaries instead, which is what "one character" means to a person.
 */
export function firstEmoji(value) {
  const text = String(value ?? "").trim();
  if (!text) return "";

  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    const segmenter = new Intl.Segmenter(undefined, {
      granularity: "grapheme",
    });
    for (const { segment } of segmenter.segment(text)) return segment;
    return "";
  }

  // Older engines: Array.from splits on code points, which keeps surrogate
  // pairs whole. Joined sequences still need their joiners and modifiers.
  const points = Array.from(text);
  let out = points[0] ?? "";
  for (let i = 1; i < points.length; i += 1) {
    const p = points[i];
    const code = p.codePointAt(0);
    const joiner =
      p === "‍" || // zero-width joiner
      p === "️" || // variation selector
      (code >= 0x1f3fb && code <= 0x1f3ff) || // skin tone
      (code >= 0xe0020 && code <= 0xe007f); // tag characters
    const afterJoiner = out.endsWith("‍");
    if (!joiner && !afterJoiner) break;
    out += p;
  }
  return out;
}
