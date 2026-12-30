import type { ProductPage } from "../types";

// Decals, lettering and labels.
export const LABEL_PAGES: ProductPage[] = [
  {
    slug: "custom-labels",
    group: "labels",
    navLabel: "Service stickers and labels",
    blurb: "Service stickers for equipment, plus labels for boxes and products.",
    metaTitle: "Service Stickers and Custom Roll Labels for Business",
    metaDescription: "Service stickers for equipment you install and fix, plus roll labels for boxes and products. 1,000 roll labels from $179. We ship anywhere in the US.",
    h1: "Service stickers and roll labels with your number on them",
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
        art: "press",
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
        detail: "Yes, we print those too. Send your ingredient list and we lay it out.",
      },
    ],
    how: {
      title: "How to put one on",
      steps: [
        ["Wipe the spot clean", "Dust and oil are why labels fall off."],
        ["Peel one off the roll", "We set the roll up so they come off easy by hand."],
        ["Press it down", "Rub from the middle to the edges."],
      ],
      where: "Smooth metal, plastic, glass and cardboard. Tell us if it's hot, wet or rough and we'll pick the film.",
    },
    choose: {
      title: "Paper or film?",
      body: "The wrong material is the most common label mistake we see.\n\nPaper costs the least and works for dry goods and shipping boxes. It smears when it gets wet. White film, called BOPP, costs a little more and survives water and wet hands. Clear film disappears on glass. Silver film looks like metal.",
      rows: [
        ["It could get wet or dirty", "White film with a clear coat"],
        ["It stays dry and gets thrown out", "Paper"],
        ["You want the surface to show", "Clear film"],
        ["You want it to stand out", "Silver film"],
      ],
    },
    sections: [
      {
        heading: "What to put on a service sticker",
        body: "Put your phone number on it, big. Then your name, a line for the date and a line for the tech's initials. That's enough.\n\nStick it where the next person will look: the front of the water heater, the inside of the panel door, the side of the furnace. Whoever opens it next sees who worked on it last.",
      },
      {
        heading: "Finishes: gloss, matte and laminate",
        body: "Gloss makes colors bright. Matte cuts the glare and is easier to write on.\n\nA laminate is a clear layer over the print. It's worth it for anything that gets handled, rubbed or wiped down. You see a proof before anything prints.",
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
        a: "Tell us the quantity you need and we'll price it. A short first run is a smart way to test a new label before you buy thousands.",
      },
      {
        q: "Can you write on the sticker?",
        a: "Yes. Tell us which lines you want to write on, like the date and the tech, and we'll use a finish that takes a pen.",
      },
      {
        q: "Will it hold up on a water heater?",
        a: "White film with a clear coat can get wet. If the spot runs hot, tell us and we'll pick the film for it.",
      },
      {
        q: "Can you design the label?",
        a: "Yes. Send your logo and what needs to be on it. If you already have a print-ready file, even better.",
      },
      {
        q: "How long do labels take?",
        a: "Your quote comes back within 24 hours. Production time depends on the material and quantity, and we'll give you a date with the quote.",
      },
    ],
    also: "Need them cut to shape for hard hats or trucks? See [decals and stickers](/decals-and-stickers). For boxes and mailers, see [packaging](/packaging).",
    related: ["decals-and-stickers", "packaging", "hang-tags", "magnets-and-calendars"],
    industries: ["construction", "fleet-and-logistics", "food-and-beverage"],
  },
  {
    slug: "decals-and-stickers",
    group: "labels",
    navLabel: "Decals and stickers",
    blurb: "Die-cut stickers, vinyl decals, hard hat stickers and safety labels.",
    metaTitle: "Custom Vinyl Decals and Stickers for Business, From $85",
    metaDescription: "Custom vinyl decals, die-cut stickers, hard hat stickers and safety labels for your business. 100 vinyl decals from $85. We ship anywhere in the US.",
    h1: "Decals and stickers for gear, glass and giveaways",
    lede: "Tell us where it's going to live. We match the vinyl to the spot, cut it to shape and send you a proof.",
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
      where: "Painted metal, glass, hard plastic and hard hats. Rough, dusty or greasy surfaces need a different vinyl, so tell us.",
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
        body: "Crews go through hard hat stickers fast. A logo sticker on every hat tells the site who's who. Role stickers like First Aid and CPR Trained or Safety Officer help people find the right person in a hurry. Reflective vinyl shows up when headlights or a flashlight hit it.\n\nFor shop walls and machines, we print caution, warning and notice labels in the standard OSHA-style layout: a colored header, a symbol and a short instruction. Send us the wording you need, or tell us the hazard and we'll lay it out.\n\nYou're responsible for what the label says and where it goes. Our job is making sure it prints clean, reads from a distance and holds up where you put it.",
      },
      {
        heading: "What's the difference between a decal and a sticker?",
        body: "Most people use the words the same way, and that's fine. In the print world, a sticker is usually printed on paper or thin vinyl and made to hand out, stick on a laptop or seal a bag. A decal is usually heavier outdoor vinyl made to go on a truck, a window, a machine or a sign, and stay there.\n\nWhat matters more is where it's going. A sticker that lives in a desk drawer can be cheap paper. A decal on a dump truck tailgate needs outdoor vinyl and a laminate to stand up to sun, road salt and the pressure washer.\n\nTell us the surface and the conditions. We'll match the material, adhesive and finish before anything prints, and you'll see a proof first.",
      },
      {
        heading: "QR code stickers people actually scan",
        body: "A QR sticker on your front door, your invoice or the back of a job sign is a cheap way to get reviews, payments and booked calls. A roofer can put one on a yard sign so a neighbor scans straight to the quote form.\n\nA few things make them work. Use a QR service that lets you change where the code points later, so you don't have to reprint when your page moves. Print it big enough to scan from where people will actually stand. And put a reason to scan next to it. \"Scan for a free estimate\" beats a bare code every time.\n\nWe scan the code on the proof before it goes to print.",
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
        a: "It depends on the vinyl, the laminate and how much sun and washing it sees. Outdoor vinyl with a laminate lasts far longer than an unlaminated sticker. Tell us where it's going and we'll match the material to the job.",
      },
      {
        q: "Are vinyl stickers waterproof?",
        a: "Vinyl stickers handle rain, snow and washing. Paper stickers don't. If it's going outside, on a cooler or on a water bottle, ask for vinyl.",
      },
      {
        q: "Can you make reflective hard hat stickers?",
        a: "Yes. Reflective vinyl lights up when headlights or a flashlight hit it. Send your logo or the role names you need and we'll send a proof.",
      },
      {
        q: "Do you make DOT number decals?",
        a: "Yes. DOT and MC numbers are on our [truck lettering](/vehicle-lettering) page, along with door lettering for your company name and phone.",
      },
      {
        q: "Do you design stickers?",
        a: "Yes. Send your logo and an idea of the shape. You'll see and approve a proof before anything prints.",
      },
    ],
    also: "For names on doors, see [truck lettering](/vehicle-lettering). For a hull, see [boat lettering and numbers](/boat-lettering). For stickers on a roll that go on equipment you service, see [labels](/custom-labels).",
    related: ["custom-labels", "vehicle-lettering", "window-graphics", "wall-and-floor-graphics"],
    industries: ["construction", "roofing", "fleet-and-logistics", "food-and-beverage"],
  },
  {
    slug: "vehicle-lettering",
    group: "labels",
    navLabel: "Truck and van lettering",
    blurb: "Door kits you put on yourself, USDOT numbers, and lettering installed around Columbus.",
    metaTitle: "Truck Lettering and USDOT Numbers, Door Kits From $99",
    metaDescription: "Truck door lettering kits from $99, with the tools, shipped anywhere in the US. Add USDOT numbers to a kit from $27. Installed around Columbus from $249.",
    h1: "Truck and van lettering, as a kit or installed",
    lede: "Your name, number and logo for both doors, already spaced on transfer tape. The tools come in the box. Mess one up putting it on? We cut that one decal again free, once per kit.",
    layout: "decal",
    art: "truck",
    hero: {
      src: "/photos/diy/s6.jpg",
      alt: "A hand pulling the transfer tape off the North Fork Plumbing logo on a white truck door",
    },
    prices: ["kit-truck-doors", "door-basic", "kit-truck-doors-large", "kit-usdot", "usdot-pair", "usdot-pair-3", "kit-fleet-5", "door-lettering"],
    jobs: [
      {
        image: { src: "/photos/jobs/van-side.jpg", alt: "A white GMC cargo van with the blue Ross Builders and Design logo and a phone number on the side" },
        caption: "Logo and phone number, high on the side of a cargo van.",
      },
      {
        image: { src: "/photos/jobs/van-back.jpg", alt: "The back doors of a white van with the blue Ross Builders and Design logo and a phone number" },
        caption: "The same van from behind. The logo runs across both doors and still reads.",
      },
      {
        image: { src: "/photos/jobs/usdot-tape.jpg", alt: "Black USDOT number lettering under transfer tape beside a tape measure, with most of the number blurred" },
        caption: "USDOT numbers in cut vinyl, under transfer tape and ready to go on. We blurred the number.",
      },
    ],
    optionsTitle: "Pick what you need",
    options: [
      {
        name: "Basic door decals",
        detail: "Your logo and phone number, printed in full color on one piece for each door. No tape to peel, no tools in the box.",
        image: {
          src: "/photos/diy/door-basic.jpg",
          alt: "A navy North Fork Plumbing decal with a phone number, printed as one piece, on a white truck door",
        },
        href: "/diy-decal-kits",
      },
      {
        name: "Deluxe door kits",
        detail: "Separate cut letters in one color for both doors, spaced on transfer tape. The tools and step cards are in the box.",
        image: {
          src: "/photos/diy/truck.jpg",
          alt: "A white work truck with the North Fork Plumbing logo and phone number on the door",
        },
        href: "/diy-decal-kits",
      },
      {
        name: "USDOT and MC numbers",
        detail: "Your number with your legal name, sized to read from 50 feet. A pair by itself starts at $40. Added to a door kit, it starts at $27.",
      },
      {
        name: "Installed for you",
        detail: "Don't want to do it? We put your name, phone and logo on both doors around Columbus, and we bring the tools.",
        image: {
          src: "/photos/diy/s5.jpg",
          alt: "A red squeegee pressing a decal flat on a white truck door",
        },
      },
      {
        name: "Van lettering",
        detail: "Doors and side panels on cargo and service vans, with room for a short service list.",
        image: {
          src: "/photos/diy/van-name.jpg",
          alt: "A white cargo van with the North Fork Plumbing logo and phone number on the side",
        },
      },
      {
        name: "Trailers and box trucks",
        detail: "Big flat panels take big letters. Name, phone and what you do.",
        image: {
          src: "/photos/diy/trailer-name.jpg",
          alt: "A white enclosed trailer with a large North Fork Plumbing logo and phone number on the side",
        },
        href: "/trailer-decals",
      },
      {
        name: "Boats",
        detail: "Registration numbers, a name on the back, or your business on the side.",
        image: {
          src: "/photos/diy/boat-name.jpg",
          alt: "A white boat on a trailer with registration numbers and the North Fork Plumbing logo on the hull",
        },
        href: "/boat-lettering",
      },
      {
        name: "Golf carts and ATVs",
        detail: "Cart numbers, sponsors or your logo. Smooth panels work best, so send a photo of rough plastic first.",
        image: {
          src: "/photos/diy/cart-name.jpg",
          alt: "A white golf cart with the North Fork Plumbing logo on the cargo box",
        },
        href: "/golf-cart-decals",
      },
      {
        name: "Back glass",
        detail: "Letters across the rear window, or a full-color picture you can still see out of.",
        image: {
          src: "/photos/diy/perf-truck.jpg",
          alt: "A pickup's back window covered with a navy North Fork Plumbing graphic and phone number",
        },
        href: "/window-perf",
      },
      {
        name: "Several trucks",
        detail: "Same layout on every one, a numbered bag for each.",
        image: {
          src: "/photos/diy/fleet.jpg",
          alt: "Five white vans numbered 07 to 11, each with the North Fork Plumbing logo, against a red wall",
        },
        href: "/fleet-decals",
      },
    ],
    how: {
      title: "Six steps, and they're on cards in the box",
      six: true,
      where: "Flat doors, tailgates and trailer sides with factory paint in good shape. Rivets, ribs and deep curves need a photo first.",
    },
    choose: {
      title: "Basic, Deluxe, installed or magnets?",
      rows: [
        ["A logo with several colors, on a budget", "Basic door decals"],
        ["Letters with no background around them", "The Deluxe kit"],
        ["Rivets, ribs or deep curves", "Send a photo and we'll tell you"],
        ["You'd rather not touch it", "Have us install it around Columbus"],
        ["It's your own car, and you want it off on weekends", "[Car magnets](/car-magnets)"],
      ],
    },
    sections: [
      {
        heading: "How much does truck lettering cost?",
        body: "Basic door decals start at $50 a pair at 24 x 12 inches, printed in full color on one piece. A Deluxe kit with cut letters and the tools starts at $99 for both doors at 20 x 10 inches, or $125 at 24 x 14. Add USDOT numbers on both sides from $27, or order the pair by itself from $40. A kit for 5 trucks starts at $645. [See what comes in the box](/diy-decal-kits).\n\nHave us install it and both doors start at $249, around Columbus.\n\nThe price goes up with the amount of copy, the number of colors and the size of the panels. Cut letters cost more than a printed piece because every letter is cut out and lined up on tape.",
      },
      {
        heading: "DOT number decals: what goes on the truck",
        body: "If your truck needs a USDOT number, federal rules say it goes on both sides of the vehicle, in a color that contrasts with the paint, readable from 50 feet in daylight. The marking also needs your legal business name or the trade name on file. Add your MC number if you have one.\n\nWhether you need a DOT number is a question for FMCSA, not us. Once you have it, we'll lay out the lettering so it's the right size, spaced cleanly and easy to read. Send us your exact name and numbers as they appear on your registration.\n\nCut vinyl is the usual choice here. White on a dark truck, black on a white one. We check the contrast on the proof before anything gets cut.",
      },
      {
        heading: "Letter one truck now, match the fleet later",
        body: "A lot of small companies letter one truck and add from there. We keep the layout, colors and sizes on file, so truck two matches truck one and the reorder is quick.\n\nIf you run a small fleet, ask about a decal kit: the same name, phone, logo and unit number on every vehicle. It's easier to budget, and your crews are easy to spot when they're out on jobs.\n\nOn leased vehicles, cut vinyl on factory paint usually comes off with heat when the lease ends. Check your lease terms first, and tell us the truck is leased so we can plan for it. Repainted panels can be less predictable, so mention any body work too.",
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
        a: "Yes. Vinyl on factory paint usually comes off with heat and a little patience. Repainted panels and older paint are less predictable, so tell us about the truck's history before we start.",
      },
      {
        q: "How long does vehicle lettering last?",
        a: "It depends on the vinyl, the color and how the truck is stored and washed. Outdoor cut vinyl is made for life on a work truck. Hand washing and keeping the pressure washer off the edges help it last.",
      },
      {
        q: "Is lettering cheaper than a full wrap?",
        a: "Yes, by a lot. A name and number on the doors is all most work trucks need. If you still want a wrap, send us photos and we'll price it.",
      },
      {
        q: "Can you letter a trailer or box truck?",
        a: "Yes. Trailers and box trucks have big flat panels, which makes them a great spot for your name and phone in large letters. Start with [trailer decals](/trailer-decals), or send the panel size and a photo.",
      },
      {
        q: "What size do DOT numbers need to be?",
        a: "Federal rules require the USDOT number to be readable from 50 feet in daylight, on both sides of the truck, in a contrasting color. Bigger is safer. We'll size the lettering to your door and check it on the proof.",
      },
      {
        q: "Do you sell just the USDOT numbers?",
        a: "Yes. A pair in one color starts at $40 with 2 inch letters, or $65 with 3 inch letters, plus shipping. That's your legal name over the number, one for each side. A long name takes a wider decal and can cost more. Added to a door kit, the numbers start at $27.",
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
    metaTitle: "Custom Car Magnets for Your Business, a Pair From $49",
    metaDescription: "Custom car magnets for your business. Your name and number on the car for work, off for the weekend. A pair from $49, shipping included in the US.",
    h1: "Car magnets, on for work and off at home",
    lede: "They only stick to flat steel. Try a fridge magnet on the door before you order. If it holds, a pair starts at $49, shipping included.",
    layout: "decal",
    hero: {
      src: "/photos/diy/car-magnet-navy.jpg",
      alt: "A navy magnet with rounded corners, the North Fork Plumbing logo and a phone number on a white car door",
    },
    prices: ["car-magnets", "car-magnets-24", "car-magnets-large", "door-basic"],
    optionsTitle: "Pick a shape and a spot",
    options: [
      {
        name: "Car door magnets",
        detail: "The standard. One for each front door with your logo, name and phone.",
        image: {
          src: "/photos/diy/car-magnet.jpg",
          alt: "A hand setting a white North Fork Plumbing magnet on the door of a gray car",
        },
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
        detail: "Brokerage logo, your name and phone. On for showings, off for dinner.",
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
      title: "What size car magnet fits your door?",
      body: "Measure the flat part of the door first, between the body lines. Your magnet has to fit inside that. Sizes are height x width in inches.",
      rows: [
        ["A small car, or a door with a lot of creases", "12 x 18, from $49. Logo and phone number"],
        ["A sedan or SUV with a longer flat spot", "12 x 24, from $59. Room for your name, what you do and a phone number"],
        ["A pickup or van with a big flat door", "18 x 24, from $75. You can read it from farther back"],
        ["A flat spot smaller than 12 x 18", "Cut to the shape of your logo"],
        ["An aluminum door", "[Lettering](/vehicle-lettering). A magnet won't stick"],
      ],
    },
    sections: [
      {
        heading: "Will a magnet stick to your car?",
        body: "Magnets need flat steel. They won't hold on aluminum, fiberglass or plastic panels, and some newer trucks use aluminum body panels. Test the door with a fridge magnet before you order.\n\nThe magnet also needs full contact. Body lines, ribs, deep curves and trim leave gaps, and a gap lets wind get under the edge at highway speed. Measure the flattest area of the door and send us a photo. We'll pick a size that fits inside it.",
      },
      {
        heading: "Car magnets or vehicle lettering?",
        body: "Get magnets if the car is yours, the business is part-time, or you share the car with family. They go on in seconds and come off just as fast.\n\nGet lettering if the truck works every day. Cut vinyl looks cleaner, stays put on the highway and can't be pulled off the door by someone walking by. [Basic door decals](/diy-decal-kits) start at $50 a pair, a Deluxe kit starts at $99, and lettering on both doors starts at $249 installed around Columbus.\n\nPlenty of people start with magnets and letter a work truck later. We can set up both from the same design.",
      },
      {
        heading: "Real estate, home care and side jobs",
        body: "If you're an agent, ask your broker how the brokerage name has to show before you send us the art. Then keep your own name and number big enough to read from the curb.\n\nIf your staff drive their own cars to a customer's house, a magnet tells the neighbors who's in the driveway. Order a pair for each driver and collect them when someone leaves.\n\nIf you drive for an app, put your own business on the magnet. We can't print another company's logo without their OK.",
      },
      {
        heading: "How to take care of car magnets",
        body: "Take them off once a week, wipe the magnet and the door, and let both dry before you put them back. Dirt and moisture trapped underneath can mark the paint. Paint under a magnet that never moves can also fade differently from the rest of the door. In winter, check for salt and slush under there too.\n\nPull them off before a car wash. Brushes and high pressure will catch an edge. If an edge has started to lift, take the magnet off for long highway drives.\n\nStore them flat or on a steel surface like a fridge or filing cabinet. Don't roll them tight or fold them, and keep them out of a hot trunk in summer.",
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
        a: "A pair of 12 x 18 car magnets, 30 mil with rounded corners, starts at $49. A 12 x 24 pair starts at $59 and an 18 x 24 pair at $75. Shipping is included. Custom shapes and larger quantities change the price.",
      },
      {
        q: "What size car magnet is right?",
        a: "Measure the flattest part of your door and go a little smaller than that. 12 x 18 suits most cars. 12 x 24 and 18 x 24 suit bigger doors and trucks.",
      },
      {
        q: "Will car magnets damage the paint?",
        a: "Not if you take care of them. Remove them weekly, clean under them and let everything dry. Problems come from magnets left on for months with dirt and water trapped underneath.",
      },
      {
        q: "Can magnets go through a car wash?",
        a: "Take them off first. Brushes and pressure washers can catch an edge and pull the magnet off or bend it.",
      },
      {
        q: "Do car magnets fly off on the highway?",
        a: "A magnet in full contact with a flat steel panel holds well. Trouble starts when it sits over a body line or an edge lifts and wind gets under it. Put it on flat steel, press it down edge to edge, and check it before long trips.",
      },
    ],
    also: "Ready for something that stays on? [Basic door decals](/diy-decal-kits) start at $50 a pair. For magnets that go on a fridge, see [magnets and calendars](/magnets-and-calendars).",
    related: ["vehicle-lettering", "window-perf", "decals-and-stickers", "yard-signs-and-signage"],
    industries: ["real-estate", "lawn-care-landscaping", "construction"],
  },
  {
    slug: "window-graphics",
    group: "labels",
    navLabel: "Door and window lettering",
    blurb: "Shop door kits you put on yourself, store hours, logos and frosted vinyl.",
    metaTitle: "Window Decals for Business and Shop Doors, Columbus Ohio",
    metaDescription: "Shop door decal kits from $99 and new store hours from $55, shipped anywhere in the US. Or have one door installed around Columbus, Ohio from $149.",
    h1: "Window decals for business doors and storefronts",
    lede: "Your name, logo, phone and hours, spaced on transfer tape. Glass is the easiest place to do it yourself, and the scraper is in the box.",
    layout: "decal",
    art: "door",
    hero: {
      src: "/photos/diy/sd.jpg",
      alt: "White store hours going on a bakery door by hand",
    },
    prices: ["kit-shop-door", "kit-shop-door-color", "kit-new-hours", "window-lettering", "shop-door-color-installed"],
    jobs: [
      {
        image: { src: "/photos/jobs/window-logo.jpg", alt: "White Sports Academy logo and lettering on an interior window that looks into a gym" },
        caption: "One color of cut vinyl on a gym window.",
      },
      {
        image: { src: "/photos/jobs/storefront.jpg", alt: "A shop front with Details Plus Ohio lettering on the glass door and printed film on the windows beside it" },
        caption: "Name, phone and address on the door, printed film on the glass around it.",
      },
    ],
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
        href: "/window-clings",
      },
      {
        name: "Frosted glass and privacy film",
        detail: "The look of etched glass. Good for logos on doors and privacy bands on office glass.",
        image: {
          src: "/photos/diy/frost-logo.jpg",
          alt: "Mockup of a frosted North Fork Plumbing logo on a clear glass office door",
        },
        href: "/frosted-window-film",
      },
      {
        name: "Window perf",
        detail: "A full-color picture outside. From inside you can still see out.",
        image: {
          src: "/photos/diy/perf-store.jpg",
          alt: "A bakery's front window covered with a photo of bread loaves and the words East Main Bakery",
        },
        href: "/window-perf",
      },
      {
        name: "Installed for you",
        detail: "One door or a whole storefront, around Columbus. We bring the tools.",
      },
    ],
    how: {
      title: "Three steps on glass",
      steps: [
        ["Scrape", "Take the old letters off with the plastic scraper, then clean the glass."],
        ["Tape and press", "Tape the new sheet where you want it, step back and look, then press it flat."],
        ["Peel", "Pull the transfer tape off and leave the letters."],
      ],
      where: "Flat, clean glass on a shop door or window. Most lettering goes on the inside, reversed so it reads right from the street.",
    },
    choose: {
      title: "Which kind of window decal do you need?",
      rows: [
        ["Your name, phone and hours", "Cut vinyl letters"],
        ["A logo with several colors", "A printed decal, cut to the shape of the logo"],
        ["A sale or a holiday", "[Window clings](/window-clings)"],
        ["Privacy on an office or exam room", "[Frosted film](/frosted-window-film)"],
        ["A picture over the whole window", "[Window perf](/window-perf)"],
      ],
    },
    sections: [
      {
        heading: "What should go on a storefront window?",
        body: "Start with what someone needs from the sidewalk or the parking lot: your name, what you do, your hours and how to reach you. A window crowded with copy gets ignored.\n\nPut the name and logo at eye level or above, where it reads from the street. Hours go near the handle, where people look when they're deciding whether to pull. A phone number belongs where someone can read it after closing time.",
      },
      {
        heading: "How to measure the glass",
        body: "Measure the glass you can see, side to side and top to bottom, in inches. Stop at the frame. Do it in two places, because old doors aren't always square.\n\nThen measure what's in the way: the push bar, the handle, the mail slot, the sticker from the alarm company. Tell us how far each one is from the top.\n\nTake one photo from the sidewalk, straight on, with the door closed. Hold the tape measure up in a second one. We'll lay your lettering out on that photo so you can see the size before anything is cut.",
      },
      {
        heading: "Store hours people can read",
        body: "Group the days that match. \"Mon to Fri 8 to 5\" is quicker to read than five lines. Put the closed day on there too, so nobody has to guess.\n\nKeep the hours apart from the logo and phone, on their own sheet. When they change you replace that one piece, from $55, and leave the rest of the door alone.\n\nWhite letters show up best on most glass, because the room behind it looks dark from outside. Holiday hours change every year, so put those on a [window cling](/window-clings).",
      },
      {
        heading: "Office window and door decals",
        body: "An office door needs less than a shop door. The company name and a logo at eye level is plenty, with the suite number under it. One color of cut vinyl reads well on glass, and you can put it up yourself.\n\nOn a glass wall or a conference room, a line of small logos or lettering across the glass helps people see it's there. If you want privacy too, use [frosted film](/frosted-window-film).\n\nIf you rent, ask the landlord before you order. Some buildings set the size, color or spot for anything on a suite door. For a sign on the wall next to the door, see [office door signs and name plates](/office-door-signs).",
      },
      {
        heading: "Inside or outside the glass?",
        body: "Most storefront lettering goes on the inside of the glass, reversed so it reads right from the street. It's out of the weather, out of reach of scrapers and squeegees, and it lasts longer for it.\n\nSome jobs belong outside. Tinted or reflective glass can hide graphics applied on the inside, and [window perf](/window-perf) goes on the outside so the print shows. We'll look at your glass and tell you which side makes sense.",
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
        a: "A shop door kit you put on yourself starts at $99. Installed around Columbus, one door or window starts at $149. More windows, bigger graphics, frosted vinyl and printed full-color pieces add to the price. Send a photo of your storefront and we'll quote it within 24 hours.",
      },
      {
        q: "What happens when the hours change?",
        a: "Order a new hours decal, from $55. The letters come already lined up on one sheet, and you use the tools from your first kit.",
      },
      {
        q: "Are window decals removable?",
        a: "Yes. Cut vinyl comes off glass with a razor scraper and a little heat. Window clings peel right off and can be reused.",
      },
      {
        q: "Will window lettering survive window cleaning?",
        a: "Lettering on the inside stays out of the way of most cleaning. Outside vinyl handles normal washing. Keep razor blades and scrapers off the edges either way.",
      },
      {
        q: "Do window decals go inside or outside?",
        a: "Inside for most shop doors. The letters are cut in reverse so they read right from the street. Dark or mirrored glass is the exception, because letters behind it don't show.",
      },
    ],
    also: "Lettering a truck as well? See [truck and van lettering](/vehicle-lettering). For a painted wall or a floor, see [wall and floor graphics](/wall-and-floor-graphics).",
    related: ["frosted-window-film", "window-clings", "window-perf", "wall-and-floor-graphics"],
    industries: ["food-and-beverage", "dental", "medical-specialty", "real-estate"],
  },
  {
    slug: "custom-wallpaper",
    group: "labels",
    navLabel: "Custom wallpaper and murals",
    blurb: "Your photo, pattern or logo printed on commercial wallpaper for offices and shops.",
    metaTitle: "Custom Printed Wallpaper and Wall Murals for Offices",
    metaDescription: "Custom printed wallpaper and wall murals for offices, restaurants and lobbies. Commercial Type II, Class A fire rated. See it on your own wall before we print.",
    h1: "Custom printed wallpaper and murals for your walls",
    lede: "Real commercial wallpaper with your picture on it. Send the wall size and a photo of the room, and you'll see the design on your own wall before anything prints.",
    layout: "label",
    wide: true,
    hero: {
      src: "/photos/jobs/wallpaper-main-street.jpg",
      alt: "A food hall wall covered in sepia wallpaper of an old Main Street in Mount Vernon, Ohio, with black Founders Food Hall letters on top",
      pos: "50% 38%",
    },
    optionsTitle: "What do you want on the wall?",
    options: [
      {
        name: "One big picture",
        detail: "A photo or an illustration across the whole wall. The one at the top of this page is a job we handled: an old street photo, printed in sepia, with the sign letters mounted on it.",
        image: {
          src: "/assets/printing-murals.jpg",
          alt: "Meeting room with one wall covered in a printed mural of orange canyons and a blue sky",
        },
      },
      {
        name: "A repeating pattern",
        detail: "Send your own pattern, or ask us to design one in your colors. It suits hallways, dining rooms and restrooms.",
      },
      {
        name: "Your logo as a pattern",
        detail: "Small, tone on tone and all over. People notice it on the second look.",
      },
      {
        name: "A map, a timeline or a story",
        detail: "Where you work, how the company started or the towns you serve, laid out to fit the wall.",
      },
    ],
    how: {
      title: "From a photo of the room to the wall",
      steps: [
        ["Measure and send photos", "Width and height at the widest points, plus every door, window and outlet."],
        ["See it on your wall", "We put the design on your photo. Want to check the color in your own light? Ask for a printed sample before the full run."],
        ["A pro hangs it", "It comes in panels with a map that shows which one goes where. In Central Ohio, we line up a local wallpaper hanger."],
      ],
      where: "Smooth, dry, primed walls. Old wallpaper and loose paint come off first.",
    },
    choose: {
      title: "Which surface should you pick?",
      body: "This wallpaper goes up with paste, the way hotels and hospitals do it. It isn't the peel and stick kind.\n\nThe surface changes how the picture looks, so ask for samples and hold them up on your wall. If a color has to match your logo or a paint chip, send us the color and we'll get as close as the printer can.",
      rows: [
        ["A photo with a lot of detail", "Satin or fine texture"],
        ["A pattern, or a softer look", "Linen, silk or burlap"],
        ["Something that catches the light", "Silver, gold, black or white metallic"],
        ["A project that rules out vinyl", "A PVC-free version"],
        ["It only has to last a season", "[Removable wall graphics](/wall-and-floor-graphics)"],
        ["Just a logo behind the desk", "[Cut vinyl](/wall-and-floor-graphics). It costs less than a full wall"],
      ],
    },
    sections: [
      {
        heading: "Who hangs the wallpaper?",
        body: "In Central Ohio, we bring in a local wallpaper hanger. That's how the food hall wall at the top of this page went up.\n\nAnywhere else in the US, we design it, get it printed and ship it to you. Hire somebody who hangs wallpaper for a living, and ask to see a mural they've done. A painter who does it now and then isn't the same thing.\n\nPanels overlap a little and get cut together on the wall so the picture lines up. A good hanger puts up the first three, steps back and looks from a few angles before doing the rest. If something looks off, stop there and call us.",
      },
      {
        heading: "Office walls worth papering",
        body: "Start with the wall people face when they walk in, or the one behind you on video calls. One wall is usually enough. Four busy walls make a small room feel smaller.\n\nIn a meeting room, keep the busy part of the picture above the chair backs. In a restaurant or a waiting room, think about where people sit, and what they'll look at for the next half hour.\n\nWorking on the glass and the doors too? [Frosted film](/frosted-window-film) can carry the same pattern.",
      },
      {
        heading: "For architects and designers",
        body: "It's Type II commercial wallcovering, 52 to 54 inches wide, with a Class A rating under ASTM E84. We'll send the maker's spec sheet for the exact surface you pick, plus the hanging and cleaning instructions, so you have them for the submittal.\n\nSend the elevation, the finish schedule and the art as a PDF. You approve a layout first. On a big job, ask for a printed sample of the art as well, so you can sign off on scale and color.\n\nYour art stays yours. We'll check the file at full size and tell you if any part of it is too soft to print.",
      },
      {
        heading: "Can you use your own photo?",
        body: "Yes, if the file is big enough. A phone photo looks sharp on a phone. Across ten feet of wall it can fall apart. Send the original, not a screenshot or one saved from social media, and we'll tell you how big it can go.\n\nOld photos can work too. Scan the print as large as your scanner allows, or let us know what you have. A little grain looks right on a hundred-year-old street.\n\nWe can't print a picture, a pattern or a character that belongs to somebody else.",
      },
      {
        heading: "How to measure for a mural",
        body: "Measure the width at the top, the middle and the bottom, then the height at both ends. Walls are rarely square, so send us the biggest number for each.\n\nMeasure the doors and windows, and how far each one sits from the corner. Don't subtract them. A mural prints as one full picture and gets trimmed around them.\n\nOrder the whole wall at once. Two print runs of the same color can look different next to each other. It's made for your wall, so it can't be returned. Check the numbers twice.",
      },
    ],
    send: [
      "Wall width and height",
      "A straight-on photo, and one up close",
      "Your picture, pattern or logo file",
      "The day it has to be up, and the ZIP code",
    ],
    faqs: [
      {
        q: "How much does custom wallpaper cost?",
        a: "It goes by the square foot, and the surface and the artwork change it. Hanging is priced separately. Send the wall size, a photo and your idea and we'll price it within 24 hours.",
      },
      {
        q: "Is it peel and stick?",
        a: "No. It's commercial wallpaper that goes up with paste. It takes more work to hang, and it's made for lobbies, hallways and restaurants.",
      },
      {
        q: "What is Type II wallpaper?",
        a: "It's the commercial grade most often picked for hotels, lobbies and hallways. It's heavier than the everyday kind, and it has to pass tests for scrubbing, tearing and fire.",
      },
      {
        q: "Does office wallpaper need a fire rating?",
        a: "Often, yes. It depends on your building and your local code. Ours is rated Class A. Ask your landlord or the building department what they need to see, and we'll send the paperwork.",
      },
      {
        q: "Can you hang a wall mural yourself?",
        a: "We don't recommend it. The panels have to be pasted, lined up and cut on the wall, and a mistake means printing that panel again. Hire a wallpaper hanger.",
      },
      {
        q: "How do you clean printed wallpaper?",
        a: "Mild soap and water on a soft cloth, then rinse and pat it dry. Get to ink and food stains fast. Test anything stronger in a corner first.",
      },
    ],
    also: "Want something in a frame instead? See [canvas and wall art](/canvas-and-wall-art). For arrows and logos on the floor, see [floor graphics](/wall-and-floor-graphics).",
    related: ["wall-and-floor-graphics", "frosted-window-film", "office-door-signs", "canvas-and-wall-art"],
    industries: ["food-and-beverage", "dental", "medical-specialty", "real-estate"],
  },
  {
    slug: "wall-and-floor-graphics",
    group: "labels",
    navLabel: "Wall and floor graphics",
    blurb: "Logo walls, wall lettering and decals, and floor decals for wayfinding.",
    metaTitle: "Wall and Floor Graphics for Business in Columbus, Ohio",
    metaDescription: "Office logo walls, wall lettering, wall decals and floor graphics for shops and offices. Removable or permanent vinyl, matched to your surface. Free quote.",
    h1: "Wall and floor graphics for shops and offices",
    lede: "Lettering on a smooth painted wall you can do yourself. Brick, block and floors, send us a photo first.",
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
        detail: "A printed picture or pattern over the whole wall.",
        href: "/custom-wallpaper",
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
        name: "Front desks and counters",
        detail: "Your logo in cut vinyl on the front of a reception desk or a checkout counter.",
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
        ["Have it put up", "Big logo walls. We line up the install around Columbus."],
      ],
      note: "Paint has to cure before vinyl goes on. Tell us when the wall was painted.",
    },
    choose: {
      title: "Removable or permanent wall vinyl?",
      body: "Removable vinyl uses a lower-tack adhesive. It's made to come off without pulling paint, which makes it the right call for leased space, seasonal graphics and anything you'll change in a year or two. Permanent vinyl grips harder. It's built to stay, and it can take paint with it when it comes off. Use it for a logo wall you plan to keep.\n\nThe wall matters as much as the vinyl. Smooth painted drywall is easy. Textured walls, block and brick need a film made to conform into the texture, or the graphic will lift. Fresh paint needs time to cure before vinyl goes on, so tell us when the wall was painted.\n\nSend a photo of the wall up close and one from across the room. That tells us most of what we need.",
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
        body: "Floor graphics need a laminate with an anti-slip texture. A plain sticker on a floor is a slip hazard, and it wears through fast. Floor-rated material is made to be walked on, mopped and walked on again.\n\nThey work well on sealed concrete, tile, vinyl plank and finished wood. Carpet and rough outdoor surfaces need different material, so tell us what the floor is.\n\nUse them to point the way to the front desk, mark lines at the counter, show stand-here spots, put a logo at the entrance or call out a sale in a store aisle. Removable floor decals fit events and short promotions. We'll match the material to how long it needs to last and how hard the floor gets cleaned.",
      },
      {
        heading: "Planning a logo wall for your office",
        body: "Start with the wall people see first: behind the front desk, in the waiting room or across from the entrance. Send us the wall measurements and a few photos, including outlets, switches, thermostats and door frames. Those are what trip up a layout.\n\nA cut vinyl logo looks like it was painted on and suits most front desks. A [printed mural](/custom-wallpaper) covers the whole wall with a photo or a pattern. That one is wallpaper, so a wallpaper hanger puts it up.\n\nYou'll see a mockup on a photo of your wall before anything prints. For a vinyl logo wall around Columbus, we can line up the install and give you a date with the quote. Anywhere else, we ship it ready for your own installer.",
      },
      {
        heading: "Front desks and reception counters",
        body: "No good wall behind the desk? Put the logo on the front of it. Cut vinyl holds on smooth laminate, metal, glass and painted wood. For stone, raw wood or anything with a texture, send a photo first.\n\nMeasure the front panel, then mark the seams, drawers and trim so the logo doesn't land on one. Keep it in the upper half. Shoes and bags hit the bottom.\n\nClean the panel with mild soap and water and let it dry before the decal goes on. Furniture polish leaves a film that vinyl won't stick to.",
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
        q: "Will wall decals damage the paint?",
        a: "Removable vinyl is made to come off without pulling paint on a properly cured wall. Permanent vinyl can take paint with it. Tell us if you're in leased space and we'll use removable.",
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
        a: "It depends on foot traffic, cleaning and whether they're inside or outside. A decal at a busy entrance wears faster than one in a side hallway. Tell us how long you need it to last and we'll match the material.",
      },
      {
        q: "How much do wall graphics cost?",
        a: "It depends on the size, the material and the install. A cut vinyl logo costs less than covering the whole wall. Send the measurements and a photo and we'll quote it within 24 hours.",
      },
      {
        q: "Do you install wall graphics?",
        a: "Around Columbus, yes. We line up the install with people we trust. Anywhere else in the US, we ship the graphics and your own installer puts them up.",
      },
    ],
    also: "For glass, see [door and window lettering](/window-graphics). For something you hang on the wall, see [canvas and wall art](/canvas-and-wall-art).",
    related: ["window-graphics", "decals-and-stickers", "trade-show-displays", "full-rebrand-kits"],
    industries: ["dental", "medical-specialty", "food-and-beverage"],
  },
];
