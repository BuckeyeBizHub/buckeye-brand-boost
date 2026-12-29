// The picture part of the sample logos. One mark per trade, picked from the
// typed name, so "Miller Roofing" gets a roof and "North Fork Plumbing" gets a
// pipe that forks like a river. No match: the initials in a badge.
//
// Every mark sits in a 100 x 100 box. "main" shapes take the logo color, "cut"
// shapes take the background color, "pop" shapes take the accent (the logo
// color again when a decal is one color).

export type Part = { d: string; as?: "main" | "cut" | "pop"; line?: number };
export type MarkId = keyof typeof MARKS;

export const MARKS = {
  // A wye fitting pointing up (north), a drop between the arms.
  pipe: [
    { d: "M50 90V61L21 32M50 61L79 32", line: 21 },
    { d: "M7.5 45.5L34.5 18.5M92.5 45.5L65.5 18.5M31 92h38", line: 13 },
    { d: "M15.5 52L41 26.5M84.5 52L59 26.5M36 83.5h28", as: "cut", line: 3 },
    { d: "M50 1c5 8 9.5 13 9.5 19.5a9.5 9.5 0 0 1-19 0C40.5 14 45 9 50 1z", as: "pop" },
  ],
  roof: [
    { d: "M50 10L2 52l9 10L50 28l39 34 9-10-16-14V16H69v11z" },
    { d: "M50 38L19 65v27h62V65z", as: "pop" },
    { d: "M42 92V68h16v24z", as: "cut" },
  ],
  bolt: [
    { d: "M50 2l41.6 24v48L50 98 8.4 74V26z" },
    { d: "M58 13L25 56h20l-7 32 37-45H53z", as: "cut" },
  ],
  // Flame outside, snowflake inside.
  flame: [
    { d: "M55 0c4 15 29 27 29 58a34 34 0 0 1-68 4c0-15 8-22 13-33 5 4 8 8 9 14C49 33 57 18 55 0z" },
    { d: "M50 43v42M31.8 53.5l36.4 21M31.8 74.5l36.4-21M43 46l7 6 7-6M43 82l7-6 7 6", as: "cut", line: 5 },
  ],
  leaf: [
    { d: "M94 6C48 4 12 20 12 56c0 10 3 18 8 24C44 36 62 30 72 26 52 42 38 58 26 86c8 6 18 7 28 4C86 82 94 46 94 6z" },
    { d: "M6 98c4-14 8-24 15-36l8 5C22 78 18 87 15 98z", as: "pop" },
  ],
  roller: [
    { d: "M14 8h62a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z" },
    { d: "M82 23h12v29H52v14", line: 7 },
    { d: "M44 64h16v28a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z" },
    { d: "M18 40h14v18a7 7 0 0 1-14 0z", as: "pop" },
  ],
  hammer: [
    { d: "M20 12h42c14 0 24 8 30 20-10-5-18-6-26-5v11H20l-6-4V16z" },
    { d: "M35 42h21l4 50a6 6 0 0 1-6 6H37a6 6 0 0 1-6-6z", as: "pop" },
  ],
  wrench: [
    { d: "M50 2l12 3 3 11 9 4 10-6 9 9-6 10 4 9 11 3v12l-11 3-4 9 6 10-9 9-10-6-9 4-3 11H50 38l-3-11-9-4-10 6-9-9 6-10-4-9-11-3V45l11-3 4-9-6-10 9-9 10 6 9-4 3-11z" },
    { d: "M61 27a15 15 0 0 0-17 20L27 64a6.5 6.5 0 0 0 9 9l17-17a15 15 0 0 0 20-17l-9 8-9-2-2-9z", as: "cut" },
  ],
  sparkle: [
    { d: "M42 14c4 24 12 32 36 36-24 4-32 12-36 36-4-24-12-32-36-36 24-4 32-12 36-36z" },
    { d: "M80 2c2 11 6 15 17 17-11 2-15 6-17 17-2-11-6-15-17-17 11-2 15-6 17-17zM80 66c2 9 5 12 14 14-9 2-12 5-14 14-2-9-5-12-14-14 9-2 12-5 14-14z", as: "pop" },
  ],
  plate: [
    { d: "M50 2a48 48 0 1 0 0 96 48 48 0 0 0 0-96z" },
    { d: "M30 22v18c0 6 3 9 6 10v28h7V50c3-1 6-4 6-10V22h-5v16h-2.5V22h-4v16H35V22zM60 22c7 3 11 11 11 22 0 6-2 9-5 10v24h-7V22z", as: "cut" },
  ],
  tooth: [
    { d: "M50 14C38 4 12 4 12 32c0 16 7 24 10 40 2 12 4 24 11 24 9 0 6-30 17-30s8 30 17 30c7 0 9-12 11-24 3-16 10-24 10-40C88 4 62 4 50 14z" },
    { d: "M36 18c-9 0-13 6-13 15", as: "cut", line: 5 },
  ],
  paw: [
    { d: "M50 46c16 0 30 20 30 34 0 10-8 14-16 12-5-1-9-2-14-2s-9 1-14 2c-8 2-16-2-16-12 0-14 14-34 30-34z" },
    { d: "M35 6a10 15 0 1 0 .1 0zM65 6a10 15 0 1 0 .1 0zM12 32a9.5 13 0 1 0 .1 0zM88 32a9.5 13 0 1 0 .1 0z" },
  ],
} satisfies Record<string, Part[]>;

/** First match wins. \b keeps "Fairview" from counting as "air". */
const TRADES: [RegExp, MarkId][] = [
  [/\b(plumb|drain|sewer|septic|pipe|rooter|water heater)/i, "pipe"],
  [/\b(heat|cool|hvac|air cond|air\b|furnace|mechanical|refriger)/i, "flame"],
  [/\b(roof|gutter|siding|exterior)/i, "roof"],
  [/\b(electric|power|solar|generator|wiring)/i, "bolt"],
  [/\b(lawn|landscap|tree|garden|turf|mow|green|nurser)/i, "leaf"],
  [/\b(paint|drywall|coating)/i, "roller"],
  [/\b(clean|wash|maid|janitor|detail)/i, "sparkle"],
  [/\b(auto|cars?\b|tires?\b|motor|garage|towing|transmission|repair|diesel|welding|machine)/i, "wrench"],
  [/\b(construct|contract|build|remodel|concrete|carpent|handyman|excavat|renovat|floor|fenc|deck)/i, "hammer"],
  [/\b(caf|coffee|pizza|grill|kitchen|bbq|barbecue|diner|restaurant|catering|deli|baker|taco|food|eatery)/i, "plate"],
  [/\b(dent|ortho|endo|smile)/i, "tooth"],
  [/\b(pet|pets|vet|veterinary|dog|groom|kennel|paws?)\b/i, "paw"],
];

export const markFor = (name: string): MarkId | null => TRADES.find(([re]) => re.test(name))?.[1] ?? null;

/** Words that go in the bar under the name: "Miller" big, "Roofing" in the bar. */
const TAIL =
  /^(plumbing|drains?|sewer|septic|rooter|heating|cooling|hvac|air|roofing|gutters?|siding|exteriors?|electric|electrical|solar|power|lawn|lawncare|landscaping|landscapes?|tree|garden|painting|painters?|drywall|cleaning|cleaners|wash|washing|detailing|auto|tires?|motors|garage|towing|repair|welding|machine|construction|contracting|contractors?|builders?|building|remodeling|concrete|carpentry|handyman|excavating|excavation|renovations?|flooring|fencing|fence|decks|cafe|coffee|pizza|grill|kitchen|bbq|diner|catering|deli|bakery|dental|dentistry|orthodontics|endodontics|vet|veterinary|grooming|kennel|care|services?|company|co|group|inc|llc|supply|shop|store|sons|solutions|systems|insurance|realty|law|fitness|athletics|salon|spa|boutique|school|church|&|and|\+)[.,]*$/i;

/** ["North Fork", "Plumbing"]. No second part when nothing fits the bar. */
export function splitName(name: string): [string, string] {
  const w = name.split(" ");
  let i = w.length;
  while (i > 1 && TAIL.test(w[i - 1])) i--;
  // "Bob & Sons" stays whole: a bar can't start with "&".
  if (i < w.length && /^(&|and|\+)$/i.test(w[i])) return [name, ""];
  return i === w.length ? [name, ""] : [w.slice(0, i).join(" "), w.slice(i).join(" ")];
}
