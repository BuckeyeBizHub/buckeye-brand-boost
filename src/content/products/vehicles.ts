import type { ProductPage } from "../types";

// Full wraps (price only, its own view in src/views/VehicleWraps.tsx) and the DIY
// fleet decal sets. Never put a wrap price in this file.
export const VEHICLE_PAGES: ProductPage[] = [
  {
    slug: "vehicle-wraps",
    group: "vehicles",
    navLabel: "Full wraps",
    blurb: "Send photos and we'll price it.",
    metaTitle: "Get a Full Van or Truck Wrap Priced in Columbus, Ohio",
    metaDescription: "Need a full wrap on a work van or truck around Columbus? Send photos and we'll send back a price. Most work trucks do fine with a door decal kit from $99.",
    h1: "Need a full wrap? We'll price it.",
    lede: "Send photos of the vehicle and what you want on it. We'll send back a price. Most work trucks don't need one, though.",
    hero: {
      src: "/photos/diy/fleet.jpg",
      alt: "Five white vans numbered 07 to 11, each with the North Fork Plumbing logo, against a red wall",
    },
    options: [],
    sections: [],
    faqs: [],
    related: ["vehicle-lettering", "fleet-decals"],
    industries: ["roofing", "construction", "lawn-care-landscaping", "fleet-and-logistics", "food-and-beverage"],
  },
  {
    slug: "fleet-decals",
    group: "vehicles",
    navLabel: "Fleet decal sets",
    blurb: "The same layout on every truck, with a numbered bag for each one.",
    metaTitle: "Fleet Truck Decals and Unit Numbers, 5 Trucks From $645",
    metaDescription: "Match every truck with decals your crew puts on: both doors, USDOT and unit numbers, one numbered bag per truck. 5 trucks from $645. Start with one.",
    h1: "Fleet decal sets for service trucks",
    lede: "The same layout on every truck, with its own numbered bag, unit number and USDOT. Your crew puts them on when a truck is parked.",
    layout: "decal",
    hero: {
      src: "/photos/diy/fleet.jpg",
      alt: "Five white vans numbered 07 to 11, each with the North Fork Plumbing logo, against a red wall",
    },
    wide: true,
    prices: ["kit-fleet-5", "kit-truck-doors", "kit-usdot"],
    optionsTitle: "What each truck gets",
    options: [
      {
        name: "Its own numbered bag",
        detail: "Everything for truck 07 is in the bag marked 07. Nobody sorts letters in the parking lot.",
        image: {
          src: "/photos/diy/t3.jpg",
          alt: "A fleet kit with one numbered bag for each truck",
        },
      },
      {
        name: "Both doors, same spot",
        detail: "Every truck gets the same logo, colors and phone number, measured from the same edge.",
        image: {
          src: "/photos/diy/s2.jpg",
          alt: "A decal taped to a truck door with a hand holding a tape measure under it",
        },
      },
      {
        name: "Unit numbers and USDOT",
        detail: "Unit numbers so you know who called about truck 9. USDOT on both sides, sized to read from 50 feet.",
      },
      {
        name: "Different body styles",
        detail: "Vans, pickups and box trucks each get their own layout, and you approve a proof for each kind.",
        image: {
          src: "/photos/diy/truck.jpg",
          alt: "A white work truck with the North Fork Plumbing logo and phone number on the door",
        },
      },
    ],
    how: {
      title: "Start with one truck",
      steps: [
        ["Do one", "Put the first set on one truck. The practice decal comes first."],
        ["Look at it", "Step back across the lot. If something needs to move, tell us before you do the rest."],
        ["Do the others", "Take them one at a time as they're parked. There are two squeegees, so two people can work."],
      ],
      where: "Flat doors on factory paint. Send us a photo of each kind of truck you run and we'll tell you which ones your crew can do.",
    },
    choose: {
      title: "Which trucks can your crew do?",
      rows: [
        ["Flat doors, factory paint", "Use the fleet set"],
        ["Rivets, ribs or deep curves", "Send a photo first"],
        ["Peeling clear coat or rust", "Fix the paint before any decal"],
        ["A truck you'll sell this year", "[Magnets](/car-magnets), if the doors are steel"],
      ],
    },
    sections: [
      {
        heading: "Keep the next truck matching",
        body: "We keep your art, colors and sizes on file. When you buy another van, send us the make and the unit number. It gets the same layout, so truck nine matches truck one.",
      },
      {
        heading: "Why matching trucks matter",
        body: "Five trucks with five different looks read like five companies. Five that match look like one business that's busy all over town.\n\nIt helps at the door too. When a homeowner sees the van in the driveway, they know who's knocking.",
      },
    ],
    send: [
      "How many trucks, and the make of each",
      "One photo of each kind of truck, side on",
      "Your logo, phone and USDOT number",
      "The unit numbers you want on them",
    ],
    faqs: [
      {
        q: "How much does it cost to letter a fleet?",
        a: "A set for 5 trucks starts at $645. That's $129 a truck, with both doors, USDOT and a unit number on each one, in one color. You put it on. For more trucks, send us the count and we'll price it.",
      },
      {
        q: "Do you have to order for every truck at once?",
        a: "No. Order one, put it on, and make sure you like it. We keep the file, so the rest match.",
      },
      {
        q: "Can you match vans, pickups and box trucks?",
        a: "Yes. The layout gets fitted to each kind of truck, and the logo and phone number land in the same spot on all of them.",
      },
      {
        q: "Do you install fleet decals?",
        a: "Around Columbus, ask us. Tell us how many trucks and where they're parked.",
      },
      {
        q: "What if one gets messed up?",
        a: "We cut that one decal again free, once per kit. Tell us the unit number and which side.",
      },
    ],
    also: "One truck to letter? See [truck door lettering](/vehicle-lettering). Trailers in the fleet? See [trailer decals](/trailer-decals). Shirts to match are on the [custom apparel](/custom-apparel) page. Need a full wrap? [Send photos and we'll price it](/vehicle-wraps).",
    related: ["vehicle-lettering", "car-magnets", "custom-apparel", "vehicle-wraps"],
    industries: ["fleet-and-logistics", "roofing", "construction", "lawn-care-landscaping"],
  },
];
