import type { ProductPage } from "../types";

// Banners, tents, displays and signs.
export const SIGN_PAGES: ProductPage[] = [
  {
    slug: "yard-signs-and-signage",
    group: "signs",
    navLabel: "Yard signs and signage",
    blurb: "18 x 24 yard signs with stakes, by the stack.",
    metaTitle: "Custom Yard Signs with Stakes in Columbus, Ohio, From $95",
    metaDescription: "Custom 18 x 24 yard signs for Columbus contractors, realtors and events. 10 signs printed on both sides, stakes included, from $95. Quote in 24 hours.",
    h1: "Yard signs in Columbus, a stack for every truck",
    lede: "Put one in at every job and pull it when you leave. Ten 18 x 24 signs start at $95, and the stakes are included.",
    layout: "sign",
    art: "yard-sign",
    hero: {
      src: "/photos/1774656451713-ra2xilr8paq.jpeg",
      alt: "Blue thank-you yard sign on wire stakes in the grass beside a tree-lined street",
    },
    prices: ["yard-signs"],
    optionsTitle: "Pick the job",
    options: [
      {
        name: "Job site signs",
        detail: "One in every yard you work. The neighbors see your name all week.",
        image: {
          src: "/photos/roofing-yard-sign-contractors.jpg",
          alt: "A stack of printed yard signs that read Roofing Contractors, Free Estimates",
        },
      },
      {
        name: "Open house and directional",
        detail: "Arrows that walk people from the main road to the front door.",
        image: {
          src: "/assets/industry-realestate.jpg",
          alt: "Blue Open House sign with a white arrow in front of a house",
        },
      },
      {
        name: "Teams and schools",
        detail: "Player signs, senior night and spirit signs for the front yard.",
        image: {
          src: "/assets/gallery/sports-yard-sign-football-2026.jpg",
          alt: "Green Go Tigers yard sign with a football and the number 12 in a front yard",
        },
      },
      {
        name: "Thank-you and event signs",
        detail: "For a finish line, a parking lot or the end of the drive.",
        image: {
          src: "/photos/1774656451713-ra2xilr8paq.jpeg",
          alt: "Blue thank-you yard sign on wire stakes in the grass beside a tree-lined street",
        },
      },
      {
        name: "Hanging on a fence",
        detail: "Ask me for grommets when you send the job.",
      },
    ],
    how: {
      title: "In the ground in three moves",
      steps: [
        ["Slide the sign on the stake", "The wires go up into the flutes in the plastic."],
        ["Push the stake in", "Step on the crossbar. Work gloves help."],
        ["Pull it when you're done", "Wipe it off and put it in the next yard."],
      ],
      where: "Lawns and soft ground. Ask the homeowner first.",
    },
    choose: {
      title: "Coroplast, aluminum or A-frame: which sign fits the job",
      body: "Coroplast is the corrugated plastic most yard signs are made of. It's light, waterproof and cheap enough to order by the dozen. It's built for months outside, not years. Use it for job sites, listings, events and campaigns.\n\nAluminum is the one to buy when the sign stays put. Parking spots, gates, building entrances, fences. A 12 x 18 aluminum sign starts at $35 and holds up far longer than plastic.\n\nA-frame sidewalk signs stand outside your door while you're open and come in at night. Good for storefronts, salons, cafes and anyone on a busy Central Ohio sidewalk. My aluminum signs and A-frame signs pages go deeper on both. Tell me where the sign goes and how long it needs to last, and I'll point you to the right one.",
      rows: [
        ["A job, a listing or an event", "A plastic yard sign"],
        ["It stays up for years", "[An aluminum sign](/aluminum-signs)"],
        ["A sidewalk, no grass", "[An A-frame](/a-frame-signs)"],
        ["A corner lot or a two-way street", "Print both sides"],
      ],
    },
    sections: [
      {
        heading: "What to put on a yard sign so people can read it",
        body: "People read a yard sign from the street, usually from a moving car. That gives you a few seconds. Most signs I see try to say too much.\n\nStick to three things: your name, what you do and a phone number or website. Make the phone number big. Use dark text on a light background or the reverse, never two colors that fight each other. Leave empty space around the words.\n\nGo double-sided if traffic comes from both directions, like a corner lot or a busy street in Westerville or Grove City. Send me your logo and what you want it to say. I'll lay it out, and you approve the proof before anything prints.",
      },
      {
        heading: "Why contractors put a yard sign at every job",
        body: "A yard sign is one of the cheapest ads a roofer, painter or landscaper can buy. You're already at the house. The neighbors are already watching the crew. A sign by the driveway tells them who's doing the work and how to call you.\n\nOrder them by the stack so every truck carries a few. Ten 18 x 24 signs with H-stakes start at $95, and reorders cost less per sign because the file is already set up.\n\nAsk the homeowner first, pull the sign when the job wraps up, and put it in the next yard. One clean sign that keeps coming back out of the truck all season earns its keep.",
      },
    ],
    send: ["How many, and how many trucks", "One side or two", "Your logo and phone number", "Stakes or grommets"],
    faqs: [
      {
        q: "How much do yard signs cost?",
        a: "Ten 18 x 24 yard signs, printed on both sides with H-stakes, start at $95. A 12 x 18 aluminum sign starts at $35. Price depends on size, quantity and material, and the price per sign drops as quantity goes up.",
      },
      {
        q: "What size is a standard yard sign?",
        a: "18 x 24 inches is the most common size. It reads from the street and fits standard H-stakes. For a busy road, go bigger. Every sign is custom, so any size is fine.",
      },
      {
        q: "How long do corrugated plastic yard signs last outside?",
        a: "Coroplast is made for outdoor use and handles rain and snow. It's meant for months, not years, and the sun fades the print over time. If the sign stays up long term, I'd go aluminum.",
      },
      {
        q: "Do yard signs come with stakes?",
        a: "The $95 starting price for 10 yard signs includes H-stakes. If you'd rather hang them on a fence, ask for grommets when you request the quote.",
      },
      {
        q: "Do I see the sign before it prints?",
        a: "Yes. You get a proof to approve first. Nothing prints until you say it's right.",
      },
      {
        q: "How fast can I get yard signs?",
        a: "Your quote comes back within 24 hours. Production time depends on the size and quantity, and I'll give you a date with the quote.",
      },
    ],
    also: "Working one street at a time? [Door hangers](/door-hangers) pair well with a yard sign. For a job site fence, see [mesh banners](/banners-and-flags).",
    related: ["aluminum-signs", "a-frame-signs", "banners-and-flags", "door-hangers"],
    industries: ["roofing", "construction", "lawn-care-landscaping", "real-estate"],
  },
  {
    slug: "aluminum-signs",
    group: "signs",
    navLabel: "Aluminum and rigid signs",
    blurb: "Aluminum, ACM, PVC and acrylic signs for lots, gates, entrances and lobbies.",
    metaTitle: "Custom Aluminum Signs for Business in Columbus, Ohio",
    metaDescription: "Aluminum, ACM, PVC and acrylic signs for Columbus parking lots, gates, entrances and lobbies. 12 x 18 aluminum sign from $35. Free quote within 24 hours.",
    h1: "Aluminum signs in Columbus for spots that don't change",
    lede: "Parking, gates, entrances and walls. Tell me where it hangs and I'll tell you what holds up there.",
    layout: "sign",
    hero: {
      src: "/assets/yard-sign-event-directional-real.jpg",
      alt: "Printed parking, event parking, no parking and restroom signs mounted on a concrete wall, with a blue parking post on the pavement",
    },
    prices: ["aluminum-sign"],
    optionsTitle: "What holds up where",
    options: [
      {
        name: "Outside on a post, gate or fence: aluminum",
        detail: "Takes rain and snow and holds its shape. Ask for rounded corners and mounting holes.",
        image: {
          src: "/assets/yard-sign-event-directional-real.jpg",
          alt: "Printed parking, event parking, no parking and restroom signs mounted on a concrete wall",
        },
      },
      {
        name: "Big sign on a building: ACM",
        detail: "Two thin aluminum sheets with a plastic core. It stays flat at bigger sizes.",
      },
      {
        name: "Inside on a wall: PVC",
        detail: "Light, plain and easy to hang. Room signs, menu boards and office signs.",
      },
      {
        name: "Behind the front desk: acrylic",
        detail: "Clear or white with a glossy face. Ask about standoffs.",
      },
      {
        name: "Suite numbers and door signs",
        detail: "Hours, room names and arrows so visitors find the right door.",
      },
      {
        name: "Parking and safety signs",
        detail: "Reserved, visitor, tow-away and job site signs.",
        href: "/safety-and-parking-signs",
      },
    ],
    how: {
      title: "Get the mounting right",
      steps: [
        ["Measure the spot", "Write down the width, the height and how high it sits."],
        ["Tell me what's behind it", "A post, brick, a fence and a door each mount a different way."],
        ["I put the holes where they belong", "The proof shows them, so you can check before I make it."],
      ],
      where: "Posts, gates, fences, brick and painted walls.",
    },
    choose: {
      title: "Aluminum, ACM, PVC or acrylic: which one fits",
      body: "Aluminum is the workhorse. It goes outside, takes rain and snow, and holds its shape where plastic can bend or curl. A 12 x 18 aluminum sign, 3mm and printed full color, starts at $35. That covers most parking, gate and entrance signs.\n\nACM is aluminum with a plastic core. It stays flat at bigger sizes, so it's the one for a sign on the side of a building or a large panel by the door.\n\nPVC and acrylic are mostly for inside. PVC is light and plain, fine for room signs and wall signs. Acrylic looks finished and a little upscale, which is why it shows up behind reception desks. Tell me where the sign goes and I'll point you to one.",
      rows: [
        ["Outside, 12 x 18 or so", "Aluminum"],
        ["Outside and large", "ACM"],
        ["Inside, plain", "PVC"],
        ["Inside, for show", "Acrylic"],
      ],
    },
    sections: [
      {
        heading: "Where an aluminum sign beats a yard sign",
        body: "Coroplast yard signs are great for a job that ends: a roof, a listing, an event. They're cheap and light, and nobody minds tossing one after a season.\n\nA sign that stays put is different. The reserved spot by your front door, the gate to the yard, the dumpster enclosure, the visitor lot. Those signs sit out in Central Ohio weather year round. Aluminum holds its shape and stays readable where plastic would sag or fade first.\n\nIf you're replacing a faded or bent sign, send me a photo and the size. I'll match it or clean up the layout so it reads better than the old one.",
      },
      {
        heading: "Get the size and the mounting right",
        body: "Measure the spot before you order. A sign for a post needs holes in the right place. A sign for a brick wall or a fence needs a different setup than one for a door. Tell me how it mounts and I'll set up the file to match.\n\nKeep the words short. A parking sign needs a few big words. Office and lobby signs can carry a logo and a little more, since people read them up close.\n\nSend your logo and what the sign needs to say. I'll lay it out, and you approve the proof before it prints.",
      },
    ],
    send: [
      "Size and a photo of the spot",
      "What it mounts to",
      "The words and your logo",
      "A photo of the old sign, if you're replacing one",
    ],
    faqs: [
      {
        q: "How much does an aluminum sign cost?",
        a: "A 12 x 18 aluminum sign, 3mm and printed full color, starts at $35. Bigger sizes, ACM and acrylic cost more. I'll quote your exact size within 24 hours.",
      },
      {
        q: "Should I get aluminum or a coroplast sign?",
        a: "Coroplast for a sign that comes down after a job, a listing or an event. Aluminum for a sign that stays up, like parking, gates and entrances.",
      },
      {
        q: "Can aluminum signs go outside?",
        a: "Yes. Aluminum is made for outdoor use and handles Ohio rain and snow. Full sun fades any printed sign over time.",
      },
      {
        q: "What is ACM?",
        a: "Aluminum composite material: two thin sheets of aluminum with a plastic core in between. It stays flatter than plain aluminum at bigger sizes, so it's common for building and wall signs.",
      },
      {
        q: "Can you make a lobby sign with our logo?",
        a: "Yes. Acrylic or PVC with your logo, sized for the wall behind the front desk. Send the logo file and a photo of the wall, and I'll mock it up.",
      },
    ],
    also: "Need it for a few weeks? [Yard signs](/yard-signs-and-signage) cost less. For the glass by the door, see [window lettering](/window-graphics).",
    related: ["safety-and-parking-signs", "a-frame-signs", "yard-signs-and-signage", "window-graphics"],
    industries: ["dental", "medical-specialty", "real-estate", "construction"],
  },
  {
    slug: "a-frame-signs",
    group: "signs",
    navLabel: "A-frame sidewalk signs",
    blurb: "Double-sided sidewalk signs for storefronts, open houses and events.",
    metaTitle: "A-Frame Sidewalk Signs for Shops in Columbus, Ohio",
    metaDescription: "Custom A-frame sidewalk signs for Columbus storefronts, salons, cafes and open houses. Metal, plastic and chalkboard frames with printed panels. Free quote.",
    h1: "A-frame sidewalk signs for Columbus storefronts",
    lede: "Out in the morning, in at night. Buy the frame once and swap the printed panels when the message changes.",
    layout: "sign",
    hero: {
      src: "/assets/a-frame-signs-sidewalk.jpg",
      alt: "Three black A-frame sidewalk signs with red, blue and green Open House, For Sale and Open Today panels",
    },
    optionsTitle: "Pick a frame",
    options: [
      {
        name: "Metal frames with printed panels",
        detail: "A metal frame that holds two printed panels. Slide in new panels when the sale or the season changes.",
      },
      {
        name: "Plastic sidewalk signs",
        detail: "Molded plastic frames, light enough to carry out every morning. Some take water or sand in the base for windy days.",
      },
      {
        name: "Chalkboard A-frames",
        detail: "Your logo printed across the top and a chalkboard below for specials that change every day.",
      },
      {
        name: "New panels for your frame",
        detail: "Already own a frame? Send me the panel size and I'll print new panels to fit it.",
      },
      {
        name: "Real estate A-frames",
        detail: "Open house and for sale signs that stand on a sidewalk or driveway where a stake won't go in.",
      },
      {
        name: "Event and wayfinding signs",
        detail: "Check-in, parking and this-way signs for weddings, church events, festivals and 5Ks.",
      },
    ],
    how: {
      title: "Every day, three moves",
      steps: [
        ["Set it by the door", "Where people are already looking, out of the walking path."],
        ["Weigh it down", "Some plastic frames take water or sand in the base."],
        ["Bring it in at closing", "And any time the wind picks up."],
      ],
      where: "Sidewalks, driveways and entries. Some cities want a permit for a public sidewalk, so call and ask.",
    },
    choose: {
      title: "Metal, plastic or chalkboard: picking a frame",
      body: "A metal frame with printed panels looks the sharpest and lasts the longest. When the message changes, you print new panels and keep the frame.\n\nPlastic frames are lighter and cheaper. They're easy to carry out every morning, and some fill with water or sand so they don't tip over in the wind.\n\nChalkboard A-frames suit cafes, bars and salons with specials that change daily. Your logo stays printed at the top, and you write the rest by hand. Tell me how often your message changes and I'll suggest one.",
      rows: [
        ["The message changes with the season", "Metal frame, new panels"],
        ["One person carries it out each day", "Plastic"],
        ["The special changes daily", "Chalkboard with your logo on top"],
        ["You already own a frame", "Panels only"],
      ],
    },
    sections: [
      {
        heading: "Why a sidewalk sign still pulls people in",
        body: "People walking past your door decide in a few steps whether to stop. A sign at their feet, set out where they're already looking, gives them a reason. Today's special, a sale or just \"we're open.\"\n\nIt works best where people walk: High Street, German Village, downtown Worthington, a strip center with a sidewalk out front. Put it out when you open and bring it in when you close.\n\nCheck with your city before you put one on a public sidewalk. Some cities and districts want a permit or set rules on where it can stand.",
      },
      {
        heading: "What to print on an A-frame",
        body: "Treat it like a yard sign for people on foot. A few big words, your logo and an arrow if the door is hard to find. Skip the long list of services.\n\nUse both sides. Each side can say something different, like the special on one side and \"open\" with an arrow on the other.\n\nSend me your logo and what you want it to say. I'll lay out the panels, and you approve the proof before anything prints.",
      },
    ],
    send: [
      "How often the message changes",
      "What it should say on each side",
      "Your logo",
      "The panel size, if you own a frame",
    ],
    faqs: [
      {
        q: "How much does an A-frame sign cost?",
        a: "It depends on the frame and the panels. Metal frames cost more than plastic, and you can reuse them. Tell me which style you want and I'll quote it within 24 hours.",
      },
      {
        q: "Can each side say something different?",
        a: "Yes. The two panels are printed separately, so each side can carry its own message.",
      },
      {
        q: "Will an A-frame blow over?",
        a: "A heavy frame or a plastic one with a weighted base holds up best. On a windy corner, bring it in when the weather turns.",
      },
      {
        q: "Can you print panels for a frame I already own?",
        a: "Yes. Measure the panel area and send me the size. I'll print panels to fit.",
      },
      {
        q: "Do I need a permit for a sidewalk sign?",
        a: "Some cities and business districts require one for a sign on a public sidewalk. Check with your city before you set it out.",
      },
    ],
    also: "Hours on the door do more work after closing. See [door and window lettering](/window-graphics). For the road, see [feather flags](/banners-and-flags).",
    related: ["yard-signs-and-signage", "aluminum-signs", "window-graphics", "banners-and-flags"],
    industries: ["food-and-beverage", "real-estate"],
  },
  {
    slug: "safety-and-parking-signs",
    group: "signs",
    navLabel: "Safety and parking signs",
    blurb: "Parking, no trespassing, job site and warehouse safety signs with your name on them.",
    metaTitle: "Parking Signs and Job Site Safety Signs, Columbus, Ohio",
    metaDescription: "Reserved parking, tow-away, no trespassing and job site safety signs for Columbus businesses. 12 x 18 aluminum sign from $35. Free quote within 24 hours.",
    h1: "Safety and parking signs for Columbus lots, docks and job sites",
    lede: "Stock wording people know, with your name on it. Send me the list and where each one goes.",
    layout: "sign",
    hero: {
      src: "/assets/yard-sign-event-directional-real.jpg",
      alt: "Printed parking, event parking, no parking and restroom signs mounted on a concrete wall, with a blue parking post on the pavement",
    },
    prices: ["aluminum-sign", "yard-signs"],
    optionsTitle: "Pick the spot",
    options: [
      {
        name: "Reserved and visitor parking",
        detail: "Customer parking, visitor, employee and numbered spaces. Most go on 12 x 18 aluminum, on a post or a wall.",
      },
      {
        name: "Job site safety signs",
        detail: "Hard hat area, authorized personnel only and site rules for the fence or the trailer.",
        image: {
          src: "/assets/construction-hero.jpg",
          alt: "Orange Road Work Ahead sign with workers in safety vests and a dump truck on a dirt road behind it",
        },
      },
      {
        name: "Shop and warehouse signs",
        detail: "Forklift traffic, eye protection, fire extinguisher and exit signs.",
        image: {
          src: "/assets/decal-opt-safety.jpg",
          alt: "Yellow and white caution label reading Wear eye protection on a gray machine panel",
        },
      },
      {
        name: "Tow-away and private property",
        detail: "Tow-away zone, no trespassing and private property signs for lots, yards and buildings.",
      },
      {
        name: "Lot and traffic direction",
        detail: "Entrance, exit, deliveries and drop-off signs that move cars through your lot.",
      },
      {
        name: "Your logo on stock wording",
        detail: "Familiar safety wording with your company name and colors added, so the sign looks like yours.",
      },
    ],
    how: {
      title: "Make the list once",
      steps: [
        ["Walk the lot", "Write down every spot that needs a sign, and take a photo of each."],
        ["Send it over", "Wording, size and how many. If you're not sure, send photos and we'll make the list together."],
        ["Approve the set", "You see all of them side by side before I make any."],
      ],
      where: "Posts, walls, fences and dock doors.",
    },
    choose: {
      title: "What holds up where you put it?",
      rows: [
        ["A parking lot or a gate", "12 x 18 aluminum"],
        ["A job that ends in a few weeks", "Plastic signs with stakes"],
        ["A dark dock or a lot entrance", "Ask for reflective"],
        ["On a machine", "[A safety decal](/decals-and-stickers)"],
      ],
    },
    sections: [
      {
        heading: "Parking signs that keep your spaces open",
        body: "The spots closest to your door should go to your customers. A clear \"Reserved for customers\" sign with your logo keeps them open. Add visitor, employee and numbered spaces as your lot needs them.\n\nMost parking signs are 12 x 18 aluminum, mounted on a post or a wall. A 12 x 18 aluminum sign starts at $35.\n\nPlanning to tow? Ohio law sets out what a private tow-away sign has to show. Get the wording from your towing company before you order, and I'll print exactly what they give you.",
      },
      {
        heading: "Job site safety signs for contractors",
        body: "A job site sign tells the neighbors who's working and tells visitors where they can't go. Hard hat area, authorized personnel only and the site rules belong on the fence or the trailer door.\n\nFor a job that lasts a few weeks, coroplast is fine and costs less. Ten 18 x 24 coroplast signs with H-stakes start at $95. For a yard or a shop you use every year, go aluminum.\n\nPair them with a mesh banner on the fence and your name is on the whole project.",
      },
      {
        heading: "Colors people read before the words",
        body: "Safety signs use colors people already know. Danger is red, warning is orange and caution is yellow. People read the color first, so I keep stock safety signs in those colors and add your logo where it fits.\n\nIf a sign needs to show up in headlights, like a lot entrance or a dark loading dock, ask about reflective material when you request the quote.\n\nSend me the list of signs you need and where each one goes. I'll lay them out as a set, and you approve the proofs before anything prints.",
      },
    ],
    send: [
      "The wording for each sign",
      "Size and how many",
      "Where each one goes",
      "Your logo, if you want it on them",
    ],
    faqs: [
      {
        q: "Can a parking sign have my logo on it?",
        a: "Yes. Reserved for customers, visitor parking or any wording you need, with your logo and colors.",
      },
      {
        q: "What does a tow-away sign need to say?",
        a: "Ohio law sets out what a private tow-away sign has to show. Get the wording from your towing company, and I'll print it to match.",
      },
      {
        q: "Aluminum or plastic for a safety sign?",
        a: "Aluminum for a sign that stays up for good, like a shop, a dock or a parking lot. Coroplast for a job site that's done in a few weeks.",
      },
      {
        q: "How much does a parking sign cost?",
        a: "A 12 x 18 aluminum sign, 3mm and printed full color, starts at $35. That's the common size for a reserved parking sign. Bigger sizes cost more.",
      },
      {
        q: "Can I order just one sign?",
        a: "Yes. One sign is fine.",
      },
    ],
    also: "For plain property signs, see [aluminum signs](/aluminum-signs). For arrows and lines on a floor, see [floor graphics](/wall-and-floor-graphics).",
    related: ["aluminum-signs", "yard-signs-and-signage", "decals-and-stickers", "wall-and-floor-graphics"],
    industries: ["construction", "roofing", "fleet-and-logistics"],
  },
  {
    slug: "banners-and-flags",
    group: "signs",
    navLabel: "Banners and flags",
    blurb: "Vinyl and mesh banners, feather flags and stand-up banners in any size.",
    metaTitle: "Custom Banners, Mesh and Feather Flags in Columbus, Ohio",
    metaDescription: "Vinyl banners, mesh fence banners, feather flags and stand-up banners for Columbus businesses. 3 x 6 ft vinyl banner from $39. Free quote in 24 hours.",
    h1: "Banners and flags in Columbus, from the fence to the curb",
    lede: "Tell me where it hangs. That decides the material. A 3 x 6 ft banner starts at $39, hemmed with grommets.",
    layout: "hub",
    art: "banner",
    hero: {
      src: "/assets/yard-sign-installation.jpg",
      alt: "Person hanging a large white vinyl banner with the Buckeye Biz Hub logo outdoors",
    },
    prices: ["vinyl-banner", "retractable-banner"],
    children: [
      {
        heading: "More signs and event gear",
        slugs: [
          "event-tents",
          "trade-show-displays",
          "yard-signs-and-signage",
          "aluminum-signs",
          "a-frame-signs",
          "safety-and-parking-signs",
          "canvas-and-wall-art",
          "window-graphics",
          "poster-printing",
        ],
      },
    ],
    optionsTitle: "Pick where it hangs",
    options: [
      {
        name: "On a building or a stage: vinyl",
        detail: "13oz vinyl, full color, hemmed with grommets. The one most people need.",
      },
      {
        name: "On a windy fence: mesh",
        detail: "Tiny holes let the wind through, so it doesn't pull on the grommets.",
        image: {
          src: "/assets/banner-mesh-product.jpg",
          alt: "A blank gray mesh banner tied to a chain-link fence beside a ball field",
        },
      },
      {
        name: "At the curb: feather flags",
        detail: "Tall flags on a pole. They move, so drivers look. In the ground on a stake, or on a base on pavement.",
        image: {
          src: "/assets/banner-feather-flags.jpg",
          alt: "Bright solid-color flags on tall poles along a building",
        },
      },
      {
        name: "Inside on the floor: retractable",
        detail: "33 x 81 with the stand. It rolls into its own base.",
        image: {
          src: "/assets/banner-retractable.jpg",
          alt: "A blank white retractable banner standing in a dim exhibit hall",
        },
        href: "/trade-show-displays",
      },
      {
        name: "Over a walkway: double-sided",
        detail: "Printed on both sides with a layer between, so nothing shows through.",
      },
    ],
    how: {
      title: "How to hang a banner so it stays up",
      steps: [
        ["Unroll it in place", "Check the size and the height before you tie anything."],
        ["Corners first", "Zip-tie the four corners, then the middle, then the rest."],
        ["Pull it tight", "A loose banner catches wind and tears at the grommets."],
      ],
      where: "Fences, railings, walls with hooks and stage fronts. For a high wall on a building, send me a photo.",
    },
    choose: {
      title: "Vinyl or mesh: which banner do you need?",
      body: "Vinyl is the default. 13oz vinyl is waterproof, prints sharp and holds grommets well. It's right for most banners on a building, a stage, a table or a fence that's out of the wind. A 3 x 6 ft vinyl banner, hemmed with grommets, starts at $39.\n\nMesh is vinyl full of tiny holes. Wind passes through instead of pulling on the grommets, so it's the right call on chain-link fences, scaffolding and anything hung up high. Contractors run it along a job site fence. The print looks a little lighter up close, but from the street it reads the same.\n\nTell me where the banner hangs and how long it stays up. I'll match the material, the hems and the grommets to the spot.",
      rows: [
        ["On a wall, a stage or a table", "Vinyl"],
        ["Chain-link, scaffolding or up high", "Mesh"],
        ["Beside a road", "Feather flags"],
        ["In a lobby or a booth", "A retractable banner"],
      ],
    },
    sections: [
      {
        heading: "Feather flags and grand opening banners that pull people in",
        body: "Feather flags work because they move. A banner on the wall blends in after a few days. A flag waving by the road keeps catching eyes. Car lots, tire shops, cafes and new stores use them for exactly that reason.\n\nFor a grand opening, I'd pair one big vinyl banner on the building with two or three feather flags at the curb. The banner says who you are. The flags get drivers to look.\n\nFlags go in the ground on a stake or sit on a base on pavement. Tell me which one your spot needs. And pull them inside when a storm rolls through. A hard Central Ohio wind can bend a pole.",
      },
    ],
    send: ["The size, or a photo of the spot", "What it's hanging on", "What it has to say", "The date you need it up"],
    faqs: [
      {
        q: "How much does a custom vinyl banner cost?",
        a: "A 3 x 6 ft vinyl banner on 13oz material, hemmed with grommets, starts at $39. Bigger sizes, double-sided printing and pole pockets add to the price. I'll quote your exact size within 24 hours.",
      },
      {
        q: "What size banner should I get?",
        a: "Measure the spot where it hangs, then go as big as it fits. 3 x 6 ft is a common size for storefronts and events. On a fence or the side of a building, bigger reads better from the road.",
      },
      {
        q: "How long do outdoor vinyl banners last?",
        a: "Outdoor vinyl handles rain, snow and sun. How long it lasts depends on wind, sun and how it's hung. Tight, even tension and enough grommets make the biggest difference.",
      },
      {
        q: "Do feather flags come with a pole and base?",
        a: "I quote feather flags with the pole and the right base for your spot. Tell me if the flag goes in grass or on pavement.",
      },
      {
        q: "Can you design my banner?",
        a: "Yes. Send your logo and what it needs to say. I'll lay it out, and you approve a proof before it prints.",
      },
    ],
    also: "Going to a show? I can match [a tent](/event-tents), [a booth](/trade-show-displays) and a banner in one order. For the lawn out front, see [yard signs](/yard-signs-and-signage).",
    related: ["yard-signs-and-signage", "trade-show-displays", "window-graphics", "wall-and-floor-graphics"],
    industries: ["construction", "auto-dealers", "food-and-beverage", "real-estate"],
  },
  {
    slug: "trade-show-displays",
    group: "signs",
    navLabel: "Trade show displays",
    blurb: "Retractable banners, table throws, tents and backdrops for Ohio trade shows.",
    metaTitle: "Trade Show Displays and Booth Graphics, Columbus, Ohio",
    metaDescription: "Retractable banners, table throws, tents and booth graphics for Ohio trade shows. Retractable banner with stand from $129. Buy it once, use it at every show.",
    h1: "Trade show displays in Columbus, ready before the doors open",
    lede: "Tell me the show date and I'll work back from it. A retractable banner with the stand starts at $129, and you keep it for the next show.",
    layout: "event",
    hero: {
      src: "/assets/tents-table-throws-bar-rails.jpg",
      alt: "Outdoor event booth with black and red Buckeye Biz Hub tents, a printed table throw, a high-top table cover and retractable banners",
    },
    wide: true,
    prices: ["retractable-banner", "vinyl-banner"],
    optionsTitle: "What fills a 10 x 10 booth",
    options: [
      {
        name: "Retractable banner stands",
        detail: "33 x 81 roll-up banners one person can set up. The print rolls back into the base for the trip home.",
        image: {
          src: "/photos/1774656440646-dk0ofu2vvh.jpeg",
          alt: "Two blank white retractable banner stands in a glass lobby",
        },
      },
      {
        name: "Table throws and runners",
        detail: "Printed covers for 6 ft and 8 ft tables. Your name on the front, and the boxes underneath stay out of sight.",
        image: {
          src: "/photos/diy/cover.webp",
          alt: "Two hands pulling a blank white table cover square over a folding table",
        },
      },
      {
        name: "Backdrops and fabric walls",
        detail: "A big printed wall behind your booth so people can read your name from down the aisle.",
      },
      {
        name: "Step-and-repeat banners",
        detail: "Logo-pattern backdrops for photo spots, sponsor walls and event check-ins.",
      },
      {
        name: "High-top table covers",
        detail: "Stretch covers for cocktail tables that match the rest of the booth.",
      },
      {
        name: "Booth banners and signs",
        detail: "Vinyl banners, hanging signs and foam board signs to finish the space.",
      },
      {
        name: "Pop-up tents",
        detail: "For outdoor shows, fairs and festivals.",
        href: "/event-tents",
      },
    ],
    how: {
      title: "Work back from the show date",
      steps: [
        ["Send me the date", "I need the day you leave, not just the day it opens. The quote comes with a production date."],
        ["Approve the proof", "I match the colors across every piece, and you check the whole set."],
        ["Set it up once at home", "Open the stand and drape the table before you load the truck."],
      ],
      where: "Check your exhibitor kit for the booth size and any height limits.",
    },
    choose: {
      title: "Trade show display rental or buy: which costs less?",
      body: "I don't rent displays. I sell them, because for most small businesses owning one makes more sense. If you need a display for one event, buying a retractable often costs less than people expect. A 33 x 81 retractable banner, stand and print included, starts at $129.\n\nA rental still needs your graphic printed, and the hardware goes back after the show. When you buy, the stand is yours. It goes to the next show, then stands in your lobby, then shows up at the open house.\n\nRenting can make sense for a big custom booth you'll use once, like a 20-foot island exhibit. For a 10 x 10 booth at an Ohio show, I'd buy.",
      rows: [
        ["One table at a job fair", "A table throw and one retractable banner"],
        ["A 10 x 10 booth", "Add a second banner or a backdrop"],
        ["Outdoors", "[A printed tent](/event-tents)"],
        ["A big island booth, once", "Rent it. I sell displays, I don't rent them"],
      ],
    },
    sections: [
      {
        heading: "What goes in a 10 x 10 trade show booth",
        body: "Most booths at Columbus and Ohio shows are 10 x 10. You get a table, a back wall or pipe and drape, and an aisle full of people walking past. Here's what fills it well.\n\nStart with one or two retractable banners at the back corners. Add a printed table throw so the front of the table carries your name and hides the boxes underneath. If the show allows it, a backdrop across the back wall makes the booth readable from down the aisle.\n\nOutdoor show or festival? Swap the backdrop for a branded 10 x 10 pop-up tent and add a feather flag out front. Keep the colors and logo the same on every piece. A booth that matches looks bigger and more put together than one built from leftovers.",
      },
      {
        heading: "Ohio trade show graphics that read from the aisle",
        body: "People walk past your booth at a steady clip, and they read it from 10 feet away or more. Small text and long lists get skipped. Your name, what you do and one reason to stop should all read from the aisle.\n\nPut the important words high on a retractable banner. The bottom third gets blocked by your table, your chair and the people standing in front of it. Save the details for handouts.\n\nOrder the pieces together and I'll match the colors across the banner, the table throw and the tent. Send me the show date when you ask for a quote. I'll give you a production date with the quote, so you know the graphics will be in hand before you load the truck.",
      },
    ],
    send: [
      "The show name and the day you leave",
      "Booth size",
      "6 ft or 8 ft table",
      "Your logo and one line on what you do",
    ],
    faqs: [
      {
        q: "How much does a retractable banner stand cost?",
        a: "A 33 x 81 retractable banner, stand and print included, starts at $129. Wider stands and heavier bases cost more. Already own a stand? Ask about a new print for it.",
      },
      {
        q: "What size is a standard trade show booth?",
        a: "10 x 10 feet is the most common booth size, with 10 x 20 next. Check your exhibitor kit for your exact space and any height limits before you order.",
      },
      {
        q: "What should I put on a trade show banner?",
        a: "Your logo, what you do in a few words and one reason to stop. Keep the key words in the top half so they show above the table. Leave the details for handouts and conversation.",
      },
      {
        q: "Do you sell table throws for trade shows?",
        a: "Yes. Printed table throws and runners for 6 ft and 8 ft tables, fitted or draped. Tell me your table size and I'll match it.",
      },
      {
        q: "How far ahead should I order trade show displays?",
        a: "Order as soon as you have the show date. Your quote comes back within 24 hours with a production date, so you'll know right away if the timing works.",
      },
    ],
    also: "Handouts for the table are on [flyers and brochures](/flyers-and-brochures) and [business cards](/business-cards-printing). Giveaways are on [promotional products](/promotional-products).",
    related: ["banners-and-flags", "promotional-products", "flyers-and-brochures", "custom-apparel"],
  },
  {
    slug: "canvas-and-wall-art",
    group: "signs",
    navLabel: "Canvas prints and wall art",
    blurb: "Canvas, acrylic, metal and framed prints for lobbies, offices and dining rooms.",
    metaTitle: "Canvas Prints and Office Wall Art in Columbus, Ohio",
    metaDescription: "Custom canvas prints, acrylic, metal and framed wall art for Columbus offices, lobbies, waiting rooms and restaurants. Your photos or your brand. Free quote.",
    h1: "Canvas prints and wall art for Columbus offices",
    lede: "Send me the photo and the width of the wall. I'll tell you how big it can go before it looks soft.",
    layout: "sign",
    hero: {
      src: "/assets/poster-opt-lobby.jpg",
      alt: "Large framed city skyline print above an office reception desk",
    },
    optionsTitle: "Pick a finish",
    options: [
      {
        name: "Stretched canvas",
        detail: "Artist canvas on a 1.5 inch wood frame, ready to hang. The classic choice for a lobby or a hallway.",
      },
      {
        name: "Framed prints",
        detail: "A print in a finished frame for conference rooms, offices and hallways.",
      },
      {
        name: "Acrylic prints",
        detail: "Printed behind clear acrylic for a glossy, modern look with deep color.",
      },
      {
        name: "Metal prints",
        detail: "Printed on metal for bright color and a clean edge. Good in a modern office or a garage-style shop.",
      },
      {
        name: "Rolled canvas",
        detail: "Canvas without the frame, shipped in a tube, for your own frame or a framer you already use.",
      },
      {
        name: "Wall murals",
        detail: "When one print isn't enough, cover the whole wall.",
        image: {
          src: "/assets/printing-murals.jpg",
          alt: "Full-wall printed mural of orange canyons and a passenger jet in an office with desks and chairs",
        },
        href: "/wall-and-floor-graphics",
      },
    ],
    how: {
      title: "From your phone to the wall",
      steps: [
        ["Send the biggest file you have", "The original, not a screenshot."],
        ["Measure the wall", "And whatever sits under it, like a couch or a counter."],
        ["Check the mockup", "I show it on a photo of your wall before I print it."],
      ],
      where: "Lobbies, waiting rooms, offices and dining rooms.",
    },
    choose: {
      title: "Canvas, acrylic or metal?",
      body: "Canvas has a soft, matte look with no glare, so it reads well under office lights. It's the easiest to hang.\n\nAcrylic and metal are glossy and sharp. Colors pop, and they look modern. They're a good fit for newer spaces and photos with a lot of color.\n\nFramed prints look finished and formal. They fit conference rooms, law and finance offices, and hallways with a row of pictures.",
      rows: [
        ["Bright office lights", "Canvas. No glare"],
        ["A new, modern space", "Acrylic or metal"],
        ["A conference room or hallway", "Framed"],
        ["You have your own framer", "Rolled canvas"],
      ],
    },
    sections: [
      {
        heading: "Sizing for the wall",
        body: "A common mistake is art that's too small for the wall. A piece over a couch, a desk or a reception counter should be about two thirds as wide as the furniture under it.\n\nSend me a photo of the wall and the width. I'll suggest a size or a set of pieces and show you a mockup before anything prints.\n\nOn canvas, gallery wrap carries the picture around the sides of the frame. Museum wrap uses a solid white or black edge instead.",
      },
      {
        heading: "What to hang in a business",
        body: "Local scenes work almost anywhere. A Columbus skyline, an Ohio farm or the street your shop sits on tells people you're from here.\n\nYour own story works too. The first truck, the founder, the team at a job site or the building before you fixed it up. People ask about those, and that's a conversation you want.\n\nIn a waiting room, pick something calm. In a restaurant or a gym, go bigger and bolder.",
      },
    ],
    send: ["The photo file", "The width of the wall", "A photo of the room", "How many pieces you're thinking"],
    faqs: [
      {
        q: "What sizes do canvas prints come in?",
        a: "Rolled canvas runs from 8 x 10 up to 40 x 60, and custom sizes are available. Tell me the wall and I'll suggest a size.",
      },
      {
        q: "Can you print my own photos?",
        a: "Yes. Send the largest file you have. I'll check that it's sharp enough for the size you want before we print.",
      },
      {
        q: "What's the difference between gallery wrap and museum wrap?",
        a: "Gallery wrap carries the picture around the sides of the frame. Museum wrap uses a solid white or black edge.",
      },
      {
        q: "Do canvas prints come ready to hang?",
        a: "Stretched canvas comes on a wood frame, ready for the wall. Rolled canvas ships in a tube for framing.",
      },
      {
        q: "How much do canvas prints cost?",
        a: "It depends on the size, the material and how many pieces. Tell me the wall and I'll send a quote.",
      },
      {
        q: "Can you help pick the art?",
        a: "Yes. Tell me the room and the feel you want, and I'll put together options to choose from. First order? Design and setup are free.",
      },
    ],
    also: "For sale posters and event signs, see [posters](/poster-printing). For your logo on the wall itself, see [wall graphics](/wall-and-floor-graphics).",
    related: ["wall-and-floor-graphics", "poster-printing", "window-graphics", "aluminum-signs"],
    industries: ["dental", "medical-specialty", "food-and-beverage", "real-estate"],
  },
  {
    slug: "event-tents",
    group: "signs",
    navLabel: "Custom event tents",
    blurb: "10 x 10 pop-up canopy tents printed with your logo for festivals, games and shows.",
    metaTitle: "Custom Event Tents and Table Covers in Columbus, Ohio",
    metaDescription: "Custom 10 x 10 pop-up tents printed with your logo for Columbus festivals, markets, games and outdoor shows. Frame, canopy, carry bag and table covers.",
    h1: "Event tents for Columbus festivals, games and shows",
    lede: "One order for the whole booth: the tent, the table cover, the flag and the banner, all in your colors.",
    layout: "event",
    art: "tent",
    hero: {
      src: "/assets/tents-table-throws-bar-rails.jpg",
      alt: "Outdoor event booth with black and red Buckeye Biz Hub pop-up tents, a printed table throw, a high-top table cover and retractable banners",
    },
    optionsTitle: "The whole booth",
    options: [
      {
        name: "Tent with frame",
        detail: "A 10 x 10 pop-up frame and a printed canopy, with a carry bag. Everything you need for the first event.",
      },
      {
        name: "Table covers",
        detail: "A printed cover for the front of the booth, so your name shows at eye level too.",
        image: {
          src: "/photos/diy/cover.webp",
          alt: "Two hands pulling a blank white table cover square over a folding table",
        },
      },
      {
        name: "Replacement canopy",
        detail: "Just the printed canopy for a frame you already own, or a new design after a rebrand.",
      },
      {
        name: "Feather flags",
        detail: "A tall flag beside the tent that people see from the road or the far end of the market.",
      },
      {
        name: "Sandbags and carry bags",
        detail: "Sandbags hold the tent down in wind. A wheeled bag makes the walk from the truck easier.",
      },
      {
        name: "Retractable banner",
        detail: "A 33 x 81 banner inside the tent with your offer on it.",
        href: "/trade-show-displays",
      },
    ],
    how: {
      title: "Up in three moves",
      steps: [
        ["Pop the frame open", "Two people, one on each side."],
        ["Raise the legs", "There are four height settings."],
        ["Weigh it down", "A stake or a sandbag on every leg, every time. Then pull the table cover on."],
      ],
      where: "Grass, gravel or pavement. On pavement you need sandbags.",
    },
    choose: {
      title: "What do you need for the first event?",
      rows: [
        ["You have nothing yet", "Tent with the frame, plus a table cover"],
        ["You own a 10 x 10 frame", "Just the printed canopy"],
        ["People can't find you", "Add a feather flag"],
        ["You're indoors", "[A backdrop and a retractable banner](/trade-show-displays)"],
      ],
    },
    sections: [
      {
        heading: "Why a branded tent beats a plain one",
        body: "At a festival or a market, every booth has a tent. Most are plain white. A tent printed with your name and colors is the one people find again, and the one in the background of everybody's photos.\n\nPut your name on the valance, the strip that hangs down on each side. That's what people read as they walk up the row. Keep it big and short.",
      },
      {
        heading: "What you get",
        body: "The canopy is printed on 6 oz tent fabric with a water resistant coating. The frame is a 10 x 10 pop-up with four height settings.\n\nThe full tent weighs about 51 pounds and goes up with two people. A carry bag comes with it, and a wheeled bag is an option.\n\nAlways stake or weigh down a tent. Sandbags on each leg keep it from catching wind.",
      },
      {
        heading: "Build the whole booth",
        body: "A tent gets people to your booth. A table throw, a feather flag and a retractable banner tell them what you do once they're there.\n\nBuy the set once and use it at every festival, market and show for years. My trade show displays page covers the rest of the booth.\n\nSend me your logo and the events you're planning. I'll put together the tent and the pieces around it, and you approve a proof before anything prints.",
      },
    ],
    send: [
      "The date of the first event",
      "Your logo and colors",
      "6 ft or 8 ft table",
      "Whether you own a frame already",
    ],
    faqs: [
      {
        q: "What size are custom event tents?",
        a: "10 x 10, the standard size for most festival and market booths.",
      },
      {
        q: "Does the tent come with a frame?",
        a: "You can order the frame and canopy together, or just a printed canopy for a frame you already own.",
      },
      {
        q: "Is the canopy waterproof?",
        a: "The tent fabric has a water resistant coating. It handles rain at an outdoor event.",
      },
      {
        q: "How heavy is it?",
        a: "About 51 pounds for the frame and canopy together. Two people can set it up.",
      },
      {
        q: "How much does a custom canopy tent cost?",
        a: "It depends on the frame, the print and the extras. Tell me what you need and I'll send a quote.",
      },
      {
        q: "Can you design the tent?",
        a: "Yes. Send your logo and I'll lay out the canopy and valances. First order? Design and setup are free.",
      },
    ],
    also: "Selling shirts at the booth? See [custom T-shirts](/custom-t-shirts). For the road in, see [yard signs](/yard-signs-and-signage) with arrows.",
    related: ["trade-show-displays", "banners-and-flags", "a-frame-signs", "custom-apparel"],
    industries: ["food-and-beverage", "lawn-care-landscaping", "construction", "roofing"],
  },
];
