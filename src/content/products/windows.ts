import type { ProductPage } from "../types";

// Glass: see-through window perf and no-glue clings. Lettering, hours and
// frosted vinyl stay on /window-graphics in labels.ts. No prices until David
// approves them (prices.ts).
export const WINDOW_PAGES: ProductPage[] = [
  {
    slug: "window-perf",
    group: "labels",
    navLabel: "Window perf",
    blurb: "Full-color graphics for back glass and storefronts that you can still see out of.",
    metaTitle: "Window Perf for Truck Back Glass and Storefront Windows",
    metaDescription: "Custom window perf for truck and van back glass and storefront windows. People outside see your ad. You still see out. Pickup back glass from $90.",
    h1: "Window perf for back glass and storefronts",
    lede: "Outside, it's a full-color ad. Inside, you still see the street. The film is full of small holes, and your eye looks right past them.",
    layout: "decal",
    hero: {
      src: "/photos/diy/perf-truck.jpg",
      alt: "The back window of a white pickup covered with a navy North Fork Plumbing graphic and phone number",
    },
    prices: ["perf-truck", "perf-van", "perf-storefront"],
    jobs: [
      {
        image: { src: "/photos/jobs/storefront.jpg", alt: "A shop front with printed photo film on the windows and Details Plus Ohio lettering on the glass door" },
        caption: "Printed film on the windows, cut lettering on the door.",
      },
      {
        image: { src: "/photos/jobs/metal-door.jpg", alt: "A metal door covered in a red and white Details Plus Ohio print with a phone number and QR code" },
        caption: "The metal door at the same shop. It isn't glass, so it gets a solid print with no holes.",
      },
    ],
    optionsTitle: "Which glass is it going on?",
    options: [
      {
        name: "Pickup back glass",
        detail: "It's close to upright and right at eye level for the car behind you. Name, what you do, phone number.",
      },
      {
        name: "Van and SUV windows",
        detail: "Back doors and the side windows behind the driver. We leave the windshield and the two front door windows alone.",
      },
      {
        name: "Storefront windows",
        detail: "A photo or a color over the whole pane. It covers the backs of the shelves, and the staff can still see who's pulling in.",
        image: {
          src: "/photos/diy/perf-store.jpg",
          alt: "A brick bakery with one front window covered in a photo of bread loaves and the words East Main Bakery",
        },
      },
      {
        name: "Restaurants and bars",
        detail: "Put the food on the glass. The table by the window keeps its view.",
      },
      {
        name: "Gyms, salons and offices",
        detail: "Some privacy in the daytime. Once it's dark out and your lights are on, people can see in.",
      },
      {
        name: "One panel or a set",
        detail: "Cover one pane, a strip across the bottom, or every window on the front with one picture running across them.",
      },
    ],
    how: {
      title: "How to put perf on back glass",
      steps: [
        ["Clean the outside", "Soap and water first, then rubbing alcohol. Do the corners twice. Let the glass dry all the way."],
        ["Tape it up and check it", "Get it level, stay on the glass and keep off the rubber seal. Step back and look before you peel anything."],
        ["Press it down, then trim", "Work down from the top, pressing from the middle out. Keep it dry, because water gets caught in the holes. It comes as a rectangle, so trim it just inside the seal with a fresh blade."],
      ],
      where: "Flat or gently curved glass, on the outside. Skip windows that roll down or have a wiper running across them.",
    },
    choose: {
      title: "Perf, letters, frosted or a cling?",
      rows: [
        ["A picture or color over the whole window", "Window perf"],
        ["Your name, number or hours", "[Cut vinyl letters](/window-graphics)"],
        ["Privacy day and night", "[Frosted vinyl](/window-graphics). Perf only hides you while it's brighter outside"],
        ["A sale that ends in two weeks", "[Window clings](/window-clings)"],
      ],
    },
    sections: [
      {
        heading: "What does it look like from inside?",
        body: "Like a dark window screen. The back of the film is black, so your eye goes to the light coming through the holes.\n\nIt depends on which side is brighter. In the daytime you see out fine. At night, a lit street is easier to see than a dark one. Rain can fill the holes and blur the view, so our prices include a clear layer over the print. It keeps water and dirt out of them.\n\nSteep glass is harder. On a sedan or hatchback the back window leans so far that you're looking through the holes at an angle, and you see less. Pickups, vans and storefronts are the best places for it.",
        image: {
          src: "/photos/diy/perf-inside.jpg",
          alt: "Looking out a shop window through perforated film, with parked cars and a brick building across the street",
        },
      },
      {
        heading: "Is window perf legal on a back window?",
        body: "In Ohio, once the back glass is covered this much you need outside mirrors on both sides. That's in [Ohio's window rule](https://codes.ohio.gov/ohio-administrative-code/rule-4501-41-03). The windshield and the windows beside the driver have to let a set amount of light through, so perf doesn't go there.\n\nOther states write their own rules. Check yours before you order.\n\nLook at the brake light too. If yours sits behind the glass, tell us and we'll leave it uncovered.",
      },
      {
        heading: "Make it easy to read at a red light",
        body: "The holes take away part of the print, so thin letters fall apart. Use thick ones, with a lot of contrast between the letters and the background.\n\nKeep it short. Your name, what you do and a phone number fit on a pickup window. A list of ten services doesn't.\n\nFor a storefront, use one good photo with a few big words. Send the original photo file, because a small one off a website goes blurry at that size.",
        image: {
          src: "/photos/diy/perf-close.jpg",
          alt: "A hand peeling back the corner of red and white perforated film, showing the small holes and black back",
        },
      },
      {
        heading: "Check the glass before you cover a storefront",
        body: "Sun on dark film heats the glass under it. Tell us if your windows are double-pane, tinted or already have a film on them, and we'll check before anything gets printed.\n\nIf you rent, ask your landlord. Some towns also count window graphics as signs and limit how much of the glass you can cover. One call to the zoning office answers it.",
      },
    ],
    send: [
      "A straight-on photo of the glass",
      "Width and height of the glass you can see",
      "Your logo, and a photo if you want one on it",
      "The year, make and model if it's a vehicle",
    ],
    faqs: [
      {
        q: "How much does window perf cost?",
        a: "A pickup back window starts at $90, a pair of van back doors at $70, and one 36 x 60 shop window at $110. Shipping is extra. Send the width, the height and a photo, and we'll quote yours within 24 hours.",
      },
      {
        q: "Can you see out of perforated window film?",
        a: "Yes. From inside, the holes let you see out while people outside see the graphic. It works best in daylight, when it's brighter outside than inside. Rain on the glass makes it harder to see through.",
      },
      {
        q: "Can a perforated graphic go on the back window?",
        a: "Yes, on the back glass and rear side windows of trucks, vans and SUVs. In Ohio you need outside mirrors on both sides when the back glass is covered. We don't put it on windshields or front door windows.",
      },
      {
        q: "Can you put window perf on yourself?",
        a: "A pickup window, yes. Get a second set of hands, and trim it slowly with a new blade so you don't scratch the glass or cut the seal. A big storefront pane is harder, and we can install that one for you around Columbus.",
      },
      {
        q: "How do you take window perf off?",
        a: "Warm it with a hair dryer, lift a corner and pull it back slowly. Glass cleaner takes care of most of what's left. Go easy with a razor near the edges and any tint.",
      },
    ],
    also: "Doing the doors too? See [truck and van lettering](/vehicle-lettering) or a [truck door kit](/diy-decal-kits). For names and hours on the glass, see [door and window lettering](/window-graphics).",
    related: ["window-graphics", "window-clings", "vehicle-lettering", "fleet-decals"],
    industries: ["food-and-beverage", "construction", "auto-dealers"],
  },
  {
    slug: "window-clings",
    group: "labels",
    navLabel: "Window clings",
    blurb: "No-glue window signs for sales, specials and holidays.",
    metaTitle: "Custom Window Clings for Stores, Restaurants and Sales",
    metaDescription: "Custom window clings for sales, specials and holidays. No glue, and you can use them again. One 24 x 18 from $40. We ship anywhere in the US.",
    h1: "Window clings, up for the sale and down after",
    lede: "No glue. They grip smooth, clean glass, peel off in one piece and go back up next time.",
    layout: "decal",
    hero: {
      src: "/photos/diy/cling-sale.jpg",
      alt: "A round yellow Sidewalk Sale window cling on the front window of a clothing shop",
    },
    prices: ["cling", "cling-5"],
    optionsTitle: "What's it for?",
    options: [
      {
        name: "Sales and events",
        detail: "Big words, one date. Up the night before, down the day after.",
      },
      {
        name: "Restaurant specials",
        detail: "Soup season, patio season, fish on Fridays. One cling for each, and swap them as the menu changes.",
        image: {
          src: "/photos/diy/cling-soup.jpg",
          alt: "A hand peeling the corner of a red window cling that reads Soup is back over a photo of soup and a grilled cheese",
        },
      },
      {
        name: "Holidays and seasons",
        detail: "Leave the year off and it goes back up next December.",
      },
      {
        name: "Shop local and store messages",
        detail: "Now open, now hiring, we ship, dogs welcome.",
        image: {
          src: "/assets/decal-window-clings.jpg",
          alt: "A hand smoothing a round Shop Local window cling onto a storefront window",
        },
      },
      {
        name: "Car windows",
        detail: "On the inside of a side window behind the driver. The wind can take one off the outside.",
      },
      {
        name: "Mirrors and cooler doors",
        detail: "Salon mirrors, display cases and drink coolers. The surface has to be smooth and dry.",
      },
    ],
    how: {
      title: "How to put up a window cling",
      steps: [
        ["Clean the glass", "Glass cleaner and a lint-free cloth. A speck of dust makes a bubble."],
        ["Mist it and lay it down", "A light spray of water lets you slide it into place. Then push the water out from the middle with a flat card."],
        ["Peel it and save it", "Start at a corner. Put it back on the sheet it came on and store it flat, out of the heat."],
      ],
      where: "Smooth, clean glass at about room temperature. Cold glass weakens the grip. Textured, frosted and dirty glass won't hold one.",
    },
    choose: {
      title: "Cling or decal?",
      rows: [
        ["It comes down in a few weeks", "A window cling"],
        ["You want it back up next year", "A window cling, stored flat"],
        ["Your name, phone and hours", "[Cut vinyl letters](/window-graphics)"],
        ["The outside of a car or truck", "[Vinyl lettering](/vehicle-lettering), or [perf](/window-perf) on the back glass"],
        ["A picture over the whole window", "[Window perf](/window-perf)"],
      ],
    },
    sections: [
      {
        heading: "Inside the glass or outside?",
        body: "Inside, if you can. It stays dry, nobody walking by can peel it, and it holds longer. We print it so it reads the right way from the sidewalk.\n\nOutside works for a short run. Wind, rain and cold all loosen the grip. If your glass is dark or mirrored, a cling on the inside may not show, and outside may be the only choice.\n\nStand on the sidewalk and take a photo of the window. We can usually tell from that.",
      },
      {
        heading: "What to put on a sale cling",
        body: "The offer goes biggest. Then the date. Then stop. People read it while they're walking, or at 25 miles an hour.\n\nThink about reusing it. \"Sidewalk sale\" works every summer. \"Sidewalk sale, June 14\" works once. If you need the date, put it on a second small cling and replace only that one.\n\nHang it at eye level, away from the door handle and the hours. If you have four sales a year, order them together and you'll have the whole year in one flat folder.",
      },
    ],
    send: [
      "What it should say",
      "The size, or a photo of the window",
      "Inside or outside the glass",
      "How many, and the date it goes up",
    ],
    faqs: [
      {
        q: "How much do custom window clings cost?",
        a: "One 24 x 18 cling starts at $40, and five start at $85. Shipping is extra. Send the size, how many and the date it goes up, and we'll quote it within 24 hours.",
      },
      {
        q: "Can you reuse window clings?",
        a: "Yes. Peel it slowly, put it back on its backing sheet and keep it flat. If it's dusty next time, rinse it with water and let it dry.",
      },
      {
        q: "Do window clings work outside?",
        a: "For a short run, yes. Weather loosens them, so check the edges after a storm. For anything that stays outside, get a decal.",
      },
      {
        q: "Will a window cling stay on a car window?",
        a: "On the inside, yes, if the glass is clean and close to flat. Keep it off the windshield and the front door windows so it doesn't block your view.",
      },
      {
        q: "Do window clings leave glue behind?",
        a: "No. There's no glue on them. Wipe the glass after you peel one and you're done.",
      },
    ],
    also: "Need the sale on the sidewalk too? See [A-frame signs](/a-frame-signs) and [banners](/banners-and-flags). For the tables, see [menus and table tents](/menus-and-table-tents).",
    related: ["window-graphics", "window-perf", "a-frame-signs", "banners-and-flags"],
    industries: ["food-and-beverage", "real-estate", "auto-dealers"],
  },
];
