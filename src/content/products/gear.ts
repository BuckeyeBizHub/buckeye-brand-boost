import type { ProductPage } from "../types";

// Promo products, packaging, hang tags, rebrand kits and coasters.
export const GEAR_PAGES: ProductPage[] = [
  {
    slug: "promotional-products",
    group: "gear",
    navLabel: "Promotional products",
    blurb: "Drinkware, pens, bags and client gifts with your logo.",
    metaTitle: "Promotional Products and Client Gifts in Columbus, Ohio",
    metaDescription: "Promotional products with your logo: tumblers, pens, bags and client gifts. Tell us the headcount and the budget and we'll send a short list. Free quote.",
    h1: "Promotional products for your business",
    lede: "What's the event, and who gets one? We'll send a short list instead of a 400-page catalog.",
    layout: "label",
    hero: {
      src: "/assets/branded-drinkware-tumblers.jpg",
      alt: "Black tumbler with a straw, a stainless tumbler and a white mug, each printed with the red Buckeye Biz Hub Ohio logo",
    },
    jobs: [
      {
        image: { src: "/photos/jobs/bag.jpg", alt: "A white plastic handle bag printed with the black Shift Roofing and Exteriors logo" },
        caption: "Handle bags for a roofer's trade show booth.",
      },
      {
        image: { src: "/photos/jobs/bottle-balls.jpg", alt: "A hand holding a small water bottle with a Shift Roofing label over a box of silver printed stress balls" },
        caption: "Labeled water and stress balls for the same roofer.",
      },
    ],
    optionsTitle: "Pick who it's for",
    options: [
      {
        name: "Client and employee gifts",
        detail: "Better pieces for the people who send you work: good drinkware, jackets and holiday sets.",
        image: {
          src: "/assets/branded-drinkware-tumblers.jpg",
          alt: "Black tumbler with a straw, a stainless tumbler and a white mug, each printed with the red Buckeye Biz Hub Ohio logo",
        },
      },
      {
        name: "Giveaways for the booth",
        detail: "Pens, keychains, lip balm and stress balls. Small, useful and cheap enough to hand out.",
        image: {
          src: "/assets/promo-giveaways-pens-keychains.jpg",
          alt: "Stress balls, pens and keychains printed North Fork Plumbing on a white table",
        },
      },
      {
        name: "Welcome kits",
        detail: "A tote with a tumbler, notebook and pen inside, built as one kit for new hires, new clients or open houses.",
      },
      {
        name: "Custom tote bags and backpacks",
        detail: "Totes, drawstring bags and backpacks for events, farmers markets and welcome kits.",
      },
      {
        name: "Event and outdoor gear",
        detail: "Coolers, blankets, koozies and stadium cushions for tailgates, golf outings and community events.",
      },
    ],
    how: {
      title: "Pick something they'll use",
      steps: [
        ["Think about their day", "Contractors keep hats and tape measures. Offices keep notebooks."],
        ["Put your number on it", "A logo alone won't get you called."],
        ["Spend by the person", "More on the people who send you work. Less on the crowd."],
      ],
    },
    choose: {
      title: "What fits the budget?",
      rows: [
        ["A crowd at a home show", "Pens and keychains"],
        ["People who stop and talk", "A tote or a koozie"],
        ["Your best customers", "A good tumbler"],
        ["A new hire", "A tote with a tumbler and a notebook"],
      ],
    },
    sections: [
      {
        heading: "What promotional products actually get used?",
        body: "The best promo item is one people use every week. A good tumbler gets filled every morning. A decent pen lives in a truck console for a year. A cheap gadget nobody needs goes straight in the junk drawer, and your logo goes with it.\n\nMatch the item to the person. Contractors keep koozies, hats and tape measures. Office staff keep drinkware, notebooks and phone stands. Families at a community event grab totes and water bottles.\n\nSpend more per piece on the people who send you work, and less per piece on the crowd at a home show. Tell us who it's for and what you want to spend, and we'll pull a short list that fits.",
      },
      {
        heading: "Trade show giveaways",
        body: "Home shows, job fairs, chamber events, school fundraisers and 5Ks all run on giveaways. Plan for the crowd: plenty of low-cost pieces for the table, plus a few better items for the people who stop and talk to you.\n\nMost promo items are made to order, and some take longer than others. Tell us the date up front.",
      },
      {
        heading: "One team from the proof to the delivery",
        body: "You tell us the occasion, the quantity and the budget. We come back with a few options and a price within 24 hours, then a proof of your logo on the item. Nothing gets made until you approve it. Layout and setup are free on your first order. Logo design is priced separately.\n\nMinimums vary by item, and we'll tell you each one up front.",
      },
    ],
    send: ["The event and the date", "How many people", "Budget per person", "Your logo"],
    faqs: [
      {
        q: "What is the minimum order for promotional products?",
        a: "It depends on the item. Some products start small and some need bigger runs. We'll tell you the minimum for each item before you commit.",
      },
      {
        q: "How much do promotional products cost?",
        a: "It depends on the item, the quantity and how your logo goes on. Pens and small giveaways cost little per piece. Drinkware, bags and apparel cost more. Tell us your budget and we'll find items that fit it.",
      },
      {
        q: "How long do promotional products take?",
        a: "Most items are made to order, so timing varies by product. Your quote comes back within 24 hours with a date. If you have an event, tell us the date up front.",
      },
      {
        q: "What kind of logo file do you need?",
        a: "A vector file (AI, EPS or PDF) works best. A clear, high-resolution PNG works for a lot of items. If all you have is a fuzzy JPG, send it and we'll tell you what can be done.",
      },
    ],
    also: "Setting up a booth too? See [trade show displays](/trade-show-displays).",
    related: ["custom-apparel", "trade-show-displays", "banners-and-flags", "packaging"],
    industries: ["real-estate", "dental", "construction", "food-and-beverage"],
  },
  {
    slug: "packaging",
    group: "gear",
    navLabel: "Packaging",
    blurb: "Custom product boxes, mailer boxes, pouches, hang tags and branded tape.",
    metaTitle: "Custom Boxes, Mailers and Packaging in Columbus, Ohio",
    metaDescription: "Custom packaging for small businesses: mailer boxes, product boxes, pouches, sleeves and printed tape. Start with a label on a plain box. Free quote.",
    h1: "Custom boxes and packaging for small businesses",
    lede: "Send us what goes in the box. Start with a sticker on a plain one, and print the box when the orders pick up.",
    layout: "label",
    hero: {
      src: "/assets/branded-mailer-box.jpg",
      alt: "Red printed mailer box with a name inside the lid, packed with a white T-shirt, a mug, a notebook and pens",
    },
    optionsTitle: "Pick what it has to do",
    options: [
      {
        name: "Ship it: mailer boxes",
        detail: "Corrugated boxes that ship well. Print the outside, the inside or both.",
        image: {
          src: "/assets/branded-mailer-box.jpg",
          alt: "Red printed mailer box with a name inside the lid, packed with a white T-shirt, a mug and a notebook",
        },
      },
      {
        name: "Brand a plain box",
        detail: "A label, a sleeve or printed tape on a stock box. The cheapest way to look custom.",
        image: {
          src: "/assets/label-opt-paper.jpg",
          alt: "Brown shipping box with a white paper label that reads Handle With Care, on top of a stack of boxes",
        },
        href: "/custom-labels",
      },
      {
        name: "Sit on a shelf: product boxes",
        detail: "Folding cartons for candles, cosmetics, parts and retail products.",
      },
      {
        name: "Seal it back up: pouches",
        detail: "Fully printed, or a stock pouch with your label on the front.",
      },
      {
        name: "Hang it: tags and toppers",
        detail: "A tag on a string, or a card stapled over a bag.",
        href: "/hang-tags",
      },
    ],
    how: {
      title: "Start small",
      steps: [
        ["Label a stock box", "See how it ships and how it sells."],
        ["Add a sleeve or tape", "Your name on every box that leaves the shop."],
        ["Print the box", "When the numbers make sense. We'll tell you when."],
      ],
    },
    choose: {
      title: "Which type of packaging fits your product?",
      body: "Start with what the package has to do. Ship across the country? A corrugated mailer box. Sit on a retail shelf? A folding carton, or a pouch that stands up on its own. Hang on a hook? A hang tag or a header card.\n\nThen think about what's inside. Coffee, snacks and treats do well in resealable pouches. Candles, soap and cosmetics look good in a printed box. Baked goods in plain bags get a clean upgrade from a bag topper or a sticker seal.\n\nSend us a photo of your product, its size and how you sell it. We'll suggest two or three options at different price points so you can pick.",
      rows: [
        ["It goes in the mail", "A corrugated mailer"],
        ["It sits on a shelf", "A folding carton"],
        ["It needs to reseal", "A pouch"],
        ["It hangs on a hook", "A tag or a header card"],
      ],
    },
    sections: [],
    send: ["The product's size and weight", "How you ship it", "How many a month", "A photo of what you use now"],
    faqs: [
      {
        q: "How much do custom boxes cost?",
        a: "It depends on the box style, size, material, print coverage and quantity. The price per box drops a lot as quantity goes up. Send us the size and how many you need and you'll have a number within 24 hours.",
      },
      {
        q: "What's the minimum order for custom packaging?",
        a: "It varies by item. We'll tell you the minimum for the box, pouch or tag you pick. If a printed box minimum is too high to start, labels on stock boxes are a good first step.",
      },
      {
        q: "What's the difference between a mailer box and a product box?",
        a: "A mailer box is corrugated cardboard built to ship. A product box, or folding carton, is thinner paperboard built to sit on a shelf and look good. Some online sellers use both: a printed mailer with a product box inside.",
      },
      {
        q: "Can you print on stand-up pouches?",
        a: "Yes. You can print the whole pouch, or put a custom label on a stock pouch. A label on a stock pouch is the low-cost way to start.",
      },
      {
        q: "Can packaging match the labels?",
        a: "Yes. We handle labels and packaging together so the colors, fonts and logo line up. You approve a proof for each piece.",
      },
      {
        q: "Do you help design packaging?",
        a: "Yes. Send your logo, your product info and anything that has to be on the package, and it gets laid out for the box, pouch or tag. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "The label on it matters most. See [labels and service stickers](/custom-labels).",
    related: ["custom-labels", "hang-tags", "decals-and-stickers", "promotional-products"],
    industries: ["food-and-beverage"],
  },
  {
    slug: "hang-tags",
    group: "gear",
    navLabel: "Hang tags and retail tags",
    blurb: "Printed hang tags, price tags, gift tags and bottle neck tags for retail products.",
    metaTitle: "Custom Hang Tags, Price Tags and Gift Tags for Shops",
    metaDescription: "Custom hang tags for boutiques, makers and gift shops: apparel tags, price tags, gift tags and neck tags in custom shapes. Free quote in 24 hours.",
    h1: "Hang tags for shops and makers",
    lede: "Your name on the front, the details on the back, and a string or a fastener that fits what it's hanging on.",
    layout: "label",
    hero: {
      src: "/assets/hang-tags-hero.jpg",
      alt: "Folded sweaters and T-shirts on a shop table, each with a cream hang tag tied on with red string",
    },
    optionsTitle: "Pick a tag",
    options: [
      {
        name: "Apparel hang tags",
        detail: "Tags for shirts, sweatshirts and hats, attached with a plastic fastener, a safety pin or string.",
        image: {
          src: "/assets/hangtag-opt-apparel.jpg",
          alt: "Folded charcoal T-shirt with a cream hang tag attached at the collar",
        },
      },
      {
        name: "Price tags",
        detail: "Your logo with a blank spot for the price or a barcode. One design works for every item in the shop.",
        image: {
          src: "/assets/hangtag-opt-price.jpg",
          alt: "Handmade mug on a shelf with a price tag showing a logo, a blank price line and a barcode",
        },
      },
      {
        name: "Gift and product tags",
        detail: "Small tags tied on with twine or ribbon for candles, soap, baked goods and gift baskets.",
        image: {
          src: "/assets/hangtag-opt-gift.jpg",
          alt: "Amber glass candle jar with a round Thank You gift tag tied on with twine",
        },
      },
      {
        name: "Custom shapes",
        detail: "Circles, arches and scalloped edges cut to shape, so the tag looks like your brand.",
        image: {
          src: "/assets/hangtag-opt-shaped.jpg",
          alt: "Round, arched, rectangle and scalloped hang tags with logos and strings on a cream surface",
        },
      },
      {
        name: "Folded tags",
        detail: "A tag that opens like a small card, with room inside for care instructions, ingredients or your story.",
        image: {
          src: "/assets/hangtag-opt-folded.jpg",
          alt: "Open folded hang tag with a red logo on one side and care instructions on the other, lying on a wool scarf",
        },
      },
      {
        name: "Bottle neck tags",
        detail: "Tags that loop over the neck of a bottle or jar for sauces, oils, wine and gifts.",
        image: {
          src: "/assets/hangtag-opt-bottle.jpg",
          alt: "Olive oil bottle on a kitchen counter with a printed neck tag on a red string",
        },
      },
    ],
    how: {
      title: "How to put them on",
      steps: [
        ["Clothing", "A plastic fastener or a safety pin through the label or a seam."],
        ["Gifts and candles", "Twine or ribbon around the neck."],
        ["Bottles", "Loop it over the top."],
      ],
    },
    choose: {
      title: "Paper, strings and fasteners",
      body: "Hang tags print on thick cardstock, so they stay flat and don't bend on the rack. Kraft looks natural and handmade. White makes colors bright. Black looks premium with white or metallic ink. If you write prices by hand, pick an uncoated paper. Pens smear on a glossy coating.\n\nThen pick how the tag attaches. String or twine for gifts and candles. A thin ribbon for something dressier. A plastic fastener or a safety pin for clothing. Tell us what the product is and we'll suggest the match.",
      rows: [
        ["You write the price by hand", "Uncoated paper"],
        ["Handmade look", "Kraft"],
        ["Bright colors", "White"],
        ["You need room for care instructions", "A folded tag"],
      ],
    },
    sections: [
      {
        heading: "What goes on a hang tag",
        body: "Keep the front simple: your logo and your name, big enough to read from a step away. That's what people see on the rack or the shelf.\n\nThe back does the work. Use it for one line about the product, care instructions, your website or a QR code, and the price if you print it. A folded tag gives you more room when you need it, like for ingredients or a short story about how it's made.\n\nSend us what you want on each side and we'll lay it out. You see a proof before anything prints.",
        image: {
          src: "/assets/hang-tags-back-side.jpg",
          alt: "Two cream hang tags side by side, one showing a red logo on the front and one showing short text and a QR code on the back",
        },
      },
    ],
    send: ["What it's hanging on", "The size", "A barcode, if you need one", "String, ribbon, pin or fastener"],
    faqs: [
      {
        q: "How much do custom hang tags cost?",
        a: "It depends on the size, paper, shape, finish and quantity. The price per tag drops as the quantity goes up. Send us what you need and you'll have a quote within 24 hours.",
      },
      {
        q: "Do the tags come with string?",
        a: "Tell us how you want them attached: string, twine, ribbon, a safety pin or a plastic fastener. We'll include it in the quote, or you can attach your own.",
      },
      {
        q: "Can prices go on the tag by hand?",
        a: "Yes. Pick an uncoated paper and a pen writes on it like regular paper. Glossy coatings look great but make ink smear.",
      },
      {
        q: "Do you design hang tags?",
        a: "Yes. Send your logo and what you want on the front and back. You'll see and approve a proof before anything prints.",
      },
    ],
    also: "The box and the label can match. See [packaging](/packaging) and [labels](/custom-labels).",
    related: ["packaging", "custom-labels", "decals-and-stickers", "custom-apparel"],
    industries: ["food-and-beverage"],
  },
  {
    slug: "full-rebrand-kits",
    group: "gear",
    navLabel: "Full rebrand kits",
    blurb: "New logo on the trucks, cards, signs, forms and shirts, all at once.",
    metaTitle: "Rebrand Kits for Service Companies, Trucks to Shirts",
    metaDescription: "New logo or new name? Get truck decals, business cards, yard signs, work orders and shirts laid out from one file, so everything matches. Free quote.",
    h1: "New logo? Change it on everything at once",
    lede: "Truck decals, cards, yard signs, work orders and shirts, laid out from one file so they all match.",
    layout: "label",
    hero: {
      src: "/assets/rebrand-kit-hero.jpg",
      alt: "Red shirt, cap, cards, mugs, a box and a laptop laid out on a wood table, all with the same bakery logo",
    },
    optionsTitle: "What goes in the kit",
    options: [
      {
        name: "Truck decals",
        detail: "The new name on both doors. Your crew puts it on when the truck is parked.",
        image: {
          src: "/photos/diy/truck.jpg",
          alt: "A white work truck with the North Fork Plumbing logo and phone number on the door",
        },
        href: "/diy-decal-kits",
      },
      {
        name: "Business cards",
        detail: "One layout, a card for everyone.",
        image: {
          src: "/assets/business-cards-letterhead-stack.jpg",
          alt: "Stacks of white business cards printed with a red Ohio-shaped Buckeye Biz Hub logo",
        },
        href: "/business-cards-printing",
      },
      {
        name: "Yard signs",
        detail: "The old ones come out of the garage. New ones go on every truck.",
        image: {
          src: "/photos/roofing-yard-sign-contractors.jpg",
          alt: "A stack of printed yard signs that read Roofing Contractors, Free Estimates",
        },
        href: "/yard-signs-and-signage",
      },
      {
        name: "Work orders and invoices",
        detail: "The new logo on the paper the customer keeps.",
        image: {
          src: "/photos/roofing-carbonless-form.jpg",
          alt: "Three-part carbonless form in white, yellow and pink sheets fanned out",
        },
        href: "/carbonless-forms",
      },
      {
        name: "Shirts and hats",
        detail: "So the person at the door matches the truck.",
        image: {
          src: "/assets/custom-apparel-polos-hoodies.jpg",
          alt: "Red and black polos, a navy T-shirt and a black hoodie, each with the Buckeye Biz Hub Ohio logo",
        },
        href: "/custom-apparel",
      },
      {
        name: "Door and window lettering",
        detail: "Name, phone and hours on the glass.",
        href: "/window-graphics",
      },
    ],
    how: {
      title: "Pick a day and work back",
      steps: [
        ["Make the list", "Everything the old logo is on. Most people forget half of it."],
        ["Mark what can't wait", "Trucks, signs and cards first. The rest as the budget allows."],
        ["Change it together", "The website and the Google listing go the same day as the signs."],
      ],
    },
    choose: {
      title: "What can wait?",
      rows: [
        ["Trucks, signs, cards", "Change them first"],
        ["Work orders and shirts", "Next, or when you run low"],
        ["Mugs, pens and folders", "When they run out"],
        ["Email signature, Google listing", "Free. Do them the same day"],
      ],
    },
    sections: [
      {
        heading: "Why do it all at once?",
        body: "Doing it in pieces confuses people. The new logo is on the cards, the trucks still carry the old one, and customers wonder if they're dealing with the same company.\n\nOne set of files, one set of colors and one set of fonts fixes that. We keep them after launch, so the next truck and the next hire's shirt match.",
      },
      {
        heading: "Opening a second location?",
        body: "Same list, new address. Signs, door lettering, cards and staff shirts get planned around your opening day. We ship it all to the new place. If it's around Columbus, we can put the door lettering on too.",
      },
    ],
    send: [
      "The new logo file",
      "A photo of everything the old one is on",
      "How many trucks and people",
      "The day you want to switch",
    ],
    faqs: [
      {
        q: "What is included in a rebrand kit?",
        a: "Whatever carries your name. Most start with truck decals, business cards, yard signs, work orders and shirts. You pick the pieces, and we price them as one job.",
      },
      {
        q: "How long does a full rebrand take?",
        a: "It depends on how many pieces and how many vehicles. Your quote comes back within 24 hours with a date for each piece. Vehicle work gets scheduled around the days you can spare a truck.",
      },
      {
        q: "Can a rebrand happen in phases?",
        a: "Yes. Change the most visible pieces first, like signs, trucks and cards, and add the rest as the budget allows. We keep your files, so later pieces match.",
      },
      {
        q: "Do you help with the design?",
        a: "Yes. Send your new logo and we'll lay it out on every piece, from the business card to the van door. You approve a proof of each one. Layout and setup are free on your first order. Logo design is priced separately.",
      },
      {
        q: "Is it cheaper to rebrand everything at once?",
        a: "It's simpler, and it often saves money. The design gets set up once and reused on every piece, and you're not paying rush prices later to fix pieces that got missed. You see the whole cost up front in one quote.",
      },
    ],
    also: "The site can change the same day. See [website design](/website-design).",
    related: [
      "vehicle-lettering",
      "business-cards-printing",
      "yard-signs-and-signage",
      "carbonless-forms",
      "custom-apparel",
    ],
    industries: ["roofing", "construction", "dental", "real-estate", "food-and-beverage"],
  },
  {
    slug: "custom-coasters",
    group: "gear",
    navLabel: "Custom coasters",
    blurb: "Printed bar coasters with your logo for bars, breweries, restaurants and events.",
    metaTitle: "Custom Printed Bar Coasters for Breweries and Events",
    metaDescription: "Custom printed coasters for bars, breweries, restaurants and events. Thick pulpboard, round or square, full color on one or both sides. Free quote.",
    h1: "Custom coasters for bars and breweries",
    lede: "Your logo under every drink. Thick board, round or square, printed on one side or both.",
    layout: "label",
    hero: {
      src: "/assets/bar-coasters-in-use.jpg",
      alt: "Square red and white Buckeye Biz Hub coasters standing on a bar top and under beer glasses",
    },
    optionsTitle: "Pick a coaster",
    options: [
      {
        name: "Round coasters",
        detail: "The classic bar coaster. Your logo in the middle, full color.",
      },
      {
        name: "Square coasters",
        detail: "More room for a beer list, a QR code or an event date.",
      },
      {
        name: "Printed on both sides",
        detail: "Logo on one side, an offer, a trivia question or your social handle on the other.",
      },
      {
        name: "Brewery release coasters",
        detail: "A new coaster for each seasonal or limited release. Some people collect them.",
      },
      {
        name: "Event and wedding coasters",
        detail: "A date, a name or a sponsor logo for galas, weddings, golf outings and festivals.",
      },
      {
        name: "Thick and standard board",
        detail: "Thick pulpboard for regular bar use, or a thinner board for events and giveaways.",
      },
    ],
    how: {
      title: "Put the back to work",
      steps: [
        ["Trivia night", "A question on the back, the answer at the bar."],
        ["The beer list", "A QR code that opens it."],
        ["A reason to come back", "Happy hour, or the next release."],
      ],
    },
    choose: {
      title: "Which one for your bar?",
      rows: [
        ["Every night at the bar", "Thick board"],
        ["One event", "Thinner board, with the date"],
        ["A list or a QR code", "Square"],
        ["Just the logo", "Round"],
      ],
    },
    sections: [
      {
        heading: "A coaster is the cheapest ad in the bar",
        body: "A coaster sits in front of a customer for the whole drink. They read it, flip it and play with it. Some go home in a pocket.\n\nThat's why breweries and distributors print them. David ran a brewery and restaurants before this, and a coaster is one of the cheapest places a bar can put its name.\n\nPut something on the back worth reading: a happy hour, a trivia night, a QR code for the beer list or a reason to come back.",
      },
      {
        heading: "Sizes and board",
        body: "Coasters are printed on pulpboard, a thick, absorbent paperboard made from wood pulp. It soaks up the water off a cold glass and keeps it off the bar. It's compostable too.\n\nThe common size is 3.5 inches, round or square. Sizes go up to 6 inches when you want more room.\n\nThick board holds up to a night of use at the bar. A damp coaster dries out and keeps working, though heavy use wears them over time. That's why bars reorder.",
      },
      {
        heading: "Ordering for a bar or an event",
        body: "For a bar, order enough to keep a stack at every station and set a reorder point. Coasters walk out the door, and that's the point.\n\nFor an event, order enough for every table and the bar. Add the date and a sponsor logo if someone else is paying for them.\n\nSend us your logo and what you want on the back. We'll lay it out, and you approve a proof before anything prints.",
      },
    ],
    send: ["Round or square", "How many", "What's on the back", "Your logo"],
    faqs: [
      {
        q: "What are custom coasters made of?",
        a: "Pulpboard, a thick, absorbent paperboard made from wood pulp. It soaks up water from a cold glass and is compostable.",
      },
      {
        q: "What sizes and shapes are there?",
        a: "Round or square, with 3.5 inches the most common. Sizes go up to 6 inches.",
      },
      {
        q: "Can you print on both sides?",
        a: "Yes. Full color on one side or both.",
      },
      {
        q: "Are coasters reusable?",
        a: "Yes, for a while. A damp coaster dries out and keeps working. Heavy bar use wears them down over time.",
      },
      {
        q: "How much do custom coasters cost?",
        a: "It depends on the size, the board and the quantity. Tell us how many you need and we'll send a quote.",
      },
      {
        q: "Can you design the coasters?",
        a: "Yes. Send your logo and what you want on them, and you'll get a proof to approve. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "Match them to your [menus and table tents](/menus-and-table-tents).",
    related: ["menus-and-table-tents", "custom-labels", "promotional-products", "raffle-and-event-tickets"],
    industries: ["food-and-beverage"],
  },
];
