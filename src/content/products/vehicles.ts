import type { ProductPage } from "../types";

// /vehicle-wraps. David doesn't quote or sell his own wraps: he writes up the
// job, takes it to at least five installers and negotiates. The page itself is
// src/views/VehicleWraps.tsx; this file holds its title, description and the
// longer text at the bottom. The old /fleet-wraps page moved in here on
// 2026-12-28 and now redirects. Never put a wrap price in this file.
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
];
