import type { ProductPage } from "../types";

// Decals, lettering and labels.
export const LABEL_PAGES: ProductPage[] = [
  {
    slug: "custom-labels",
    group: "labels",
    navLabel: "Custom labels",
    blurb: "Service stickers for equipment, plus labels for boxes and products.",
    metaTitle: "Service Stickers and Custom Roll Labels in Columbus, Ohio",
    metaDescription: "Service stickers for equipment you install and fix, plus roll labels for boxes and products. 1,000 roll labels from $179 in Columbus. Quote in 24 hours.",
    h1: "Service stickers and roll labels in Columbus",
    lede: "Put your number on every water heater, furnace and panel you work on. When it breaks, they call you.",
    layout: "label",
    art: "label",
    hero: {
      src: "/assets/banner-decals-stickers.jpg",
      alt: "Sheet of bakery logo labels in ovals and rectangles on a cutting mat, one being peeled off",
    },
    prices: ["roll-labels", "vinyl-decals"],
    optionsTitle: "Pick what it goes on",
    options: [
      {
        name: "Equipment and appliances",
        detail: "Your name, your number, and lines for the date and the tech. White plastic film with a clear coat.",
        image: {
          src: "/photos/diy/press.webp",
          alt: "A hand pressing a blank service label onto a water heater, with the roll in the other hand",
        },
      },
      {
        name: "Boxes and shipping",
        detail: "Paper labels cost the least and work on cartons, mailers and anything that stays dry.",
        image: {
          src: "/assets/label-opt-paper.jpg",
          alt: "Brown shipping box with a white paper label that reads Handle With Care, on top of a stack of boxes",
        },
      },
      {
        name: "Products on a shelf",
        detail: "Front and back labels for candles, soap, cleaners and packaged goods.",
        image: {
          src: "/assets/label-opt-clear-metallic.jpg",
          alt: "Clear glass bottle with a clear label next to a small jar with a silver metallic label",
        },
      },
      {
        name: "Bags and thank-you notes",
        detail: "Sheets of small stickers, peeled one at a time.",
        image: {
          src: "/assets/label-opt-sheet.jpg",
          alt: "Sheet of round logo and thank-you stickers beside a kraft bag sealed with a sticker and a thank-you card",
        },
      },
      {
        name: "Food and drinks",
        detail: "Yes, I print those too. Send your ingredient list and I lay it out.",
      },
    ],
    how: {
      title: "How to put one on",
      steps: [
        ["Wipe the spot clean", "Dust and oil are why labels fall off."],
        ["Peel one off the roll", "I set the roll up so they come off easy by hand."],
        ["Press it down", "Rub from the middle to the edges."],
      ],
      where: "Smooth metal, plastic, glass and cardboard. Tell me if it's hot, wet or rough and I'll pick the film.",
    },
    choose: {
      title: "Paper or film?",
      body: "The wrong label material is the most common mistake I see.\n\nPaper labels cost the least and work for dry goods and shipping boxes. They smear when they get wet. White film, called BOPP, costs a little more and survives the fridge, the cooler and wet hands. Clear film disappears on glass, so the design looks printed right on the bottle. Silver metallic film gives a jar a premium shelf look. Kraft paper looks natural and handmade, which suits coffee, soap and baked goods.\n\nTell me what the label goes on and where it lives: shelf, fridge, freezer or outdoors. I'll match the material before anything prints.",
      rows: [
        ["It could get wet or dirty", "White film with a clear coat"],
        ["It stays dry and gets thrown out", "Paper"],
        ["You want the surface to show", "Clear film"],
        ["You want it to stand out", "Silver film"],
      ],
    },
    sections: [
      {
        heading: "Label materials, in plain words",
        body: "The wrong material is the most common label mistake I see.\n\nPaper costs the least and works for dry goods and shipping boxes. It smears when it gets wet. White film, called BOPP, costs a little more and survives water and wet hands. Clear film disappears on glass. Silver film looks like metal.",
      },
      {
        heading: "What to put on a service sticker",
        body: "Put your phone number on it, big. Then your name, a line for the date and a line for the tech's initials. That's enough.\n\nStick it where the next person will look: the front of the water heater, the inside of the panel door, the side of the furnace. Whoever opens it next sees who worked on it last.",
      },
      {
        heading: "Finishes: gloss, matte and laminate",
        body: "The finish is the top layer of the label. Gloss makes colors bright and looks clean on a jar. Matte cuts the glare under store lights and feels more natural in the hand.\n\nA laminate adds a clear protective layer on top of the print. It's worth it for labels that get handled a lot, rub against each other in a box, or live in the cold.\n\nNot sure which look fits? Tell me how the product is sold and I'll suggest one. You see a proof before anything prints.",
      },
    ],
    send: [
      "A photo of what it sticks to",
      "The size of the flat spot",
      "About how many",
      "What it should say, and what you want to write in by hand",
    ],
    faqs: [
      {
        q: "How much do custom labels cost?",
        a: "1,000 roll labels at 2 x 2 start at $179. Price depends on size, quantity, material and finish. The price per label drops a lot as quantity goes up.",
      },
      {
        q: "What's the smallest label order you'll do?",
        a: "Tell me the quantity you need and I'll price it. A short first run is a smart way to test a new label before you buy thousands.",
      },
      {
        q: "Can I write on the sticker?",
        a: "Yes. Tell me which lines you want to write on, like the date and the tech, and I'll use a finish that takes a pen.",
      },
      {
        q: "Will it hold up on a water heater?",
        a: "White film with a clear coat can get wet. If the spot runs hot, tell me and I'll pick the film for it.",
      },
      {
        q: "Can you design the label?",
        a: "Yes. Send your logo and what needs to be on it. If you already have a print-ready file, even better.",
      },
      {
        q: "How long do labels take?",
        a: "Your quote comes back within 24 hours. Production time depends on the material and quantity, and I'll give you a date with the quote.",
      },
    ],
    also: "Need them cut to shape for hard hats or trucks? See [decals and stickers](/decals-and-stickers). For boxes and mailers, see [packaging](/packaging).",
    related: ["decals-and-stickers", "packaging", "hang-tags", "magnets-and-calendars"],
    industries: ["food-and-beverage"],
  },
  {
    slug: "decals-and-stickers",
    group: "labels",
    navLabel: "Decals and stickers",
    blurb: "Die-cut stickers, vinyl decals, hard hat stickers and safety labels.",
    metaTitle: "Custom Decals and Vinyl Stickers in Columbus, Ohio",
    metaDescription: "Custom vinyl decals, die-cut stickers, hard hat stickers and safety labels for Columbus businesses. 100 vinyl decals from $85. Free quote in 24 hours.",
    h1: "Decals and stickers in Columbus for gear, glass and giveaways",
    lede: "Tell me where it's going to live. I match the vinyl to the spot, cut it to shape and send you a proof.",
    layout: "label",
    hero: {
      src: "/assets/decal-opt-equipment.jpg",
      alt: "Red riding mower on a trailer ramp with a white Unit 12 and phone number decal",
    },
    prices: ["vinyl-decals", "roll-labels"],
    optionsTitle: "Where is it going?",
    options: [
      {
        name: "Equipment decals",
        detail: "Company name, asset numbers and warning decals for machines, trailers, mowers and tools.",
        image: {
          src: "/assets/decal-opt-equipment.jpg",
          alt: "Red riding mower on a trailer ramp with a white Unit 12 and phone number decal",
        },
      },
      {
        name: "Hard hat stickers",
        detail: "Company logo, crew name or role stickers like First Aid or Safety Officer. Reflective vinyl is available.",
        image: {
          src: "/assets/decal-opt-hardhat.jpg",
          alt: "White hard hat with a round red logo sticker and a reflective stripe, next to safety glasses and a tape measure",
        },
      },
      {
        name: "Safety and warning labels",
        detail: "Caution, warning and PPE labels in the familiar OSHA-style layout for shop walls, machines and doors.",
        image: {
          src: "/assets/decal-opt-safety.jpg",
          alt: "Yellow and white caution label reading Wear eye protection on a gray machine panel",
        },
      },
      {
        name: "Custom vinyl decals",
        detail: "Outdoor vinyl for trucks, trailers, equipment and signs. Add a laminate for sun, scratches and washing.",
        image: {
          src: "/assets/decal-opt-vinyl.jpg",
          alt: "Large red and charcoal vinyl logo decal with a phone number on the side of a white trailer",
        },
      },
      {
        name: "QR code stickers",
        detail: "Scan-to-review, scan-to-pay or scan-to-book codes for doors, invoices, job signs and packaging.",
        image: {
          src: "/assets/decal-opt-qr.jpg",
          alt: "QR code sticker reading Scan for a free estimate on a glass shop door beside store hours lettering",
        },
      },
      {
        name: "Die-cut stickers",
        detail: "Cut right to the outline of your logo. Good for handouts, laptops, toolboxes and water bottles.",
        image: {
          src: "/assets/decal-opt-diecut.jpg",
          alt: "Die-cut logo stickers on a gray laptop lid and a cream water bottle, with loose stickers on the desk",
        },
      },
      {
        name: "Bumper stickers",
        detail: "The classic rectangle for cars, schools, teams, campaigns and events.",
        image: {
          src: "/assets/decal-opt-bumper.jpg",
          alt: "Stack of printed bumper stickers in red, cream and charcoal on a wood table",
        },
      },
      {
        name: "Stickers on a roll",
        detail: "For packaging or handing out in volume. Roll format peels fast, and the price per sticker drops with quantity.",
        image: {
          src: "/assets/decal-opt-roll.jpg",
          alt: "Roll of round brown coffee stickers next to white paper takeout bags, one sealed with a sticker",
        },
      },
    ],
    how: {
      title: "How to put one on",
      steps: [
        ["Clean the spot", "Soap and water, then rubbing alcohol. Let it dry."],
        ["Start at one edge", "Peel back a little of the paper, stick that edge down and work across."],
        ["Press it out", "Push from the middle to the sides, then rub the edges down."],
      ],
      where: "Painted metal, glass, hard plastic and hard hats. Rough, dusty or greasy surfaces need a different vinyl, so tell me.",
    },
    choose: {
      title: "Vinyl and laminate: picking the right material",
      body: "Most decals print on white vinyl. Clear vinyl lets the window or the painted surface show through around the design. Reflective vinyl lights up when headlights or a flashlight hit it, so it's the pick for hard hats, trailers and safety labels.\n\nA laminate goes over the print. Gloss looks bright. Matte cuts the glare and hides fingerprints. Either one protects the print from sun, scratches and the pressure washer, so ask for it on anything that lives outside.\n\nStickers that stay indoors or get handed out can skip the laminate and cost less.",
      rows: [
        ["Outside, washed or rubbed", "White vinyl with a laminate"],
        ["Seen by headlights", "Reflective vinyl"],
        ["You want the surface to show", "Clear vinyl"],
        ["Handed out or stuck on a laptop", "Plain vinyl, no laminate"],
      ],
    },
    sections: [
      {
        heading: "Hard hat stickers and safety labels for job sites",
        body: "Crews go through hard hat stickers fast. A logo sticker on every hat tells the site who's who. Role stickers like First Aid and CPR Trained or Safety Officer help people find the right person in a hurry. Reflective vinyl shows up when headlights or a flashlight hit it.\n\nFor shop walls and machines, I print caution, warning and notice labels in the standard OSHA-style layout: a colored header, a symbol and a short instruction. Send me the wording you need, or tell me the hazard and I'll lay it out.\n\nOne honest note: you're responsible for what the label says and where it goes. My job is making sure it prints clean, reads from a distance and holds up where you put it.",
        image: {
          src: "/assets/construction-safety-decals.jpg",
          alt: "Round First Aid and CPR Trained hard hat stickers next to green Safety Officer stickers",
        },
      },
      {
        heading: "What's the difference between a decal and a sticker?",
        body: "Most people use the words the same way, and that's fine. In the print world, a sticker is usually printed on paper or thin vinyl and made to hand out, stick on a laptop or seal a bag. A decal is usually heavier outdoor vinyl made to go on a truck, a window, a machine or a sign, and stay there.\n\nWhat matters more is where it's going. A sticker that lives in a desk drawer can be cheap paper. A decal on a dump truck tailgate needs outdoor vinyl and a laminate to stand up to sun, road salt and the pressure washer.\n\nTell me the surface and the conditions. I'll match the material, adhesive and finish before anything prints, and you'll see a proof first.",
      },
      {
        heading: "QR code stickers people actually scan",
        body: "A QR sticker on your front door, your invoice or the back of a job sign is a cheap way to get reviews, payments and booked calls. A roofer can put one on a yard sign so a neighbor scans straight to the quote form.\n\nA few things make them work. Use a QR service that lets you change where the code points later, so you don't have to reprint when your page moves. Print it big enough to scan from where people will actually stand. And put a reason to scan next to it. \"Scan for a free estimate\" beats a bare code every time.\n\nI scan the code on the proof before it goes to print.",
      },
    ],
    send: [
      "What it's sticking to",
      "The size and about how many",
      "Your logo or the wording",
      "Indoors, outdoors or washed often",
    ],
    faqs: [
      {
        q: "How much do custom stickers cost?",
        a: "100 vinyl decals at 3 x 3, cut to shape, start at $85. Bigger sizes, special vinyl like reflective, and a laminate change the price. The price per sticker drops as the quantity goes up.",
      },
      {
        q: "How long do outdoor vinyl decals last?",
        a: "It depends on the vinyl, the laminate and how much sun and washing it sees. Outdoor vinyl with a laminate lasts far longer than an unlaminated sticker. Tell me where it's going and I'll match the material to the job.",
      },
      {
        q: "Are vinyl stickers waterproof?",
        a: "Vinyl stickers handle rain, snow and washing. Paper stickers don't. If it's going outside, on a cooler or on a water bottle, ask for vinyl.",
      },
      {
        q: "Can you make reflective hard hat stickers?",
        a: "Yes. Reflective vinyl lights up when headlights or a flashlight hit it. Send your logo or the role names you need and I'll send a proof.",
      },
      {
        q: "Do you make DOT number decals?",
        a: "Yes. DOT and MC number lettering for trucks and trailers is on my vehicle lettering page, along with door lettering for your company name and phone.",
      },
      {
        q: "Can you design my sticker?",
        a: "Yes. Send your logo and an idea of the shape. You'll see and approve a proof before anything prints.",
      },
    ],
    also: "For names on doors, see [truck lettering](/vehicle-lettering). For stickers on a roll that go on equipment you service, see [labels](/custom-labels).",
    related: ["custom-labels", "vehicle-lettering", "window-graphics", "wall-and-floor-graphics"],
    industries: ["construction", "roofing", "fleet-and-logistics", "food-and-beverage"],
  },
  {
    slug: "vehicle-lettering",
    group: "labels",
    navLabel: "Vehicle lettering",
    blurb: "Door kits you put on yourself, DOT numbers,.",
    metaTitle: "Truck Lettering and USDOT Decal Kits in Columbus, Ohio",
    metaDescription: "Truck door lettering kits from $99, with the tools and a card for every step. USDOT numbers from $27. Or have both doors installed around Columbus from $249.",
    h1: "Truck and van lettering in Columbus you put on yourself",
    lede: "Your name, number and logo for both doors, already spaced on clear tape. The tools come in the box. Mess one up and I cut you another one free.",
    layout: "decal",
    art: "truck",
    hero: {
      src: "/photos/diy/s6.jpg",
      alt: "A hand pulling the clear tape back off red lettering on a white truck door",
    },
    prices: ["kit-truck-doors", "kit-truck-doors-large", "kit-usdot", "kit-fleet-5", "door-lettering"],
    optionsTitle: "Pick what you need",
    options: [
      {
        name: "Truck door kits",
        detail: "Company name, phone and logo for both doors, in one color of outdoor cut vinyl. You put it on.",
        image: {
          src: "/photos/diy/truck.jpg",
          alt: "A white work truck with red lettering on the door",
        },
        href: "/diy-decal-kits",
      },
      {
        name: "USDOT and MC numbers",
        detail: "Your number with your legal name, sized to read from 50 feet. Order it with a door kit or by itself.",
      },
      {
        name: "Installed for you",
        detail: "Don't want to do it? I put both doors on around Columbus and bring the tools.",
        image: {
          src: "/photos/diy/s5.jpg",
          alt: "A red squeegee pressing a decal flat on a white truck door",
        },
      },
      {
        name: "Van lettering",
        detail: "Doors and side panels on cargo and service vans, with room for a short service list.",
        image: {
          src: "/assets/gallery-fleet-consistency.jpg",
          alt: "Two white vans in a parking lot with matching North Fork Plumbing lettering",
        },
      },
      {
        name: "Trailers and box trucks",
        detail: "Big flat panels take big letters. Name, phone and what you do.",
        image: {
          src: "/assets/decal-opt-vinyl.jpg",
          alt: "Large red and charcoal vinyl logo decal with a phone number on the side of a white trailer",
        },
      },
      {
        name: "Back glass",
        detail: "Your website or phone across the rear window, or see-through film.",
        image: {
          src: "/assets/vehicle-wrap-window.jpg",
          alt: "White lettering on the two rear windows of a gray van",
        },
      },
      {
        name: "Several trucks",
        detail: "Same layout on every one, a numbered bag for each.",
        image: {
          src: "/photos/diy/fleet.jpg",
          alt: "Five matching white vans numbered 07 to 11 against a red wall",
        },
        href: "/fleet-wraps",
      },
    ],
    how: {
      title: "Six steps, and they're on cards in the box",
      six: true,
      where: "Flat doors, tailgates and trailer sides with factory paint in good shape. Rivets, ribs and deep curves need a photo first.",
    },
    choose: {
      title: "Kit, installed or magnets?",
      rows: [
        ["Flat doors and a second pair of hands", "Do it yourself with a kit"],
        ["Rivets, ribs or deep curves", "Send a photo and I'll tell you"],
        ["You'd rather not touch it", "Have me install it around Columbus"],
        ["It's your own car, and you want it off on weekends", "[Car magnets](/car-magnets)"],
      ],
    },
    sections: [
      {
        heading: "How much does truck lettering cost in Columbus?",
        body: "A kit you put on yourself starts at $99 for both doors at 20 x 10 inches, or $125 at 24 x 14. Add USDOT numbers on both sides from $27. A kit for 5 trucks starts at $645. [See what comes in the box](/diy-decal-kits).\n\nHave me install it and both doors start at $249, around Columbus.\n\nThe price goes up with the amount of copy, the number of colors and the size of the panels. A full-color printed logo costs more than cut letters.",
      },
      {
        heading: "DOT number decals: what goes on the truck",
        body: "If your truck needs a USDOT number, federal rules say it goes on both sides of the vehicle, in a color that contrasts with the paint, readable from 50 feet in daylight. The marking also needs your legal business name or the trade name on file. Add your MC number if you have one.\n\nWhether you need a DOT number is a question for FMCSA, not me. Once you have it, I'll lay out the lettering so it's the right size, spaced cleanly and easy to read. Send me your exact name and numbers as they appear on your registration.\n\nCut vinyl is the usual choice here. White on a dark truck, black on a white one. I check the contrast on the proof before anything gets cut.",
      },
      {
        heading: "Letter one truck now, match the fleet later",
        body: "A lot of small companies letter one truck and add from there. I keep the layout, colors and sizes on file, so truck two matches truck one and the reorder is quick.\n\nIf you run a small fleet in Central Ohio, ask about a decal kit: the same name, phone, logo and unit number on every vehicle. It's easier to budget, and your crews are easy to spot when they're out on jobs.\n\nOn leased vehicles, cut vinyl on factory paint usually comes off with heat when the lease ends. Check your lease terms first, and tell me the truck is leased so I can plan for it. Repainted panels can be less predictable, so mention any body work too.",
      },
    ],
    send: [
      "A photo of the door, straight on",
      "Your company name exactly as you want it",
      "Phone, website and logo",
      "Your USDOT number as it appears on your registration, if you have one",
    ],
    faqs: [
      {
        q: "Can vehicle lettering be removed?",
        a: "Yes. Vinyl on factory paint usually comes off with heat and a little patience. Repainted panels and older paint are less predictable, so tell me about the truck's history before we start.",
      },
      {
        q: "How long does vehicle lettering last?",
        a: "It depends on the vinyl, the color and how the truck is stored and washed. Outdoor cut vinyl is made for life on a work truck. Hand washing and keeping the pressure washer off the edges help it last.",
      },
      {
        q: "Is lettering cheaper than a full wrap?",
        a: "Yes, by a lot. A name and number on the doors is all most work trucks need. If you still want a wrap, send me photos and I'll price it.",
      },
      {
        q: "Can you letter a trailer or box truck?",
        a: "Yes. Trailers and box trucks have big flat panels, which makes them a great spot for your name and phone in large letters. Send the panel size and a photo and I'll lay it out.",
      },
      {
        q: "What size do DOT numbers need to be?",
        a: "Federal rules require the USDOT number to be readable from 50 feet in daylight, on both sides of the truck, in a contrasting color. Bigger is safer. I'll size the lettering to your door and check it on the proof.",
      },
      {
        q: "Can I order just the USDOT numbers?",
        a: "Yes. Send me the number and your legal name as they appear on your registration. I'll match the color to your paint so it stands out.",
      },
    ],
    also: "Got shop glass to letter too? See [door and window kits](/window-graphics). For equipment and hard hats, see [decals and stickers](/decals-and-stickers).",
    related: ["car-magnets", "vehicle-wraps", "window-graphics", "decals-and-stickers"],
    industries: ["roofing", "construction", "lawn-care-landscaping", "fleet-and-logistics"],
  },
  {
    slug: "car-magnets",
    group: "labels",
    navLabel: "Car magnets",
    blurb: "Magnetic signs for personal cars and trucks you also use for work.",
    metaTitle: "Car Magnets and Magnetic Door Signs in Columbus, Ohio",
    metaDescription: "Custom car magnets for Columbus businesses. Your name and number on the car for work, off for the weekend. A pair from $35. Free quote in 24 hours.",
    h1: "Car magnets for Columbus businesses, on for work and off at home",
    lede: "They only stick to flat steel. Try a fridge magnet on the door before you order. If it holds, a pair starts at $35.",
    layout: "decal",
    hero: {
      src: "/assets/vehicle-decal-closeup.jpg",
      alt: "Red Ohio-shaped Buckeye Biz Hub logo with a black name bar on the white side of a vehicle",
    },
    prices: ["car-magnets", "door-lettering"],
    optionsTitle: "Pick a shape and a spot",
    options: [
      {
        name: "Car door magnets",
        detail: "The standard. One for each front door with your logo, name and phone.",
      },
      {
        name: "Custom shape magnets",
        detail: "Cut to the outline of your logo instead of a rectangle.",
      },
      {
        name: "Truck door magnets",
        detail: "Larger sizes for pickup doors and work trucks, when permanent lettering isn't an option yet.",
      },
      {
        name: "Tailgate and trailer magnets",
        detail: "For steel tailgates and trailer panels. Good for a second message on the back of the vehicle.",
      },
      {
        name: "Real estate agent magnets",
        detail: "Brokerage logo, agent name and phone. Easy to move when you switch cars.",
      },
      {
        name: "Temporary promo magnets",
        detail: "A seasonal offer or a hiring message you'll pull off in a month.",
      },
    ],
    how: {
      title: "On, off and kept clean",
      steps: [
        ["Clean the door", "Wipe the door and the back of the magnet. Let both dry."],
        ["Lay it flat", "Set it on the flattest part of the door and press it down edge to edge."],
        ["Take it off weekly", "Wipe both sides and dry them before it goes back on."],
      ],
      where: "Flat steel doors and tailgates. They won't hold on aluminum, fiberglass or plastic.",
    },
    choose: {
      title: "Car magnets or vehicle lettering?",
      body: "Magnets make sense when the car is yours, the business is part-time, or you share the vehicle with family. They go on in seconds and come off just as fast. A pair of 12 x 18 magnets starts at $35.\n\nLettering makes sense when the truck works every day. Cut vinyl looks cleaner, stays put on the highway and can't be pulled off the door by someone walking by. Door lettering on both doors starts at $249 installed.\n\nPlenty of people start with magnets, prove the business, then move to lettering on a dedicated work truck. That's a smart order to do it in, and I can set up both from the same design.",
      rows: [
        ["Your own car, part-time business", "Magnets"],
        ["A leased car you hand back", "Magnets, or lettering that comes off with heat"],
        ["A truck that works every day", "[Lettering](/vehicle-lettering)"],
        ["An aluminum door", "Lettering. A magnet won't stick"],
      ],
    },
    sections: [
      {
        heading: "Will a magnet stick to my car?",
        body: "Magnets need flat steel. They won't hold on aluminum, fiberglass or plastic panels, and some newer trucks use aluminum body panels. Test the door with a fridge magnet before you order.\n\nThe magnet also needs full contact. Body lines, ribs, deep curves and trim leave gaps, and a gap lets wind get under the edge at highway speed. Measure the flattest area of the door and send me a photo. I'll pick a size that fits inside it.\n\nCommon sizes are 12 x 18, 12 x 24 and 18 x 24. Bigger reads better from a distance, but only if the door has the flat space for it.",
      },
      {
        heading: "How to take care of car magnets",
        body: "Take them off once a week, wipe the magnet and the door, and let both dry before you put them back. Dirt and moisture trapped underneath can mark the paint. Paint under a magnet that never moves can also fade differently from the rest of the door. In a Columbus winter, check for salt and slush under there too.\n\nPull them off before a car wash. Brushes and high pressure will catch an edge. If an edge has started to lift, take the magnet off for long highway drives.\n\nStore them flat or on a steel surface like a fridge or filing cabinet. Don't roll them tight or fold them, and keep them out of a hot trunk in summer.",
      },
    ],
    send: [
      "A photo of the door",
      "The size of the flattest area",
      "Your logo and phone number",
      "Rectangle, or cut to your logo",
    ],
    faqs: [
      {
        q: "How much do car magnets cost?",
        a: "A pair of 12 x 18 car magnets, 30 mil with rounded corners, starts at $35. Bigger sizes, custom shapes and larger quantities change the price. Reorders cost less per piece.",
      },
      {
        q: "What size car magnet should I get?",
        a: "Measure the flattest part of your door and go a little smaller than that. 12 x 18 is a common size for car doors. 12 x 24 and 18 x 24 suit bigger doors and trucks.",
      },
      {
        q: "Will car magnets damage my paint?",
        a: "Not if you take care of them. Remove them weekly, clean under them and let everything dry. Problems come from magnets left on for months with dirt and water trapped underneath.",
      },
      {
        q: "Can I go through a car wash with magnets on?",
        a: "Take them off first. Brushes and pressure washers can catch an edge and pull the magnet off or bend it.",
      },
      {
        q: "Do car magnets fly off on the highway?",
        a: "A magnet in full contact with a flat steel panel holds well. Trouble starts when it sits over a body line or an edge lifts and wind gets under it. Put it on flat steel, press it down edge to edge, and check it before long trips.",
      },
    ],
    also: "Ready for something that stays on? [Truck door kits](/diy-decal-kits) start at $99. For magnets that go on a fridge, see [magnets and calendars](/magnets-and-calendars).",
    related: ["vehicle-lettering", "decals-and-stickers", "vehicle-wraps", "yard-signs-and-signage"],
    industries: ["real-estate", "lawn-care-landscaping", "construction"],
  },
  {
    slug: "window-graphics",
    group: "labels",
    navLabel: "Window graphics",
    blurb: "Shop door kits you put on yourself, hours decals, frosted vinyl and perf film.",
    metaTitle: "Shop Door and Window Lettering Kits in Columbus, Ohio",
    metaDescription: "Shop door decal kits from $99 and new store hours from $55. Or have one door installed around Columbus from $149. Frosted vinyl and see-through film too.",
    h1: "Door and window lettering in Columbus, ready to stick on",
    lede: "Your name, logo, phone and hours, spaced on clear tape. Glass is the easiest place to do it yourself, and the scraper is in the box.",
    layout: "decal",
    art: "door",
    hero: {
      src: "/photos/diy/sd.jpg",
      alt: "White store hours going on a bakery door by hand",
    },
    prices: ["kit-shop-door", "kit-shop-door-color", "kit-new-hours", "window-lettering", "shop-door-color-installed"],
    optionsTitle: "Pick what goes on the glass",
    options: [
      {
        name: "Shop door kits",
        detail: "Logo, phone and hours for one door, in one color or with a full-color logo.",
        image: {
          src: "/photos/diy/sd.jpg",
          alt: "White store hours going on a bakery door by hand",
        },
        href: "/diy-decal-kits",
      },
      {
        name: "New hours only",
        detail: "One decal with the letters already lined up. Use the tools from your first kit.",
        image: {
          src: "/photos/diy/t4.jpg",
          alt: "A store hours decal and step cards laid out on a green cutting mat",
        },
      },
      {
        name: "QR code decals",
        detail: "Scan to book, order or leave a review.",
        image: {
          src: "/assets/decal-opt-qr.jpg",
          alt: "QR code sticker reading Scan for a free estimate on a glass shop door beside store hours lettering",
        },
      },
      {
        name: "Window clings",
        detail: "No glue. Put them up for a sale, take them down after, use them again.",
        image: {
          src: "/assets/decal-window-clings.jpg",
          alt: "A hand smoothing a round Shop Local window cling onto a storefront window",
        },
      },
      {
        name: "Frosted vinyl",
        detail: "The look of etched glass. Good for logos on doors and privacy bands on office glass.",
      },
      {
        name: "See-through window film",
        detail: "A full-color picture outside. From inside you can still see out.",
      },
      {
        name: "Installed for you",
        detail: "One door or a whole storefront, around Columbus. I bring the tools.",
      },
    ],
    how: {
      title: "Three steps on glass",
      steps: [
        ["Scrape", "Take the old letters off with the plastic scraper, then clean the glass."],
        ["Tape and press", "Tape the new sheet where you want it, step back and look, then press it flat."],
        ["Peel", "Pull the clear tape off and leave the letters."],
      ],
      where: "Flat, clean glass on a shop door or window. Most lettering goes on the inside, reversed so it reads right from the street.",
    },
    choose: {
      title: "Frosted vinyl, window clings or perforated film?",
      body: "Frosted vinyl gives glass an etched look for much less than real etching. Use it for a logo on a glass door, or a privacy band across an office or exam room window so people can't see straight in. Light still comes through.\n\nWindow clings hold on with static, not glue. They come off clean and can go back up next season, which makes them the right call for sales, holidays and promos you'll swap out.\n\nPerforated window film is printed on the outside and full of tiny holes. From outside you see the graphic. From inside you can still see out. It's the go-to for full-window graphics on storefronts and van back glass. It works best when it's brighter outside than inside, and it's harder to see through when the glass is wet.",
      rows: [
        ["Your name and hours, for years", "Cut vinyl letters"],
        ["A sale or a holiday", "Window clings"],
        ["Privacy on an office or exam room", "Frosted vinyl"],
        ["A picture over the whole window", "See-through film"],
      ],
    },
    sections: [
      {
        heading: "What should go on a storefront window?",
        body: "Start with what someone needs from the sidewalk or the parking lot: your name, what you do, your hours and how to reach you. A window crowded with copy gets ignored.\n\nPut the name and logo at eye level or above, where it reads from the street. Hours go near the handle, where people look when they're deciding whether to pull. A phone number belongs where someone can read it after closing time.",
      },
      {
        heading: "Inside or outside the glass?",
        body: "Most storefront lettering goes on the inside of the glass, reversed so it reads right from the street. It's out of the weather, out of reach of scrapers and squeegees, and it lasts longer for it.\n\nSome jobs belong outside. Tinted or reflective glass can hide graphics applied on the inside, and perforated film usually goes on the outside so the print shows. I'll look at your glass and tell you which side makes sense.\n\nOn vehicles, perf goes on the back glass and rear side windows. I keep it off the windshield and front door windows, because state law limits what can go there. That applies to work vans all over Central Ohio, so it's worth knowing before you design the back of the van.",
      },
    ],
    send: [
      "A photo of the door from outside",
      "The width and height of the glass",
      "Your hours, phone and logo",
      "What's on the glass now, if anything",
    ],
    faqs: [
      {
        q: "How much does storefront window lettering cost?",
        a: "A shop door kit you put on yourself starts at $99. Installed around Columbus, one door or window starts at $149. More windows, bigger graphics, frosted vinyl and printed full-color pieces add to the price. Send a photo of your storefront and I'll quote it within 24 hours.",
      },
      {
        q: "What happens when my hours change?",
        a: "Order a new hours decal, from $55. The letters come already lined up on one sheet, and you use the tools from your first kit.",
      },
      {
        q: "Are window decals removable?",
        a: "Yes. Cut vinyl comes off glass with a razor scraper and a little heat. Window clings peel right off and can be reused.",
      },
      {
        q: "Can you see out of perforated window film?",
        a: "Yes. From inside, the holes let you see out while people outside see the graphic. It works best in daylight, when it's brighter outside than inside. Rain on the glass makes it harder to see through.",
      },
      {
        q: "Will window lettering survive window cleaning?",
        a: "Lettering on the inside stays out of the way of most cleaning. Outside vinyl handles normal washing. Keep razor blades and scrapers off the edges either way.",
      },
      {
        q: "Can I put a perforated graphic on my back window?",
        a: "Yes, on the rear glass and rear side windows of vans, SUVs and trucks. I keep it off the windshield and front side windows because state law limits what can go there.",
      },
    ],
    also: "Lettering a truck as well? See [truck and van lettering](/vehicle-lettering). For a painted wall or a floor, see [wall and floor graphics](/wall-and-floor-graphics).",
    related: ["wall-and-floor-graphics", "yard-signs-and-signage", "decals-and-stickers", "banners-and-flags"],
    industries: ["food-and-beverage", "dental", "medical-specialty", "real-estate"],
  },
  {
    slug: "wall-and-floor-graphics",
    group: "labels",
    navLabel: "Wall and floor graphics",
    blurb: "Wall murals, logo walls, wall decals and floor decals for wayfinding.",
    metaTitle: "Wall and Floor Graphics for Business in Columbus, Ohio",
    metaDescription: "Wall murals, office logo walls, wall decals and floor graphics for Columbus businesses. Removable or permanent vinyl, matched to your surface. Free quote.",
    h1: "Wall and floor graphics for Columbus shops and offices",
    lede: "Lettering on a smooth painted wall you can do yourself. Brick, block, floors and full murals, send me a photo first.",
    layout: "decal",
    hero: {
      src: "/assets/printing-murals.jpg",
      alt: "Full-wall printed mural of orange canyons and a passenger jet in an office with desks and chairs",
    },
    optionsTitle: "Pick a surface",
    options: [
      {
        name: "Wall lettering and logos",
        detail: "Your logo, room names or a line on the wall in cut vinyl. A good one to put up yourself.",
      },
      {
        name: "Wall murals",
        detail: "A printed picture over the whole wall. Send the measurements and photos.",
        image: {
          src: "/assets/printing-murals.jpg",
          alt: "Full-wall printed mural of orange canyons and a passenger jet in an office with desks and chairs",
        },
      },
      {
        name: "Floor decals",
        detail: "A laminate with an anti-slip texture, made to be walked on and mopped.",
        image: {
          src: "/assets/decal-floor-wall.jpg",
          alt: "Red oval floor decal with a white arrow that reads Clearance on a store's wood floor",
        },
      },
      {
        name: "Removable wall graphics",
        detail: "Lower-tack vinyl for leased space, seasonal displays and short-term promotions.",
      },
      {
        name: "Wayfinding floor graphics",
        detail: "Arrows, lane lines, stand-here spots and directions to the front desk.",
      },
      {
        name: "Outdoor floor decals",
        detail: "Rough-surface film for sidewalks and entryways, made to grip concrete.",
      },
    ],
    how: {
      title: "Do it yourself, or send a photo first?",
      steps: [
        ["Do it yourself", "Smooth painted drywall, a door or a counter front. Lettering and small logos."],
        ["Send a photo first", "Brick, block, orange peel, fresh paint and any floor."],
        ["Have it put up", "Full murals and big logo walls. I line up the install, and you deal with me."],
      ],
      where: "Paint has to cure before vinyl goes on. Tell me when the wall was painted.",
    },
    choose: {
      title: "Removable or permanent wall vinyl?",
      body: "Removable vinyl uses a lower-tack adhesive. It's made to come off without pulling paint, which makes it the right call for leased space, seasonal graphics and anything you'll change in a year or two. Permanent vinyl grips harder. It's built to stay, and it can take paint with it when it comes off. Use it for a logo wall you plan to keep.\n\nThe wall matters as much as the vinyl. Smooth painted drywall is easy. Textured walls, block and brick need a film made to conform into the texture, or the graphic will lift. Fresh paint needs time to cure before vinyl goes on, so tell me when the wall was painted.\n\nSend a photo of the wall up close and one from across the room. That tells me most of what I need.",
      rows: [
        ["Leased space", "Removable"],
        ["A logo you'll keep for years", "Permanent"],
        ["Brick, block or texture", "A film made for texture"],
        ["Anything on a floor", "Anti-slip floor film"],
      ],
    },
    sections: [
      {
        heading: "Floor decals that hold up to foot traffic",
        body: "Floor graphics need a laminate with an anti-slip texture. A plain sticker on a floor is a slip hazard, and it wears through fast. Floor-rated material is made to be walked on, mopped and walked on again.\n\nThey work well on sealed concrete, tile, vinyl plank and finished wood. Carpet and rough outdoor surfaces need different material, so tell me what the floor is.\n\nUse them to point the way to the front desk, mark lines at the counter, show stand-here spots, put a logo at the entrance or call out a sale in a store aisle. Removable floor decals fit events and short promotions. I'll match the material to how long it needs to last and how hard the floor gets cleaned.",
      },
      {
        heading: "Planning a logo wall or mural for your office",
        body: "Start with the wall people see first: behind the front desk, in the waiting room or across from the entrance. Send me the wall measurements and a few photos, including outlets, switches, thermostats and door frames. Those are what trip up a layout.\n\nA cut vinyl logo looks like it was painted on and suits most front desks. A printed mural covers the whole wall with photos, color or a big scene, and works for gyms, break rooms and kids' areas.\n\nYou'll see a mockup on a photo of your wall before anything prints. Trusted installers put it up, and I'll give you a date with the quote. I work with offices and shops across Columbus and Central Ohio, and you deal with me start to finish.",
      },
    ],
    send: [
      "One photo up close and one from across the room",
      "Width and height of the space",
      "What the wall or floor is made of",
      "When it was last painted",
    ],
    faqs: [
      {
        q: "Will wall decals damage my paint?",
        a: "Removable vinyl is made to come off without pulling paint on a properly cured wall. Permanent vinyl can take paint with it. Tell me if you're in leased space and I'll use removable.",
      },
      {
        q: "Can vinyl go on a textured wall?",
        a: "Yes, with the right film. Standard vinyl lifts on orange peel, block and brick. Films made for textured walls get worked into the surface during install.",
      },
      {
        q: "Are floor decals slippery?",
        a: "Not when they're made right. Floor graphics get an anti-slip laminate. A plain sticker should never go on a floor.",
      },
      {
        q: "How long do floor decals last?",
        a: "It depends on foot traffic, cleaning and whether they're inside or outside. A decal at a busy entrance wears faster than one in a side hallway. Tell me how long you need it to last and I'll match the material.",
      },
      {
        q: "How much does a wall mural cost?",
        a: "It depends on the size of the wall, the material and the install. A cut vinyl logo costs less than a full printed mural. Send the measurements and a photo and I'll quote it within 24 hours.",
      },
      {
        q: "Do you install wall graphics?",
        a: "Yes. Trusted installers put them up, and I handle the whole job so you deal with one person start to finish.",
      },
    ],
    also: "For glass, see [door and window lettering](/window-graphics). For something you hang on the wall, see [canvas and wall art](/canvas-and-wall-art).",
    related: ["window-graphics", "decals-and-stickers", "trade-show-displays", "full-rebrand-kits"],
    industries: ["dental", "medical-specialty", "food-and-beverage"],
  },
];
