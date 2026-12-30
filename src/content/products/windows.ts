import type { ProductPage } from "../types";

// Glass: see-through window perf, no-glue clings and frosted film. Lettering
// and hours stay on /window-graphics in labels.ts. No prices until David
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
        ["Privacy day and night", "[Frosted film](/frosted-window-film). Perf only hides you while it's brighter outside"],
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
  {
    slug: "frosted-window-film",
    group: "labels",
    navLabel: "Frosted glass and privacy film",
    blurb: "Privacy bands, full panels and logos for office glass, exam rooms and doors.",
    metaTitle: "Frosted Window Film and Office Privacy Film, Cut to Size",
    metaDescription: "Frosted window film for office glass, exam rooms and doors. Privacy bands, full panels or your logo, cut to size and shipped anywhere in the US.",
    h1: "Frosted window film for office glass and doors",
    lede: "Blur the view and keep the light. We cut it to fit your glass, with your logo in it if you want one.",
    layout: "sign",
    hero: {
      src: "/photos/diy/frost-band.jpg",
      alt: "Mockup of a glass office front with a frosted band across the middle and a clear North Fork Plumbing logo on the door",
    },
    optionsTitle: "Four ways to frost the glass",
    options: [
      {
        name: "A band across the middle",
        detail: "It covers the part people look through. The glass above and below stays clear, so the room still feels open.",
        image: {
          src: "/photos/diy/frost-band.jpg",
          alt: "Mockup of a frosted band running across a glass door and the glass walls on both sides",
        },
      },
      {
        name: "The whole panel",
        detail: "For exam rooms, HR, payroll and anywhere the screen or the person needs to stay private.",
        image: {
          src: "/photos/diy/frost-panel.jpg",
          alt: "Mockup of a glass door and walls frosted from top to bottom with a clear logo on the door",
        },
      },
      {
        name: "Just your logo",
        detail: "Your name cut out of frosted film on clear glass. It looks etched, and it costs less than covering the door.",
        image: {
          src: "/photos/diy/frost-logo.jpg",
          alt: "Mockup of a frosted North Fork Plumbing logo on a clear glass office door",
        },
      },
      {
        name: "Lines or a pattern",
        detail: "Stripes, squares or a shape from your logo. You get some privacy, and people can see there's glass there.",
        image: {
          src: "/photos/diy/frost-lines.jpg",
          alt: "Mockup of thin frosted stripes across a glass door and walls",
        },
      },
    ],
    choose: {
      title: "Which one does your room need?",
      body: "The pictures above are mockups of the same lobby, so you can compare them. We'll make one from a photo of your own glass before anything is cut.",
      rows: [
        ["You don't want anyone to see who's inside", "The whole panel, floor to ceiling"],
        ["A meeting room that still feels open", "A band, sized to the people sitting down"],
        ["Your name on the front door", "A frosted logo, or [white lettering](/window-graphics) if it has to read from the street"],
        ["A full-color ad on the window", "[Window perf](/window-perf)"],
        ["Privacy for a few weeks", "A printed [window cling](/window-clings)"],
      ],
    },
    how: {
      title: "How frosted film goes on",
      steps: [
        ["Clean the glass", "Soapy water, then a scraper on anything stuck. Dust left behind shows through the film."],
        ["Spray the glass and the film", "Wet the glass and the sticky side of the film. It slides around until you have it straight."],
        ["Push the water out", "Squeegee from the middle to the edges. A little haze is normal and can take a few days to clear."],
      ],
      where: "Flat, smooth glass at room temperature. Skip the inside of a shower and any window that fogs up a lot. You can put up a logo or a narrow band yourself. A tall panel takes two people and some practice.",
    },
    sections: [
      {
        heading: "Can people still see in at night?",
        body: "They see light and soft shapes. Frosted film blurs the view the same way at noon and at midnight, from both sides of the glass. Someone standing right against it will show as a shadow.\n\nMirrored privacy film is a different product. It hides you while it's brighter outside, and it stops working when it gets dark and your lights come on.\n\nFrosted film blurs your view too. If you want to look out, leave the glass clear above the band.",
      },
      {
        heading: "How high should a privacy band go?",
        body: "Do it with painter's tape before you measure. Sit in the chair people will use and have someone stand in the hallway. Put tape where their eyes land. Then trade places.\n\nMark the bottom the same way. Under a desk, that usually means low enough to hide knees and bags. Look at the computer screens too, because a screen facing the glass is often what you're trying to cover.\n\nMeasure each pane by itself, and tell us how high the band sits from the floor. We'll line it up from one pane to the next, door included.",
      },
      {
        heading: "Your logo, frosted or clear",
        body: "There are two ways to do it. Cut the logo out of frosted film and put it on clear glass. Or frost the panel and leave the logo clear, so the room behind shows through it.\n\nThe frosted one is easier to read when the room behind it is dark or busy. The clear one gives you the privacy and the name in a single piece. Thin lines and tiny type get lost either way, so we'll simplify the logo if it needs it and show you on the proof.",
      },
      {
        heading: "Glass doors people walk into",
        body: "A clean glass wall is easy to miss. A band, a stripe or a row of shapes at eye level tells people it's there.\n\nSome states have rules about it. [New York](https://www.law.cornell.edu/regulations/new-york/12-NYCRR-47.8), for one, spells out how high the marks on a clear glass door have to be. Ask your building department what applies to you, and whether frosted film counts, because some rules want a solid mark. Then send us the heights and we'll cut to them.",
      },
      {
        heading: "Check these before you order",
        body: "If you rent, ask the landlord. If the glass is in a hallway wall or a stairwell door, look for a small label in the corner. That can mean it's fire-rated, and the building manager should say yes before anything goes on it.\n\nThis film is for privacy. If the room gets too hot, a window tint shop can sell you film made for sun.\n\nPlanning color on a sunny window? Keep it light. Dark ink soaks up heat, and that can crack the glass.",
      },
    ],
    send: [
      "A photo of the glass, straight on",
      "Width and height of each pane, in inches",
      "How high the frosted part should start and stop",
      "Your logo, if it goes on the glass",
    ],
    faqs: [
      {
        q: "How much does frosted window film cost?",
        a: "It goes by the size of the glass and how much cutting there is. A small logo is the least, a wall of glass is the most. Send photos and measurements and we'll price it within 24 hours.",
      },
      {
        q: "Can you see through frosted window film?",
        a: "You see light, color and soft shapes. You can't read a screen or make out a face a few feet back. Right up against the glass, a person shows as a shadow.",
      },
      {
        q: "Does frosted window film block light?",
        a: "Most of the light still comes through. It gets softer and spreads out, so the room stays bright.",
      },
      {
        q: "How do you clean frosted window film?",
        a: "Leave it alone for the first month while the glue sets. After that, use a soft cloth with water and a little mild soap. No ammonia, no scrub pads, no razor blades.",
      },
      {
        q: "How do you remove frosted window film?",
        a: "Warm a corner with a hair dryer or a heat gun on low, then peel slowly. Going fast leaves glue behind. Adhesive remover and a scraper take care of what's left on the glass.",
      },
      {
        q: "Can you put film on glass that's already frosted?",
        a: "On the smooth side, yes. Film needs flat, smooth glass to grip, so it won't hold on the rough side. Run a hand over both sides and tell us which is which.",
      },
    ],
    also: "Need the name and hours on the front door too? See [door and window lettering](/window-graphics). For the wall behind the desk, see [wall and floor graphics](/wall-and-floor-graphics).",
    related: ["window-graphics", "window-perf", "wall-and-floor-graphics", "window-clings"],
    industries: ["medical-specialty", "dental", "real-estate"],
  },
];
