import type { ProductPage } from "../types";

// /vehicle-wraps. David doesn't quote or sell his own wraps: he writes up the
// job, takes it to at least five installers and negotiates. The page itself is
// src/views/VehicleWraps.tsx; this file holds its title, description and the
// longer text at the bottom. /fleet-wraps is a normal product page: the DIY fleet
// kit first, then at least five installers bidding. Never put a wrap price in
// this file.
export const VEHICLE_PAGES: ProductPage[] = [
  {
    slug: "vehicle-wraps",
    group: "vehicles",
    navLabel: "Wraps and fleets",
    blurb: "Tell me the job. At least five installers bid on it, I negotiate and you pick.",
    metaTitle: "Vehicle Wraps and Fleet Lettering in Columbus: 5 Bids",
    metaDescription:
      "Full wraps, partial wraps and fleet lettering around Columbus. I write up your job, get at least five installers to bid on it and negotiate. You pick.",
    eyebrow: "Wraps and fleets",
    h1: "One wrap job. At least five installers bidding on it.",
    tagline: "Tell me the job. I get the bids.",
    lede: "Full wraps, partial wraps and fleet lettering around Columbus. I get the quotes, negotiate the price and bring you the best of them.",
    hero: {
      src: "/photos/diy/auc.jpg",
      alt: "Five installers hold up numbered bidding paddles in front of a blank white van",
    },
    options: [],
    uses: [],
    sections: [
      {
        heading: "Full wrap, partial wrap or lettering?",
        body: "A full wrap covers every painted panel. It gets the most attention and hides a tired paint job. It also costs the most, so it makes the most sense on a vehicle you plan to keep and drive hard. Box trucks and trailers have big flat sides, which makes them the best billboards you can own.\n\nA partial wrap covers the sides, doors and back and lets the paint fill in the rest. If the vehicle color works with your brand, a partial can look close to a full wrap for a lot less.\n\nLettering is your logo, name, phone and website in vinyl. If you have five trucks and a tight budget, lettering on all five usually beats a full wrap on one. You can do that with [a kit you put on yourself](/diy-decal-kits) or have me install it. See [vehicle lettering](/vehicle-lettering).",
      },
      {
        heading: "What affects the cost of a vehicle wrap?",
        body: "Size is the big one. A box truck has a lot more surface than a pickup, and a full wrap on a high-roof van takes more vinyl and more install time than a partial on a smaller vehicle.\n\nAfter size comes coverage, design work and the shape of the vehicle. Deep curves, rivets and bumpers take longer to wrap clean. Paint condition matters too. Vinyl needs a solid surface, so peeling clear coat or rust has to be dealt with first.\n\nI don't set the price. The installers do, and they all bid on the same job sheet. The year, make and model plus a few photos are enough to start one.",
      },
      {
        heading: "How long does a vehicle wrap last, and how do you care for it?",
        body: "A good commercial wrap lasts for years, not months. How many depends on the vinyl, how much sun the vehicle sees, Ohio winters and road salt, and how it gets washed. Flat surfaces like the hood and roof take the most sun and usually wear first.\n\nCare is simple. Hand wash with mild soap. Skip the brush car washes. Keep a pressure washer away from the edges and seams. Get bird droppings, fuel and tree sap off quickly, before they bake in.\n\nWhen it's time to come off, a wrap that was installed and removed the right way on sound factory paint generally leaves the paint underneath in good shape. That helps at trade-in time.",
      },
      {
        heading: "Why give every truck in the fleet the same look?",
        body: "Five trucks with five different looks read like five different companies. Five trucks in the same design read like one established business that's busy all over town. People notice the repeat. See the same van in Westerville on Monday and Hilliard on Thursday, and your name sticks.\n\nA matching fleet also makes your crew easier to trust. When a homeowner sees a marked van pull into the driveway, they know who's at the door before anyone gets out.\n\nThe rules are simple: same logo, same colors, same phone number in the same spot on every vehicle.",
      },
      {
        heading: "Do you have to wrap every truck?",
        body: "No. Most fleets aren't all new. Put full or partial wraps on the vans you'll keep for years, and put matching door lettering on the older trucks you plan to replace. Same fonts, same colors, same logo. From the street it reads as one fleet.\n\nNobody can park the whole fleet for a week, either. Tell me which trucks can be down on which days. That goes on the job sheet, so installers bid on doing one truck, or a couple, at a time while the rest keep running jobs.",
      },
    ],
    faqs: [
      {
        q: "Is a partial wrap worth it?",
        a: "For a lot of trades, yes. A partial covers the panels people actually look at and lets your paint do the rest. If the vehicle color works with your brand, you get most of the look for a lot less.",
      },
      {
        q: "Will a vehicle wrap damage my paint?",
        a: "On factory paint in good shape, a wrap that's installed and removed the right way generally won't. It can even shield the paint from sun and light scratches. Repainted panels and peeling clear coat are the exception, so I'll ask about paint condition up front.",
      },
      {
        q: "Can a leased vehicle be wrapped?",
        a: "Usually, yes. Check your lease terms first. Because a wrap comes off, a lot of businesses wrap leased vans and have the graphics removed before turn-in.",
      },
      {
        q: "Can the look match across vans, pickups and box trucks?",
        a: "Yes. The layout gets fitted to each body style, so the logo, colors and phone number land in the same place on every one.",
      },
      {
        q: "Can I add vehicles to the fleet later?",
        a: "Yes. I keep the art on file, so a new van can match the rest.",
      },
      {
        q: "Which vehicles do you take on?",
        a: "Ones that work for your business: work vans, pickups, box trucks, trailers and food trucks around Columbus and Central Ohio.",
      },
    ],
    related: [],
    industries: ["roofing", "construction", "lawn-care-landscaping", "fleet-and-logistics", "food-and-beverage"],
  },
  {
    slug: "fleet-wraps",
    group: "vehicles",
    navLabel: "Fleet decals and wraps",
    blurb: "A kit your crew puts on, or at least five installers bidding on the whole fleet.",
    metaTitle: "Fleet Wraps and Fleet Decal Kits in Columbus, Ohio",
    metaDescription:
      "Letter 5 trucks with a DIY fleet kit from $645: doors, USDOT and unit numbers. Want wraps? I get at least five Columbus installers to bid on your fleet.",
    eyebrow: "Fleet decals and wraps",
    h1: "Fleet Wraps and Fleet Decal Kits in Columbus, Ohio",
    tagline: "Letter the flat trucks yourself. I'll shop out the wraps.",
    lede: "A fleet kit for 5 trucks starts at $645: both doors, USDOT and unit numbers, one color, one numbered bag for each truck. If you want full or partial wraps, I write up one job sheet and take it to at least five installers around Columbus.",
    kitFirst: true,
    secondButton: { label: "Get my fleet bid out", href: "/vehicle-wraps#job" },
    hero: {
      src: "/photos/diy/fleet.jpg",
      alt: "Five matching white vans numbered 07 to 11 against a red wall",
    },
    prices: ["kit-fleet-5", "kit-truck-doors", "kit-usdot"],
    optionsTitle: "Kit, wrap or some of each",
    options: [
      {
        name: "The DIY fleet kit",
        detail: "Both doors, USDOT and unit numbers in one color. Every truck gets its own bag, marked with its number, and there are two squeegees so two people can work.",
      },
      {
        name: "Full wraps, bid out",
        detail: "Every painted panel covered. I take the job to at least five installers and negotiate the price.",
      },
      {
        name: "Partial wraps, bid out",
        detail: "Sides, doors and back, with your paint color doing the rest. Same job sheet, same installers bidding.",
      },
      {
        name: "Some of each",
        detail: "Wraps on the vans you'll keep for years and door kits on the older trucks. Same logo, same colors, same phone number in the same spot.",
      },
    ],
    uses: [
      "HVAC, plumbing and electrical fleets",
      "Roofing and construction crews",
      "Lawn care trucks and trailers",
      "Delivery and logistics vans",
      "Moving companies",
      "Pest control and cleaning services",
    ],
    sections: [
      {
        heading: "Start with one truck",
        body: "Put the first set on one truck and look at it from across the lot. If something needs to move, tell me before you do the rest.\n\nFlat doors on factory paint are a good fit for a kit. Rivets, ribs, deep curves and peeling clear coat aren't. Send a photo of each kind of truck you run and I'll tell you which ones your crew can do. [See how a kit goes on](/diy-decal-kits).",
      },
      {
        heading: "How at least five installers bid on your fleet",
        body: "You send photos of every side. I write up one job sheet: film, laminate, coverage, old graphics to remove, design and dates. Each installer prices the same sheet, in writing.\n\nThen I go back to the best ones on price, dates and warranty. You see the bids side by side, with my pick and why, and you choose. If none of them are right, you don't have to use one. [Write up your job](/vehicle-wraps).\n\nThe installer you pick pays me. You don't get a separate bill from me.",
      },
      {
        heading: "Keep the rest of the fleet working",
        body: "Tell me which trucks can be down on which days. That goes on the job sheet, so installers bid on doing one or two trucks at a time.\n\nWith a kit, your crew picks the day. Do a truck when it's parked.",
      },
    ],
    faqs: [
      {
        q: "How much does it cost to letter a fleet?",
        a: "A kit for 5 trucks starts at $645, with both doors, USDOT and unit numbers in one color. You put it on. For more trucks, send me the count and I'll price it.",
      },
      {
        q: "How much does it cost to wrap a fleet?",
        a: "I don't set wrap prices. Send me the makes, models and how many of each, and I'll get at least five installers to bid on the same job sheet.",
      },
      {
        q: "Will the next truck match?",
        a: "Yes. I keep the art, colors and sizes on file, so truck nine matches truck one.",
      },
      {
        q: "Can you match the look across vans, pickups and box trucks?",
        a: "Yes. The layout gets fitted to each kind of truck you run, and you approve a proof for each one.",
      },
      {
        q: "Can we wrap some trucks and letter the others?",
        a: "Yes, and a lot of fleets should. Wrap the ones you'll keep, put door kits on the ones you won't, and use the same colors and phone number on all of them.",
      },
    ],
    related: ["vehicle-wraps", "vehicle-lettering", "car-magnets", "custom-apparel"],
    industries: ["fleet-and-logistics", "roofing", "construction", "lawn-care-landscaping"],
  },
];
