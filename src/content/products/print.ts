import type { ProductPage } from "../types";

// Business printing: cards, forms, mailers, books, menus.
export const PRINT_PAGES: ProductPage[] = [
  {
    slug: "business-printing",
    group: "print",
    navLabel: "Business printing",
    blurb: "Cards, forms, flyers, mailers and everything else on paper.",
    metaTitle: "Business Printing and Easy Reorders in Columbus, Ohio",
    metaDescription: "Business cards, work orders, postcards, flyers and door hangers in Columbus, Ohio. 500 cards from $29. We keep your files, so reorders are easy.",
    h1: "Business printing in Columbus, with reorders made easy",
    lede: "Send us what you're running low on, even a photo of it. We keep the file, so next time you just tell us how many.",
    layout: "hub",
    hero: {
      src: "/assets/business-cards-letterhead-stack.jpg",
      alt: "Stacks of white business cards printed with a red Ohio-shaped Buckeye Biz Hub logo",
    },
    prices: ["business-cards", "postcards", "flyers"],
    children: [
      {
        heading: "What you hand people",
        slugs: [
          "business-cards-printing",
          "carbonless-forms",
          "letterhead-and-envelopes",
          "presentation-folders",
          "rack-cards",
          "flyers-and-brochures",
        ],
      },
      {
        heading: "What you mail or hang",
        slugs: ["eddm-postcards", "postcards", "door-hangers", "greeting-cards"],
      },
      {
        heading: "What sits on a counter, a wall or a fridge",
        slugs: [
          "menus-and-table-tents",
          "catalogs-and-booklets",
          "poster-printing",
          "magnets-and-calendars",
          "plastic-cards",
          "raffle-and-event-tickets",
        ],
      },
    ],
    optionsTitle: "What most shops start with",
    options: [],
    how: {
      title: "How a reorder works",
      steps: [
        ["Tell us what's low", "A text or an email is enough. A photo of the last one helps."],
        ["Check the details", "New phone number? New hire? We change it and send you a proof."],
        ["It ships to you", "Same paper, same colors, same layout as last time."],
      ],
    },
    choose: {
      title: "Which paper and finish should you pick?",
      body: "Print paper comes in two families. Text weight is thinner and folds easily, so it's used for flyers, brochures and catalog pages. Cover stock and cardstock are stiffer, so they're used for business cards, postcards, door hangers and folders. Cardstock is usually listed in points (14pt, 16pt). Text paper is listed in pounds (80lb, 100lb).\n\nGloss makes photos and bright colors pop. Matte cuts the glare and reads easier when there's a lot of text. Uncoated paper is the one to pick if people need to write on it, like appointment cards or forms.\n\nFinishes are the extras: foil, spot UV, soft-touch and rounded corners. They cost more, so we'll tell you where they're worth it and where they aren't.",
      rows: [
        ["Someone has to write on it", "Uncoated or matte"],
        ["It's mostly photos", "Gloss"],
        ["It gets folded", "Text paper"],
        ["It gets handed over and kept", "Cardstock"],
      ],
    },
    sections: [
      {
        heading: "Order pieces together",
        body: "Cards, forms, envelopes and folders printed as a set share the same colors and logo. Ordered one at a time from four places, nothing quite matches.\n\nThere's no walk-in shop. We're in Central Ohio, we do it by phone and email, and it ships to you.",
      },
    ],
    send: [
      "Your logo, or the old piece with it on",
      "The words, even if they're rough",
      "How many you go through in a year",
      "When you run out",
    ],
    faqs: [
      {
        q: "How much does business printing cost?",
        a: "500 business cards start at $29. 500 postcards at 4 x 6 start at $55, and 500 flyers at 8.5 x 11 start at $119. Paper, size, finish and quantity change the price, and every quote comes back within 24 hours.",
      },
      {
        q: "Do you have a walk-in print shop?",
        a: "No. We're home-based in Central Ohio. We handle it by phone and email, and the job ships to you. One team from the proof to the delivery.",
      },
      {
        q: "Do you send a proof before it prints?",
        a: "Yes. You see and approve a proof before anything prints. We check it for low-resolution logos, colors that will shift and text too close to the trim.",
      },
      {
        q: "What file is best for printing?",
        a: "A print-ready PDF with bleed is best. If you don't have one, send your logo and your text and we'll build the file. Photos pulled from a website are usually too small to print well.",
      },
      {
        q: "Do you do the design too?",
        a: "Yes. Send your logo and what you want it to say, and we'll lay it out. Layout and setup are free on your first order. Logo design is priced separately.",
      },
      {
        q: "How fast does printing take?",
        a: "Most printing gets to you in 3 to 10 days, depending on the design and the card stock. We'll give you the date when you order. In a time crunch? Tell us up front. We'll help you choose based on your date, the style and the quality you want.",
      },
    ],
    also: "Signs and banners are on their own page: [banners and flags](/banners-and-flags). Labels and stickers start at [service stickers](/custom-labels).",
    related: ["business-cards-printing", "postcards", "flyers-and-brochures", "door-hangers"],
    industries: ["roofing", "construction", "real-estate", "dental"],
  },
  {
    slug: "business-cards-printing",
    group: "print",
    navLabel: "Business cards",
    blurb: "Standard, premium, foil, thick and rounded-corner business cards.",
    metaTitle: "Business Card Printing in Columbus, Ohio, 500 From $29",
    metaDescription: "Business card printing in Columbus, Ohio. Standard, premium, foil, thick and rounded-corner cards. 500 cards from $29. Proof first. Free quote in 24 hours.",
    h1: "Business cards in Columbus, 500 from $29",
    lede: "Name, what you do, and a phone number people can read without glasses. We lay it out and you approve it first.",
    layout: "paper",
    art: "print",
    hero: {
      src: "/assets/luxury-gold-foil-cards.jpg",
      alt: "Stack of dark business cards with raised gold foil lettering and a gold dot pattern",
    },
    prices: ["business-cards"],
    optionsTitle: "Pick a card",
    options: [
      {
        name: "Standard",
        detail: "3.5 x 2 on 14pt stock, full color on both sides, gloss or matte. The right one for most people.",
        image: {
          src: "/assets/business-cards-letterhead-stack.jpg",
          alt: "Stacks of white business cards printed with a red Ohio-shaped Buckeye Biz Hub logo",
        },
      },
      {
        name: "Foil",
        detail: "Gold, silver or another metallic on your logo or name. Use it on one detail.",
        image: {
          src: "/assets/luxury-gold-foil-cards.jpg",
          alt: "Stack of dark business cards with raised gold foil lettering and a gold dot pattern",
        },
      },
      {
        name: "Appointment cards",
        detail: "A back you can write the next visit on.",
        image: {
          src: "/assets/dental-printed-materials.jpg",
          alt: "A white card with a tooth logo beside a card with lines for the next visit",
        },
      },
      {
        name: "Thick",
        detail: "Heavy, stiff stock. Add a painted edge for a stripe of color.",
      },
      {
        name: "Rounded corners",
        detail: "Holds up better in a wallet.",
      },
      {
        name: "Spot gloss",
        detail: "A clear shine on just your logo, over a matte card.",
      },
      {
        name: "QR code on the back",
        detail: "Opens your website, your booking page or your contact card.",
      },
    ],
    how: {
      title: "Cards for the whole crew",
      steps: [
        ["Send one list", "Name, title, phone and email for each person."],
        ["Approve one layout", "Every card comes off the same design."],
        ["New hire?", "Text us the name. Their card matches everybody else's."],
      ],
    },
    choose: {
      title: "Which card do you need?",
      body: "Standard 14pt cards with gloss or matte are the right call for most businesses. They look professional and keep the cost low, which matters when you hand out a lot of them. 500 start at $29.\n\nPremium and thick cards cost more and feel it. They make sense when the card is part of the pitch: real estate, law, financial services, high-end contractors.\n\nFoil and spot UV are for when you want the logo to stand out. Use them on one or two details, like your logo or name. Covering the whole card in foil usually looks busy and costs more than it's worth.",
      rows: [
        ["You hand out a lot of them", "Standard 14pt"],
        ["You write notes on them", "Matte, or an uncoated back"],
        ["The card is part of the pitch", "Thick or foil"],
        ["It lives in a wallet", "Rounded corners"],
      ],
    },
    sections: [
      {
        heading: "Local business card printing, done right the first time",
        body: "A business card has one job: help someone find you later. That means your name, what you do, and a phone number big enough to read without glasses. Most bad cards have too much on them.\n\nUse the back. It's a good spot for your services, a QR code, a review link or an appointment line. The front stays clean and easy to read.\n\nBefore anything prints, you'll see and approve a proof. We check it for a fuzzy logo, text too close to the edge and colors that will print darker than they look on screen. Those are the problems that cause reprints.",
      },
      {
        heading: "Specialty finishes: foil, spot UV, soft touch and painted edges",
        body: "Foil is a thin metallic layer pressed onto the card. Gold, silver and other colors catch the light on a logo or a name. Raised foil sits up off the card, so people feel it as well as see it.\n\nSpot UV is a clear gloss coat on one part of the card, usually the logo, over a matte background. Tilt the card and that part shines. Soft touch is a coating that feels smooth, almost like velvet, and makes a thick card feel even heavier.\n\nPainted edges color the sides of a thick card. Pick a color from your logo and the card shows a stripe of it from every angle. Each finish adds to the price, so pick one or two. The proof shows where each finish goes before anything prints.",
      },
      {
        heading: "Ordering business cards for a whole team",
        body: "Teams need cards that match. We set up one layout and change the name, title, phone and email for each person, so every card looks like it came from the same company.\n\nYour file stays on file. When you hire someone, send us their details and their cards print from the same layout. Reorders get cheaper per piece, and there's no setup to redo.\n\nIf you also need letterhead, envelopes or presentation folders, order them with the cards. Printing them as a set keeps your colors consistent across every piece.",
      },
    ],
    send: [
      "Your current card, or your name, title and logo",
      "How many people need them",
      "What goes on the back",
      "Any color that has to match",
    ],
    faqs: [
      {
        q: "How much do business cards cost?",
        a: "500 full-color business cards, 3.5 x 2 on 14pt stock and printed on both sides, start at $29. Thicker stock, foil, spot UV, rounded corners and bigger quantities change the price.",
      },
      {
        q: "What's the best thickness for a business card?",
        a: "14pt is the standard and works for most people. Go thicker if the card is part of your pitch and you want it to feel premium.",
      },
      {
        q: "Should a business card be gloss or matte?",
        a: "Gloss makes photos and bright colors pop. Matte looks cleaner and is easier to write on. If you ever jot notes on the back of your cards, pick matte.",
      },
      {
        q: "How long do business cards take?",
        a: "3 to 10 days, depending on your design and the card stock. We'll give you the date when you order. In a time crunch? Tell us up front, and we'll point you to a stock and finish that fit your date.",
      },
      {
        q: "Do you print business cards for a whole office?",
        a: "Yes. One layout, with each person's name and contact info swapped in. New hires get cards that match everyone else's.",
      },
      {
        q: "Do you design business cards?",
        a: "Yes. Send your logo and your info, and you'll get a proof to approve before anything prints. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "Matching [letterhead and envelopes](/letterhead-and-envelopes) print from the same file. For a card that sticks to the fridge, see [magnets](/magnets-and-calendars).",
    related: ["letterhead-and-envelopes", "presentation-folders", "business-printing", "flyers-and-brochures"],
    industries: ["real-estate", "roofing", "dental", "construction"],
  },
  {
    slug: "postcards",
    group: "print",
    navLabel: "Postcards",
    blurb: "Postcard printing, direct mail postcards, reminders and leave-behind cards.",
    metaTitle: "Business Postcards and Direct Mail in Columbus, Ohio",
    metaDescription: "Postcard printing and direct mail postcards for Columbus businesses. 500 full-color 4 x 6 postcards from $55. Proof before print. Free quote in 24 hours.",
    h1: "Postcards for Columbus businesses, mailed or handed out",
    lede: "First question: who's getting it? Past customers, a new neighborhood, or the person who just paid you?",
    layout: "mailer",
    hero: {
      src: "/assets/diecut-postcards-sample.jpg",
      alt: "Fanned stack of rounded-corner photo postcards on a black surface",
    },
    prices: ["postcards", "door-hangers"],
    optionsTitle: "Pick a card",
    options: [
      {
        name: "4 x 6 postcards",
        detail: "The standard size. Full color on both sides, and the lowest cost per card.",
      },
      {
        name: "Jumbo postcards",
        detail: "Bigger cards like 6 x 9 and 6 x 11 that stand out in a stack of mail.",
      },
      {
        name: "Direct mail postcards",
        detail: "Mailed to your customer list, past clients or a list you buy.",
      },
      {
        name: "Every house on a route",
        detail: "Pick the USPS routes and skip the mailing list.",
        href: "/eddm-postcards",
      },
      {
        name: "Appointment reminder cards",
        detail: "Reminders patients and customers stick on the fridge. A writable back is easy to add.",
      },
      {
        name: "Thank-you postcards",
        detail: "An uncoated back you can sign or write a short note on by hand.",
      },
      {
        name: "Leave-behind cards",
        detail: "Handed out after an estimate, left at the counter or tucked into a bag.",
      },
      {
        name: "Rounded corners and shapes",
        detail: "Softer corners or a custom cut.",
      },
    ],
    how: {
      title: "When to send what",
      steps: [
        ["Right after the job", "A thank-you with your number on it."],
        ["Before the season", "A reminder ahead of the first freeze, the first cut or the holidays."],
        ["When you're new to a street", "One offer, one phone number, mailed more than once."],
      ],
    },
    choose: {
      title: "Direct mail postcards: your list or every door?",
      body: "There are two ways to mail a postcard. The first is to mail it to a list: your past customers, your patients, or a list you buy for a certain area. Each card has a name and address on it, so it goes exactly where you want.\n\nThe second is Every Door Direct Mail, or EDDM. You pick USPS carrier routes, and every address on those routes gets a card. No list to buy and no addresses to print. It's built for reaching whole neighborhoods, and we cover it in detail on the EDDM page.\n\nFor direct mail marketing in Columbus, a lot of businesses do both: EDDM to reach new neighborhoods, and list mail to stay in front of people who already know them. USPS sets the postage rates, and we'll keep your card within its rules.",
      rows: [
        ["People who already know you", "Your own list"],
        ["A whole neighborhood", "[Every door on the route](/eddm-postcards)"],
        ["Handed out or dropped in a bag", "4 x 6"],
        ["Has to stand out in the mail", "6 x 9 or 6 x 11"],
      ],
    },
    sections: [
      {
        heading: "What makes a postcard get a call",
        body: "You get a few seconds between the mailbox and the trash can. Use them on one headline and one offer. A card that tries to list every service you do usually says nothing.\n\nMake the next step obvious. Put your phone number big, add a QR code that goes straight to a booking or quote page, and give people a reason to act now, like a deadline or a seasonal offer.\n\nThe back of the card matters as much as the front. Half the people who pick it up see the address side first. Put your headline and phone number there too.",
      },
      {
        heading: "Picking a postcard size and paper",
        body: "4 x 6 is the cheapest to print and works well for reminders, thank-you cards and leave-behinds. 500 start at $55. Bigger cards, like 6 x 9, cost more but are harder to miss in a stack of mail. Postage changes with size, so tell us how you plan to mail before you design something huge.\n\nFor paper, 14pt gloss is the usual choice. It's stiff enough to survive the mail and makes photos look good. Pick matte or uncoated if anyone needs to write on the card, like an appointment time or a handwritten thank-you.\n\nRounded corners and custom shapes are available when you want the card to feel a little different.",
      },
    ],
    send: [
      "Who it's going to",
      "The one offer",
      "Your logo and a photo",
      "Whether you're mailing it or handing it out",
    ],
    faqs: [
      {
        q: "How much does postcard printing cost?",
        a: "500 full-color 4 x 6 postcards on 14pt stock start at $55. Bigger sizes, special finishes and mailing change the price. Postage is separate and set by USPS.",
      },
      {
        q: "What size postcard is best for direct mail?",
        a: "4 x 6 is the cheapest to print and mail. Bigger cards stand out more in the mailbox. If the card has to compete with a lot of other mail, go bigger.",
      },
      {
        q: "Do you mail the postcards too?",
        a: "Yes. We can coordinate mailing to your list through our print partners, or set you up with Every Door Direct Mail if you want to reach whole neighborhoods. Or we'll print them and you mail them yourself.",
      },
      {
        q: "What's the difference between direct mail and EDDM?",
        a: "Direct mail goes to a list of names and addresses. EDDM goes to every address on the carrier routes you pick, with no list needed. Lists are more targeted. EDDM covers whole neighborhoods.",
      },
      {
        q: "How many times should you mail the same area?",
        a: "More than once. People who need you today might not be the ones who saw your first card. Mailing the same homes a few times usually beats one big drop.",
      },
      {
        q: "Do you design postcards?",
        a: "Yes. Tell us the offer and the audience, and we'll lay it out with a proof for you to approve. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "If you'd rather walk it to the door, see [door hangers](/door-hangers).",
    related: ["eddm-postcards", "door-hangers", "flyers-and-brochures", "business-cards-printing"],
    industries: ["roofing", "real-estate", "dental", "food-and-beverage"],
  },
  {
    slug: "eddm-postcards",
    group: "print",
    navLabel: "EDDM postcards",
    blurb: "Every Door Direct Mail: pick carrier routes and reach every home, no list needed.",
    metaTitle: "EDDM Postcards and Route Mailing in Columbus, Ohio",
    metaDescription: "EDDM postcards for Columbus, Ohio. Pick USPS carrier routes and reach every door with no mailing list. We help you pick routes and walk you through drop-off.",
    h1: "Mail every house on the route with EDDM in Columbus",
    lede: "You pick the USPS carrier routes. Every address on them gets your card. No mailing list to buy.",
    layout: "mailer",
    hero: {
      src: "/assets/gallery/direct-mail-deli-postcard.jpg",
      alt: "Row of curbside mailboxes with a free coffee postcard sticking out of the open one",
    },
    optionsTitle: "Who's getting it",
    options: [
      {
        name: "Home service mailers",
        detail: "Roofing, HVAC, lawn care and remodeling offers sent to whole neighborhoods.",
      },
      {
        name: "Restaurant and takeout mailers",
        detail: "Menus, specials and coupons for the homes within driving distance of your door.",
      },
      {
        name: "Grand opening mailers",
        detail: "Tell the neighborhoods around a new location that you're open.",
      },
      {
        name: "Repeat route mailings",
        detail: "The same routes mailed more than once, so your name shows up again and again.",
      },
      {
        name: "Carrier route planning",
        detail: "We'll help you pick routes around your shop, your service area or your best customers.",
      },
      {
        name: "Oversized EDDM postcards",
        detail: "Large, full-color cards printed and trimmed to fit the USPS rules for EDDM.",
      },
    ],
    how: {
      title: "From your list of streets to the mailbox",
      steps: [
        ["Pick the routes", "Give us your address and where your best customers live. We'll help you sort the routes."],
        ["Approve the card", "One headline, one offer, one big phone number."],
        ["Drop them off", "They come printed, trimmed and bundled the way the post office wants. We walk you through the rest."],
      ],
    },
    choose: {
      title: "EDDM or a mailing list?",
      body: "EDDM sends your card to everyone on the route, whether they're a good fit or not. In return, there's no list to buy and no addresses to print. That makes it a good fit for businesses that sell to almost every household: food, home services, lawn care, dental.\n\nA mailing list targets exactly who you choose, like homeowners, a certain age, or your past customers. Each card costs more to address, but none go to the wrong house.\n\nWhichever you choose, mail more than once. People who need a new roof or a new dentist this month aren't the same people who needed one last month. Showing up again keeps your name in front of them when they're ready.",
      rows: [
        ["You sell to almost every house", "Every door"],
        ["You sell to a certain kind of house", "[A mailing list](/postcards)"],
        ["You want one exact street", "[Door hangers](/door-hangers)"],
        ["You sell to businesses", "A list"],
      ],
    },
    sections: [
      {
        heading: "How Every Door Direct Mail works",
        body: "EDDM is a USPS program. Every mail route has a carrier, and the carrier visits every address on it. With EDDM, you pick the routes and the carrier delivers your postcard to every home on them. You don't need anyone's name or address.\n\nThe post office has an online map that shows each route, how many homes are on it, and general info about the area, like age and household income ranges. You can usually choose homes only or include businesses too.\n\nEDDM pieces have their own rules for size and postage. USPS sets the postage rate and size rules, and we'll keep your piece within them. We get the cards printed, trimmed and bundled the way the post office wants them, and we'll walk you through the drop-off.",
      },
      {
        heading: "Picking carrier routes in Columbus and Central Ohio",
        body: "Start with where your customers already are. A roofer might pick the routes around last month's jobs. A pizza shop might pick every route within its delivery area. A dentist might pick the neighborhoods closest to the office.\n\nRoutes follow ZIP codes, but they don't line up with subdivision names or city limits. A route in Hilliard or Westerville can cover a few streets or a big chunk of a neighborhood. Look at the map before you decide, and skip routes that are mostly businesses if you sell to homeowners.\n\nIf you're not sure where to start, send us your address, your service area and who your best customers are. We'll help you sort the routes before anything prints.",
      },
    ],
    send: ["ZIP codes or streets", "The offer", "About how many homes", "When you want it to land"],
    faqs: [
      {
        q: "What is EDDM?",
        a: "EDDM stands for Every Door Direct Mail. It's a USPS program that delivers your mail piece to every address on the carrier routes you pick. You don't need a mailing list.",
      },
      {
        q: "How much does EDDM printing cost?",
        a: "Standard 4 x 6 postcards start at $55 for 500, but EDDM pieces have to be larger than that, so they cost more to print. Postage is separate and set by USPS. Tell us how many homes you want to reach and we'll quote it within 24 hours.",
      },
      {
        q: "Can you pick specific neighborhoods?",
        a: "You pick by carrier route. Routes cover groups of streets inside a ZIP code, so they won't match a subdivision exactly. The USPS map shows where each route runs.",
      },
      {
        q: "What size are EDDM postcards?",
        a: "EDDM pieces have to be bigger than a regular postcard. USPS sets the postage rate and size rules, and we'll keep your piece within them.",
      },
      {
        q: "Who takes the postcards to the post office?",
        a: "We get them printed, trimmed and bundled the way the post office wants them. Then we'll walk you through the drop-off so it goes smoothly.",
      },
      {
        q: "Do you design EDDM postcards?",
        a: "Yes. A big headline, one offer and your phone number in plain sight. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "Put [yard signs](/yard-signs-and-signage) in the same neighborhoods and people see your name twice.",
    related: ["postcards", "door-hangers", "flyers-and-brochures", "business-printing"],
    industries: ["roofing", "lawn-care-landscaping", "food-and-beverage", "real-estate"],
  },
  {
    slug: "flyers-and-brochures",
    group: "print",
    navLabel: "Flyers and brochures",
    blurb: "Flyers, sell sheets, tri-fold and bi-fold brochures and rack cards.",
    metaTitle: "Flyer and Brochure Printing in Columbus, Ohio, From $119",
    metaDescription: "Flyer and brochure printing in Columbus, Ohio: flyers, sell sheets, tri-fold and bi-fold brochures and rack cards. 500 flyers from $119. Free quote in 24 hours.",
    h1: "Flyers and brochures for Columbus businesses",
    lede: "Who gets it, and what do they have to know? One thing is a flyer. The whole story is a brochure.",
    layout: "mailer",
    hero: {
      src: "/assets/brochures-flyers-layou.jpg",
      alt: "Folded brochures, booklets and cards printed with a red Ohio-shaped Buckeye logo",
    },
    prices: ["flyers"],
    optionsTitle: "Pick a format",
    options: [
      {
        name: "Tri-fold brochures",
        detail: "Three panels that walk people through what you do. Fits a rack and a standard envelope.",
        image: {
          src: "/assets/trifold-brochure-sample.png",
          alt: "A tri-fold brochure standing open to show three panels",
        },
      },
      {
        name: "Flyers",
        detail: "8.5 x 11 and other sizes, full color on one or both sides. Good for handouts, events and bulletin boards.",
      },
      {
        name: "Sell sheets",
        detail: "A one-page summary of a product or service, built for sales calls and leave-behinds.",
      },
      {
        name: "Bi-fold brochures",
        detail: "Folded once into four pages. A clean format for a menu of services or a short company overview.",
      },
      {
        name: "Z-fold and gate-fold brochures",
        detail: "Z-folds open like an accordion. Gate-folds open from the middle for a big reveal inside.",
      },
      {
        name: "Folder and mailer inserts",
        detail: "Single sheets sized to slip into a presentation folder or an envelope.",
      },
      {
        name: "Rack cards",
        detail: "Tall, narrow cards for a counter or a lobby rack.",
        href: "/rack-cards",
      },
    ],
    how: {
      title: "Who gets it, and when",
      steps: [
        ["At the estimate", "A sell sheet, left on the kitchen table."],
        ["At the front desk", "A tri-fold in the rack, for people who are waiting."],
        ["At the event", "A flyer with a date, a place and a phone number."],
      ],
    },
    choose: {
      title: "Tri-fold or bi-fold: picking a brochure fold",
      body: "A tri-fold is a letter-size sheet folded into three panels. It fits in a standard envelope and a brochure rack, and it walks people through your content in order: cover, the inside spread, then the back panel with your contact info. It's the safe pick for most businesses.\n\nA bi-fold is folded once in the middle. It gives you bigger panels, which works well for photos, a service menu or a price list.\n\nZ-folds and gate-folds are for when you want a bigger reveal. If you're not sure, tell us what goes inside and we'll suggest a fold before you write a word.",
      rows: [
        ["One event, one offer", "A flyer"],
        ["One product, for a buyer", "A sell sheet"],
        ["Several services", "A tri-fold"],
        ["Big photos or a price list", "A bi-fold"],
      ],
    },
    sections: [
      {
        heading: "Flyer, sell sheet or brochure?",
        body: "A flyer announces one thing: an event, a sale, a new service. It's quick to read and cheap to print, so you can hand out a lot of them. 500 full-color 8.5 x 11 flyers start at $119.\n\nA sell sheet is a flyer with a sales job. It sums up one product or service with the key details, a few reasons to buy and how to order. Contractors, distributors and manufacturers leave them behind after a meeting.\n\nA brochure tells the bigger story. The folds give you panels to cover several services, show photos and answer common questions. Use a brochure when someone needs to understand your whole business before they call you.",
      },
      {
        heading: "Paper that matches how it gets used",
        body: "Flyers handed out at events are usually on 100lb gloss text. It's sturdy enough to hold without flopping and makes color look sharp. Lighter paper costs less and works for big runs that get tossed fast.\n\nBrochures fold better on text weight paper. Rack cards and sell sheets that sit on a counter for weeks do better on heavier cover stock.\n\nPick matte when there's a lot of reading, or when someone might write on it. Pick gloss when photos sell the product. We work with businesses all over Columbus and Central Ohio, and the right paper is part of every quote.",
      },
    ],
    send: ["Your words, even rough", "Photos and logo", "How people will get it", "About how many"],
    faqs: [
      {
        q: "How much does flyer printing cost?",
        a: "500 full-color flyers, 8.5 x 11 on 100lb gloss and printed on both sides, start at $119. Size, paper, folding and quantity change the price. Brochures cost a little more because of the folding.",
      },
      {
        q: "What size is a tri-fold brochure?",
        a: "Most tri-folds start as an 8.5 x 11 sheet folded into three panels. That size fits a standard envelope and a brochure rack. Bigger sheets work too if you have more to say.",
      },
      {
        q: "What paper is best for brochures?",
        a: "Gloss text paper is the common pick. It folds cleanly and makes photos look good. Matte reads easier when there's a lot of text.",
      },
      {
        q: "What's a sell sheet?",
        a: "A one-page piece that sums up one product or service for a buyer. It covers what it is, why it's better and how to order. Sales reps leave it behind after a meeting.",
      },
      {
        q: "Do you design flyers and brochures?",
        a: "Yes. Send your logo, your photos and what you want it to say, and we'll lay it out with a proof for you to approve. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "Leaving a packet behind? See [presentation folders](/presentation-folders). Thicker books are on [catalogs and booklets](/catalogs-and-booklets).",
    related: ["postcards", "rack-cards", "presentation-folders", "catalogs-and-booklets"],
    industries: ["real-estate", "food-and-beverage", "medical-specialty", "construction"],
  },
  {
    slug: "rack-cards",
    group: "print",
    navLabel: "Rack cards and counter cards",
    blurb: "Tall rack cards and counter cards for lobbies, front desks and visitor racks.",
    metaTitle: "Rack Card and Counter Card Printing in Columbus, Ohio",
    metaDescription: "Rack card printing for Columbus hotels, offices, shops and attractions. 4 x 9 cards on heavy stock for display racks and front counters. Free quote in 24 hours.",
    h1: "Rack cards and counter cards in Columbus",
    lede: "For the spot where people wait. 4 x 9, stiff, printed on both sides.",
    layout: "paper",
    hero: {
      src: "/assets/rack-cards-hero.jpg",
      alt: "Clear acrylic rack on a lobby counter holding four tall printed rack cards",
    },
    optionsTitle: "Pick a card",
    options: [
      {
        name: "Standard rack cards",
        detail: "4 x 9 on heavy cover stock, full color on both sides. Fits most brochure racks.",
        image: {
          src: "/assets/rack-opt-standard.jpg",
          alt: "Fanned stack of tall printed rack cards on a wood table, one standing upright",
        },
      },
      {
        name: "Counter cards",
        detail: "Folded tent cards that stand on a counter, a register or a check-in table.",
        image: {
          src: "/assets/rack-opt-counter.jpg",
          alt: "Folded tent card on a cafe counter next to a card reader",
        },
      },
      {
        name: "Service and price cards",
        detail: "Your services or a price list on one card for the front desk.",
        image: {
          src: "/assets/rack-opt-price.jpg",
          alt: "Printed service and price list card on a front desk beside a pen and appointment book",
        },
      },
      {
        name: "Offer and coupon cards",
        detail: "An offer or a code on the back, so you can tell which cards brought people in.",
        image: {
          src: "/assets/rack-opt-coupon.jpg",
          alt: "Printed coupon card offering 15 percent off with a promo code at the bottom",
        },
      },
      {
        name: "Tourism and attraction cards",
        detail: "For hotels, visitor centers and attractions that keep racks full of local brochures.",
        image: {
          src: "/assets/rack-opt-tourism.jpg",
          alt: "Wall rack filled with tourism rack cards showing landscapes and local sights",
        },
      },
      {
        name: "Event and program cards",
        detail: "Schedules, maps and sponsor lists for events, tournaments and church programs.",
        image: {
          src: "/assets/rack-opt-event.jpg",
          alt: "Printed event schedule, map and sponsor cards on a check-in table",
        },
      },
    ],
    how: {
      title: "What goes where on the card",
      steps: [
        ["Top third", "Your name and a short headline. In a rack, it's all people see."],
        ["The middle", "One picture or one service."],
        ["The back", "Hours, a map, an offer or a QR code."],
      ],
    },
    choose: {
      title: "Rack card or brochure?",
      body: "A rack card is one flat card printed on both sides. There's no folding, so it's quick to print and quick to read.\n\nA tri-fold brochure gives you six panels for photos, a full service list and answers to common questions. Folded, it fits the same racks.\n\nStart with a rack card when the message is short. Move to a brochure when people need the whole story before they call. Our flyers and brochures page covers the folds.",
      rows: [
        ["One service or one offer", "A rack card"],
        ["The full story", "[A tri-fold](/flyers-and-brochures)"],
        ["It stands on the counter by itself", "A folded counter card"],
        ["Several services", "One card for each"],
      ],
    },
    sections: [
      {
        heading: "Why a rack card works at the counter",
        body: "People pick up a rack card while they wait: at the front desk, in a hotel lobby, at the register. It's small enough to slip in a pocket or a purse, and sturdy enough to survive the trip home.\n\nGive each card one subject. One service, one attraction, one offer. A card that tries to cover everything ends up saying nothing clearly.\n\nIf you have several services, print a card for each one and fill a small rack on your counter. People take the card that matches their problem.",
        image: {
          src: "/assets/rack-cards-counter-display.jpg",
          alt: "Three printed rack cards in a clear counter rack beside a folded tent card at a front desk",
        },
      },
      {
        heading: "What to put on each side",
        body: "In a rack, people only see the top of the card. Put your name and a short headline in the top third, big enough to read from a step away.\n\nUse the back for the details: services, hours, a map, an offer or a QR code that opens your booking page. A code or offer that only appears on the card tells you whether the cards are working.\n\nSend your logo and what each card needs to say. We'll lay them out, and you approve a proof before anything prints.",
        image: {
          src: "/assets/rack-cards-front-back.jpg",
          alt: "Front and back of a printed rack card side by side, with a headline on the front and a map and QR code on the back",
        },
      },
    ],
    send: ["Where the cards will sit", "What each card says", "Photos and logo", "How many of each"],
    faqs: [
      {
        q: "What size is a rack card?",
        a: "4 x 9 inches is the standard. It fits the slots in most brochure racks and counter displays.",
      },
      {
        q: "How much do rack cards cost?",
        a: "It depends on the quantity, the paper and the finish. Tell us how many you need and we'll quote it within 24 hours. Reorders cost less once your file is set up.",
      },
      {
        q: "What paper is best for rack cards?",
        a: "Heavy cover stock, so the card stands up in a rack and doesn't flop in someone's hand. Gloss makes photos pop. Matte is easier to write on.",
      },
      {
        q: "Do you design rack cards?",
        a: "Yes. Send your logo, photos and what you want each card to say, and you'll get a proof to approve. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "For tables, see [menus and table tents](/menus-and-table-tents).",
    related: ["flyers-and-brochures", "postcards", "menus-and-table-tents", "business-cards-printing"],
    industries: ["dental", "medical-specialty", "food-and-beverage", "real-estate"],
  },
  {
    slug: "door-hangers",
    group: "print",
    navLabel: "Door hangers",
    blurb: "Door hangers with tear-off cards for roofers, lawn crews and restaurants.",
    metaTitle: "Door Hanger Printing in Columbus, Ohio, 500 From $179",
    metaDescription: "Door hanger printing in Columbus, Ohio for roofers, lawn care and restaurants. 500 full-color door hangers from $179. Proof first. Free quote in 24 hours.",
    h1: "Door hangers for the Columbus streets you already work",
    lede: "Your crew is on the street anyway. Hang one on every knob on the block. 500 start at $179, hole and slit included.",
    layout: "mailer",
    hero: {
      src: "/photos/roofing-door-hanger-knock.jpg",
      alt: "Front and back of a sample red roofing door hanger with a knock knock headline and a services list",
    },
    prices: ["door-hangers"],
    optionsTitle: "Pick a hanger",
    options: [
      {
        name: "Neighbor notice door hangers",
        detail: "Let the neighbors know you're working next door, and leave your number while you're there.",
      },
      {
        name: "Sorry we missed you hangers",
        detail: "For estimates, service calls and deliveries when nobody answers the door.",
      },
      {
        name: "Door hangers with tear-off cards",
        detail: "A perforated coupon or business card at the bottom that people can keep.",
      },
      {
        name: "Lawn care and seasonal service hangers",
        detail: "Spring cleanup, aeration, gutter cleaning or snow removal, timed to the season.",
      },
      {
        name: "Restaurant menu door hangers",
        detail: "A takeout menu or delivery coupon for the homes around your kitchen.",
      },
      {
        name: "Writable door hangers",
        detail: "A matte or uncoated area for a handwritten note, a quote or a service date.",
      },
      {
        name: "Standard door hangers",
        detail: "4.25 x 11 on 14pt stock, full color on both sides, with the hole and slit for the knob.",
      },
    ],
    how: {
      title: "When to hang them",
      steps: [
        ["The morning the job starts", "\"We're working next door.\" Leave your number while the truck is out front."],
        ["While the crew is there", "Do both sides of the street and the block behind."],
        ["Before you leave town", "Leftovers go out with estimates and service calls."],
      ],
      where: "Front door knobs and handles only. Mailboxes are for the mail, by federal law. Respect no-soliciting signs.",
    },
    choose: {
      title: "Door hangers or postcards?",
      body: "Door hangers are delivered by hand, so there's no postage. You pick the exact streets, even the exact houses, and your crew can drop them on the way to a job. They hang at eye level on the front door, where people have to touch them to get inside.\n\nPostcards go through the mail, so nobody has to walk the street. They reach more homes with less effort, but you pay postage on every card.\n\n500 door hangers start at $179. 500 postcards start at $55, plus postage. Plenty of Columbus businesses use both: postcards to cover a wide area, and door hangers for the streets around a current job.",
      rows: [
        ["The streets around one job", "Door hangers"],
        ["A whole ZIP code", "[Postcards to every door](/eddm-postcards)"],
        ["You want them to keep it", "Add a tear-off card"],
        ["You fill in the date or a price", "A spot you can write on"],
      ],
    },
    sections: [
      {
        heading: "The neighbor door hanger for roofers and contractors",
        body: "When your crew is on a roof, every neighbor on the street sees the truck and hears the work. That's the best time to introduce yourself.\n\nA neighbor door hanger says you're working on a house nearby and gives people your number. Some contractors offer a free inspection while the crew is already on the street. Leave room on the hanger to write the address of the job or a short note.\n\nAdd a tear-off card at the bottom. The hanger goes in the recycling, but the card goes on the fridge or in a junk drawer, and that's where people look when they need you.",
      },
      {
        heading: "How to hand out door hangers the right way",
        body: "Hang them on the knob or the handle of the front door. Never put them in a mailbox. Federal law reserves the mailbox for postage-paid mail.\n\nRespect no-soliciting signs, and check your city's rules before a big drop. Some communities in Central Ohio have their own rules about leaving materials at the door. A quick call to the city or township office saves headaches.\n\nPlan the route before you print. Count the homes on the streets you want, add a few extra, and order that number. Leftovers make good leave-behinds for estimates and service calls.",
      },
    ],
    send: ["About how many doors", "The offer", "When your crew goes out", "Your logo and phone"],
    faqs: [
      {
        q: "How much do door hangers cost?",
        a: "500 full-color door hangers, 4.25 x 11 on 14pt stock with the hole and slit, start at $179. Tear-off cards, special finishes and bigger quantities change the price.",
      },
      {
        q: "What size is a standard door hanger?",
        a: "4.25 x 11 is the common size. It's big enough for a headline, a photo, a list of services and a tear-off card at the bottom.",
      },
      {
        q: "Can door hangers have a tear-off coupon?",
        a: "Yes. A perforated card at the bottom can be a coupon, an appointment card or a mini business card. People keep the card after the hanger is gone.",
      },
      {
        q: "Can door hangers go in mailboxes?",
        a: "No. Federal law reserves the mailbox for postage-paid mail. Hang them on the front door knob or handle instead.",
      },
      {
        q: "Do you design door hangers?",
        a: "Yes. Send your logo, your offer and your phone number, and we'll lay it out with a proof to approve. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "Put a [yard sign](/yard-signs-and-signage) at the job the same morning.",
    related: ["postcards", "eddm-postcards", "yard-signs-and-signage", "business-cards-printing"],
    industries: ["roofing", "lawn-care-landscaping", "food-and-beverage", "real-estate"],
  },
  {
    slug: "letterhead-and-envelopes",
    group: "print",
    navLabel: "Letterhead and envelopes",
    blurb: "Letterhead, envelopes and notepads that match your card.",
    metaTitle: "Letterhead and Envelope Printing in Columbus, Ohio",
    metaDescription: "Letterhead, envelopes and notepads for Columbus, Ohio offices, matched to your business cards and made to run through your printer. Quote in 24 hours.",
    h1: "Letterhead and envelopes for Columbus offices",
    lede: "For the letter that has to look like it came from a real company. It runs through the printer you have.",
    layout: "paper",
    hero: {
      src: "/assets/gallery/custom-design-envelope.jpg",
      alt: "White business envelopes with a red bakery logo in the corner, one open to show a solid red inside",
    },
    optionsTitle: "Pick the pieces",
    options: [
      {
        name: "Letterhead",
        detail: "8.5 x 11 with your logo, address and contact info. Made to run through your office printer.",
      },
      {
        name: "#10 business envelopes",
        detail: "The standard business envelope, printed with your logo and return address.",
      },
      {
        name: "Window envelopes",
        detail: "For invoices and statements, so the address on the letter shows through.",
      },
      {
        name: "Large catalog envelopes",
        detail: "9 x 12 envelopes for contracts, proposals and anything that shouldn't be folded.",
      },
      {
        name: "Custom notepads",
        detail: "Logo notepads in memo and letter sizes for the office, client gifts and trade shows.",
      },
      {
        name: "Note cards and envelopes",
        detail: "Folded or flat cards for thank-you notes and short letters to clients.",
      },
      {
        name: "Carbonless forms",
        detail: "2, 3 and 4 part work orders, estimates and invoices.",
        href: "/carbonless-forms",
      },
    ],
    how: {
      title: "Match what you have",
      steps: [
        ["Send us the old letterhead", "A scan or a photo is fine."],
        ["Tell us your printer", "We pick a paper that feeds through it clean."],
        ["Approve the set", "Letterhead, envelope and card, side by side."],
      ],
    },
    choose: {
      title: "Which envelope?",
      rows: [
        ["Letters", "#10"],
        ["Invoices and statements", "Window envelopes"],
        ["Contracts you don't want folded", "9 x 12"],
        ["Thank-you notes", "Note cards with a matching envelope"],
      ],
    },
    sections: [
      {
        heading: "Will printed letterhead work in an office printer?",
        body: "Yes, when the paper is right. Most letterhead is printed in color ahead of time, then your letters print on top in your office laser or inkjet printer. The logo and footer are already there, and you type the letter as usual.\n\nTell us what printer you use. We'll pick a paper that feeds through it cleanly and leave enough margin for your printer to work around the design.\n\nKeep the design simple. Logo at the top, contact info at the top or bottom, and plenty of white space. A letter that's hard to read because of the letterhead defeats the purpose.",
      },
      {
        heading: "Order your stationery as a set",
        body: "Letterhead, envelopes, cards and notepads should look like they came from the same company. Ordered at different times from different places, the colors drift and the logo changes size.\n\nOrder them together and we set up every piece from one design. It all stays on file for next time.",
      },
    ],
    send: [
      "Your old letterhead or your card",
      "The make of your office printer",
      "Address and phone, spelled right",
      "How many you mail in a month",
    ],
    faqs: [
      {
        q: "How much does letterhead cost?",
        a: "It depends on the paper, the quantity and how many colors print. Matching business cards start at $29 for 500. Send us what you need and we'll quote the whole set within 24 hours.",
      },
      {
        q: "What paper is best for letterhead?",
        a: "A smooth, bright white paper that runs well through office printers is the right call for most businesses. Law and financial offices sometimes prefer a heavier or textured paper. We'll match it to your printer.",
      },
      {
        q: "Do you print custom notepads with a logo?",
        a: "Yes. Logo notepads come in memo and letter sizes with a backing board. They're handy at the front desk and make good client gifts.",
      },
      {
        q: "Do you design letterhead and envelopes?",
        a: "Yes. We'll build them from your logo and your business card so the whole set matches. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "For the packet you hand over at a meeting, see [presentation folders](/presentation-folders).",
    related: ["business-cards-printing", "presentation-folders", "business-printing", "full-rebrand-kits"],
    industries: ["dental", "medical-specialty", "construction", "real-estate"],
  },
  {
    slug: "greeting-cards",
    group: "print",
    navLabel: "Greeting and holiday cards",
    blurb: "Custom holiday, thank-you and greeting cards with your logo, plus envelopes.",
    metaTitle: "Business Holiday Cards and Thank-You Cards, Columbus",
    metaDescription: "Custom business holiday cards, thank-you cards and greeting cards in Columbus, Ohio. Folded cards with your logo, a writable inside and envelopes. Free quote.",
    h1: "Business holiday cards and thank-you cards in Columbus",
    lede: "A card people keep on the desk. Runs start at 25, with an inside you can sign.",
    layout: "mailer",
    hero: {
      src: "/assets/holiday-greeting-cards-envelopes.jpg",
      alt: "Folded cream holiday cards with pine branch and red berry corners, white envelopes and a fountain pen on a wood desk",
    },
    optionsTitle: "Pick the occasion",
    options: [
      {
        name: "Business holiday cards",
        detail: "Your logo and a holiday message for customers, vendors and the people who send you work.",
      },
      {
        name: "Thank-you cards",
        detail: "For referrals, big jobs and repeat customers. Keep a box at the front desk and send them all year.",
      },
      {
        name: "Greeting cards for any occasion",
        detail: "Birthdays, anniversaries, new customers and sympathy cards with your name on the back.",
      },
      {
        name: "Invitations and announcements",
        detail: "Open houses, grand openings, customer events and new location or new partner announcements.",
      },
      {
        name: "Writable cards",
        detail: "Glossy on the outside and uncoated on the inside, so a pen writes clean and the ink doesn't smear.",
      },
      {
        name: "Foil, kraft and pearl cards",
        detail: "Raised metallic foil, brown kraft paper, pearl paper or spot gloss when you want the card to feel special.",
      },
    ],
    how: {
      title: "Who gets one, and when",
      steps: [
        ["After a referral", "A thank-you, in your own handwriting."],
        ["After a big job", "The customer, and the vendor who came through."],
        ["In the fall", "Order holiday cards early, so you have time to sign them."],
      ],
    },
    choose: {
      title: "Sizes, paper and envelopes",
      body: "The common folded sizes are 5 x 7, 5.5 x 8.5 and 4.25 x 5.5. The 5 x 7 is the classic holiday card size. Runs start at 25 cards, so a short list of key customers is fine.\n\nMost people pick a glossy outside with an uncoated, writable inside. Photos look sharp on the front, and you can sign the inside with any pen. For something richer, go with raised foil, kraft or pearl paper.\n\nCards come scored and flat, so they fold clean. White envelopes come with them if you want. Printed envelopes with your return address are on our letterhead and envelopes page.",
      rows: [
        ["You sign them by hand", "Glossy outside, uncoated inside"],
        ["The classic size", "5 x 7 folded"],
        ["It should feel special", "Raised foil, kraft or pearl"],
        ["A short list", "25 is enough"],
      ],
    },
    sections: [
      {
        heading: "Why a printed card still works",
        body: "A holiday email lands in a crowded inbox. A card comes in the mail, gets opened, and often sits on a desk or a shelf for a few weeks with your name on it.\n\nA thank-you card after a referral works the same way. A short note in your own handwriting tells the person you noticed what they did for you.",
      },
      {
        heading: "What to put on a business holiday card",
        body: "Keep it simple. A clean front, your logo small on the back, and a short message inside. Leave room for a signature and a line or two in your own hand.\n\nSkip the sales pitch. A holiday card that turns into an ad feels cheap. Save the offer for a postcard.\n\nSend us your logo and the message you want. We'll lay it out, and you approve a proof before anything prints. Order early so you have time to sign and mail them before the holidays.",
      },
    ],
    send: ["How many people are on the list", "The occasion", "Your logo or a photo", "With envelopes or without"],
    faqs: [
      {
        q: "What size are business holiday cards?",
        a: "5 x 7 folded is the most common. 5.5 x 8.5 and 4.25 x 5.5 folded are the other standard sizes, and each one has an envelope that fits.",
      },
      {
        q: "What's the smallest holiday card order?",
        a: "Runs start at 25 cards. Most businesses order enough for their customer and vendor list plus a few extra for the front desk.",
      },
      {
        q: "Do the cards come with envelopes?",
        a: "Yes, plain white envelopes are available in the matching size. If you want your return address printed on them, we can print envelopes too.",
      },
      {
        q: "Can you write inside the cards?",
        a: "Yes. Pick a writable card. The outside is glossy and the inside is uncoated, so any pen works and nothing smears.",
      },
      {
        q: "How much do custom holiday cards cost?",
        a: "It depends on the size, the paper and how many you need. Tell us the count and we'll quote it within 24 hours.",
      },
      {
        q: "Do you design holiday cards?",
        a: "Yes. Send your logo and the message you want, and you'll get a proof to approve. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "Sending a gift with it? See [promotional products](/promotional-products).",
    related: ["postcards", "letterhead-and-envelopes", "business-cards-printing", "promotional-products"],
    industries: ["dental", "medical-specialty", "real-estate", "construction"],
  },
  {
    slug: "plastic-cards",
    group: "print",
    navLabel: "Plastic gift and loyalty cards",
    blurb: "Plastic gift cards, loyalty cards and membership cards, plus paper gift certificates.",
    metaTitle: "Plastic Gift Cards and Loyalty Cards, Columbus, Ohio",
    metaDescription: "Custom plastic gift cards, loyalty cards and membership cards in Columbus, Ohio. White, frosted or clear plastic that won't tear or soak through. Free quote.",
    h1: "Plastic gift cards and loyalty cards for Columbus shops",
    lede: "Printed plastic that lives in a wallet. Tell us what the card has to do, and what system reads it.",
    layout: "paper",
    hero: {
      src: "/assets/plastic-gift-cards-counter.jpg",
      alt: "Fanned stack of glossy plastic gift cards with a red and cream wave design on a cafe counter beside a card reader",
    },
    optionsTitle: "Pick what the card does",
    options: [
      {
        name: "Plastic gift cards",
        detail: "Your logo on the front and the value on the back. Sell them at the counter and online all year.",
      },
      {
        name: "Loyalty and punch cards",
        detail: "Buy 9, get the 10th free. Plastic survives months in a wallet where paper falls apart.",
        image: {
          src: "/assets/plastic-loyalty-membership-cards.jpg",
          alt: "White and frosted plastic loyalty cards with a red band on a dark wood table",
        },
      },
      {
        name: "Membership cards",
        detail: "For gyms, clubs, spas and members-only programs. Add a name line or a member number.",
      },
      {
        name: "Plastic business cards",
        detail: "White, frosted or clear plastic for a card people notice when they pull it out.",
      },
      {
        name: "Paper gift certificates",
        detail: "Heavy card stock, numbered in order, so you know which ones were sold and redeemed.",
      },
      {
        name: "Paper punch cards",
        detail: "Loyalty cards on heavy card stock when you'd rather spend less per card and reprint more often.",
      },
    ],
    how: {
      title: "Before you order",
      steps: [
        ["Check your register", "Ask if it needs a stripe or a barcode. Ours are printed plastic."],
        ["Pick the values", "Or leave a line to write one in."],
        ["Put them by the register", "And a sign by the door before the holidays."],
      ],
    },
    choose: {
      title: "White, frosted or clear plastic",
      body: "White plastic is the standard, and it prints color the way paper does. Frosted plastic lets some light through. Clear plastic shows whatever is behind it, so the design has to be planned around the see-through parts.\n\nThe standard credit card size is 2.125 x 3.375, the same as the cards already in someone's wallet. Business card size and a few other sizes are available too. Rounded corners are an option, and they look more like a bank card.\n\nPlastic is waterproof and won't tear, so the card still looks good after months in a wallet.",
      rows: [
        ["You want it to look like a bank card", "White, rounded corners"],
        ["You want people to look twice", "Frosted or clear"],
        ["You want to spend less", "Paper certificates"],
        ["You need to track what's out there", "Number them in order"],
      ],
    },
    sections: [
      {
        heading: "Gift cards bring the money in before the visit",
        body: "A gift card is a sale today and a new customer later. Someone buys it for a friend, and the friend walks in for the first time with the bill already paid.\n\nThe holidays are the big season. Have cards at the register by Thanksgiving, put a sign by the door, and tell your regulars they're for sale.\n\nPlastic looks like a real gift. A paper certificate in an envelope works too, and it costs less. We print both.",
      },
      {
        heading: "Tracking what you sold",
        body: "Paper gift certificates can be numbered in order. Write the number in a log when you sell one and cross it off when it comes back. That's the simplest way to know what's still out there.\n\nIf your register system needs a magnetic stripe or a barcode on the card, tell us which system you use before we print. The cards we print are printed plastic, and some systems need more than that.\n\nSend your logo and the values you sell. We'll lay out the card, and you approve a proof before anything prints.",
      },
    ],
    send: [
      "Gift, loyalty or member card",
      "The name of your register system",
      "Your logo",
      "How many. Runs start at 100",
    ],
    faqs: [
      {
        q: "What size are plastic gift cards?",
        a: "The standard is 2.125 x 3.375, the same size as a credit card. Business card size and a few other sizes are available too.",
      },
      {
        q: "Do your plastic cards have a magnetic stripe?",
        a: "No, they're printed plastic. If your register needs a stripe or a barcode, tell us the system you use and we'll check what it takes.",
      },
      {
        q: "Plastic cards or paper gift certificates?",
        a: "Plastic looks like a real gift card and lasts in a wallet. Paper certificates cost less and can be numbered in order for tracking. Plenty of businesses do both.",
      },
      {
        q: "What's the smallest plastic card order?",
        a: "Runs start at 100 cards. Reorders cost less once your file is set up.",
      },
      {
        q: "How much do plastic gift cards cost?",
        a: "It depends on the quantity, the plastic and whether you print one or both sides. Tell us how many you need and we'll send a quote.",
      },
      {
        q: "Do you design gift cards?",
        a: "Yes. Send your logo and the values you sell, and you'll get a proof to approve. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "A sign on the counter helps them sell. See [counter cards](/rack-cards).",
    related: ["business-cards-printing", "rack-cards", "menus-and-table-tents", "custom-labels"],
    industries: ["food-and-beverage"],
  },
  {
    slug: "raffle-and-event-tickets",
    group: "print",
    navLabel: "Raffle and event tickets",
    blurb: "Numbered raffle tickets, event tickets and drink tickets with tear-off stubs.",
    metaTitle: "Raffle Tickets and Event Tickets in Columbus, Ohio",
    metaDescription: "Custom raffle tickets, event tickets and drink tickets in Columbus, Ohio. Full color, numbered in order, with perforated tear-off stubs. Free quote.",
    h1: "Raffle tickets and event tickets, numbered in Columbus",
    lede: "Numbered in order, with a stub that tears off clean. Tell us the date and what number to start on.",
    layout: "paper",
    hero: {
      src: "/assets/raffle-tickets-numbered-stubs.jpg",
      alt: "Strip of numbered raffle tickets with perforated stubs on a table, torn stubs in a glass jar at an outdoor fundraiser",
    },
    optionsTitle: "Pick a ticket",
    options: [
      {
        name: "Raffle tickets",
        detail: "A numbered ticket and a matching stub. The buyer keeps one half, and the other goes in the drum.",
      },
      {
        name: "Drink and food tickets",
        detail: "Hand them out at the door, then trade one for a beer or a plate. Easy to count at the end of the night.",
      },
      {
        name: "Event and admission tickets",
        detail: "Concerts, galas, dinners and shows. Your event name, date, seat or table and a number on each one.",
      },
      {
        name: "VIP and backstage passes",
        detail: "A different color or design so the door staff can spot them from a step away.",
      },
      {
        name: "Ticket and coupon combos",
        detail: "A ticket with a sponsor coupon on the back, so the people who paid for the event get something back.",
      },
      {
        name: "Door prize and 50/50 tickets",
        detail: "Simple numbered tickets for drawings, door prizes and 50/50 raffles.",
      },
    ],
    how: {
      title: "What goes on each half",
      steps: [
        ["The buyer's half", "The event, the drawing date and the number."],
        ["The stub", "The same number, with lines for a name and a phone."],
        ["The back", "A sponsor's logo or a coupon."],
      ],
    },
    choose: {
      title: "Which ticket do you need?",
      rows: [
        ["Selling chances", "A numbered ticket with a stub"],
        ["Pouring drinks", "A different color for each kind"],
        ["Checking people in", "Name, date and seat or table"],
        ["Paying back a sponsor", "A coupon on the back"],
      ],
    },
    sections: [
      {
        heading: "Why print raffle tickets instead of buying a roll",
        body: "A roll of generic tickets works. Printed tickets do more. Your event name, the prize, the date of the drawing and your sponsors' logos are all on the ticket, so people keep it and show it around.\n\nNumbering in order makes the count easy. You know how many you sold, and the numbers in the drum match the stubs people are holding.\n\nPrinted on heavy stock, the tickets don't tear in a pocket or blow off the table.",
      },
      {
        heading: "What goes on a raffle ticket",
        body: "The buyer's half needs the event, the drawing date and the ticket number. Add the prize if it helps sell tickets.\n\nThe stub needs the same number and blank lines for a name and a phone number. That's how you reach the winner if they've gone home.\n\nCheck your local rules before you sell. Raffles in Ohio have their own rules for who can hold one, so ask your organization first.",
      },
      {
        heading: "Drink tickets for events and breweries",
        body: "Drink tickets keep cash away from the tap. Sell them at the door, and the people pouring only take tickets. At the end of the night, count the tickets and you know what was poured.\n\nUse a different color for each event or each kind of drink. Put your logo on them, and people take a few home as a souvenir.",
      },
    ],
    send: [
      "The event and the date",
      "How many, and the first number",
      "Your logo and sponsor logos",
      "Stub or no stub",
    ],
    faqs: [
      {
        q: "Can the tickets be numbered?",
        a: "Yes. Each ticket gets its own number, printed in order, with the same number on the stub.",
      },
      {
        q: "Do the tickets have a tear-off stub?",
        a: "Yes. Tickets can be perforated so the stub tears off clean.",
      },
      {
        q: "Can you add sponsor logos?",
        a: "Yes. Put sponsors on the front or the back. It's a simple way to give the people who paid for the event something back.",
      },
      {
        q: "How many tickets should you order?",
        a: "Order what you expect to sell plus a few extra. Tell us your count and we'll quote it.",
      },
      {
        q: "How much do raffle tickets cost?",
        a: "It depends on the size, the quantity and the numbering. Tell us how many you need and we'll send a quote.",
      },
      {
        q: "Can you design the tickets?",
        a: "Yes. Send your event details and logo, and you'll get a proof to approve. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "Get the word out with [posters](/poster-printing) and [yard signs](/yard-signs-and-signage).",
    related: ["poster-printing", "banners-and-flags", "flyers-and-brochures", "promotional-products"],
    industries: ["food-and-beverage"],
  },
  {
    slug: "carbonless-forms",
    group: "print",
    navLabel: "Carbonless forms and work orders",
    blurb: "2, 3 and 4 part carbonless forms for invoices, estimates and work orders.",
    metaTitle: "Work Orders and Carbonless Forms in Columbus, Ohio",
    metaDescription: "Custom carbonless (NCR) form printing in Columbus, Ohio. 2, 3 and 4 part invoices, estimates and work orders, numbered in order, in sets or books. Free quote.",
    h1: "Work orders and carbonless forms, printed for Columbus trades",
    lede: "Send us a photo of the work order you use now. We rebuild it with your logo and send you a proof.",
    layout: "paper",
    art: "form",
    hero: {
      src: "/photos/roofing-carbonless-form.jpg",
      alt: "Three-part carbonless form in white, yellow and pink sheets fanned out",
    },
    optionsTitle: "Pick a form",
    options: [
      {
        name: "Work orders",
        detail: "The job, the materials and the sign-off, with a copy for the crew and a copy for billing.",
      },
      {
        name: "Invoices and receipts",
        detail: "Your logo, your terms and a copy for the customer, one for the office and one for the truck.",
      },
      {
        name: "Estimates and proposals",
        detail: "Write it up at the kitchen table, get a signature and leave a copy with the homeowner.",
      },
      {
        name: "Delivery tickets and bills of lading",
        detail: "Proof of delivery with a signature, and a copy for the driver to bring back.",
      },
      {
        name: "Inspection and checklist forms",
        detail: "Vehicle checks, safety walks and job site inspections with a copy for the file.",
      },
      {
        name: "Books and pads",
        detail: "Bound in books with a wrap-around cover, or glued in pads you tear sets from.",
      },
    ],
    how: {
      title: "From an old form to a new one",
      steps: [
        ["Take a picture", "Coffee stains are fine. We just need to read it."],
        ["Mark it up", "Cross out what nobody fills in. Add the line you always write by hand."],
        ["Approve the proof", "Then we print it, numbered in order if you want."],
      ],
    },
    choose: {
      title: "How many parts do you need?",
      rows: [
        ["You and the customer", "2 parts"],
        ["You, the customer and the office", "3 parts"],
        ["You, the customer, the office and the crew", "4 parts"],
        ["It rides around in the truck", "A bound book"],
      ],
    },
    sections: [
      {
        heading: "How carbonless forms work",
        body: "Carbonless forms, also called NCR forms, make copies without carbon paper. NCR stands for no carbon required. You write on the top sheet, and the writing shows up on the sheets underneath.\n\nA 2 part form makes one copy. A 3 part form makes two. A 4 part form makes three. Each part is a different color, usually white, yellow and pink, so everyone knows which copy is theirs.\n\nSets can be numbered in order. Numbers make it easy to find a job later and to see if a form went missing.",
      },
      {
        heading: "Sizes, books and pads",
        body: "The common sizes are 8.5 x 11, 8.5 x 14, 5.5 x 8.5 and 4.25 x 5.5. Half letter fits a clipboard in the truck. Letter size gives you room for line items. Custom sizes are available too.\n\nForms come as loose sets, glued pads or bound books with a wrap-around cover. Books hold up better in a truck.\n\nPrint the back of the form too if you need room for your terms, a warranty or a checklist.",
      },
      {
        heading: "Your forms are part of your brand",
        body: "The customer keeps the form. It's often the last thing they see from you, and it's what they pull out when a neighbor asks who did the work.\n\nPut your logo, phone number and website on it. Match the colors on your truck and your business cards. A clean, printed form looks like a company. A generic one from the office store looks like a guy.\n\nSend us the form you use now, even a photo of it. We'll rebuild it with your logo, and you approve a proof before anything prints.",
      },
    ],
    send: [
      "A photo of the form you use now",
      "Who keeps a copy",
      "The number to start on",
      "Loose sets, pads or books",
    ],
    faqs: [
      {
        q: "How many parts can a carbonless form have?",
        a: "2, 3 or 4 parts. Each part is a different color so everyone knows which copy is theirs.",
      },
      {
        q: "Can the forms be numbered?",
        a: "Yes. Each set gets its own number, printed in order, on every part.",
      },
      {
        q: "Do they come in books?",
        a: "Yes. Loose sets, glued pads or bound books with a wrap-around cover.",
      },
      {
        q: "What does NCR mean?",
        a: "No carbon required. The paper makes copies without carbon sheets, so writing on the top sheet shows up on the ones below.",
      },
      {
        q: "How much do carbonless forms cost?",
        a: "It depends on the size, the number of parts, the quantity and the binding. Tell us what you use now and we'll send a quote.",
      },
      {
        q: "Can you redo a form that's already in use?",
        a: "Yes. Send us a copy or a photo and we'll rebuild it with your logo. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "Need cards for the crew too? See [business cards](/business-cards-printing). For a sticker on every unit you service, see [service stickers](/custom-labels).",
    related: ["letterhead-and-envelopes", "business-cards-printing", "vehicle-lettering", "door-hangers"],
    industries: ["roofing", "construction", "lawn-care-landscaping", "fleet-and-logistics", "auto-dealers"],
  },
  {
    slug: "presentation-folders",
    group: "print",
    navLabel: "Presentation folders",
    blurb: "Pocket folders with business card slits for proposals and welcome packets.",
    metaTitle: "Presentation Folders with Pockets in Columbus, Ohio",
    metaDescription: "Presentation folders in Columbus, Ohio. Two-pocket folders with business card slits, foil, spot UV and soft-touch. Proof before print. Free quote in 24 hours.",
    h1: "Presentation folders for Columbus proposals and bids",
    lede: "Your estimate, your card and your references in one folder with your name on it.",
    layout: "paper",
    hero: {
      src: "/assets/business-cards-letterhead-stack.jpg",
      alt: "Stacks of white business cards printed with a red Ohio-shaped Buckeye Biz Hub logo",
    },
    optionsTitle: "Pick a folder",
    options: [
      {
        name: "Two-pocket folders",
        detail: "The standard 9 x 12 folder with two inside pockets. Letter-size paper fits with room to spare.",
      },
      {
        name: "Capacity folders",
        detail: "An expanding spine for thick proposals, onboarding kits and training packets.",
      },
      {
        name: "Single pocket folders",
        detail: "One pocket for a short proposal or a few handouts. Clean and simple.",
      },
      {
        name: "Legal size folders",
        detail: "Larger folders for legal-size documents and contracts.",
      },
      {
        name: "Business card slits",
        detail: "Slits cut into one or both pockets so your card stays with the paperwork.",
      },
      {
        name: "Foil and spot UV folders",
        detail: "Metallic foil or a clear gloss coat on your logo for a folder that catches the light.",
      },
      {
        name: "Soft-touch folders",
        detail: "A smooth, velvety coating people notice as soon as they pick it up.",
      },
    ],
    how: {
      title: "Fill it like this",
      steps: [
        ["Right pocket", "The proposal. It's what they came for."],
        ["Left pocket", "References, a sell sheet, your insurance."],
        ["The slit", "Your card, so it stays with the paperwork."],
      ],
    },
    choose: {
      title: "What are you handing over?",
      rows: [
        ["A few sheets", "One pocket"],
        ["A bid with photos and references", "Two pockets, 9 x 12"],
        ["A thick onboarding packet", "An expanding spine"],
        ["Contracts", "Legal size"],
      ],
    },
    sections: [
      {
        heading: "Folder styles, slits and finishes",
        body: "The standard is a 9 x 12 two-pocket folder. It holds letter-size paper with room to spare and fits most uses. Single pocket folders work for a few sheets. Capacity folders have an expanding spine for thick packets.\n\nAdd a business card slit to one or both pockets. It's a small cut that keeps your card in the folder instead of lost on a desk.\n\nFinishes make the difference between a folder and a good folder. Gloss lamination makes colors pop and resists scuffs. Matte looks clean and sharp. Soft-touch feels velvety. Foil and spot UV put a shine on your logo. Pick one finish and one highlight, and you'll get the look without overspending.",
      },
      {
        heading: "Match the folder to everything inside it",
        body: "A folder works best when it matches the pages inside. Use the same logo, colors and fonts as your letterhead, business cards and brochures, and the whole package looks like one company put it together.\n\nPrint the inside pockets too. It's a good spot for a short list of services, your website or a few words about how you work.\n\nWe handle folders, cards, letterhead and inserts together for businesses in Columbus and Central Ohio, so everything matches and reorders are easy. You'll see a proof of the folder flat and folded before anything prints.",
      },
    ],
    send: ["What goes inside", "How thick the packet gets", "Your logo", "How many meetings you do in a year"],
    faqs: [
      {
        q: "What size is a standard presentation folder?",
        a: "9 x 12 inches. It holds letter-size paper with a little room around the edges. Legal size and other sizes are available.",
      },
      {
        q: "Can the folder have a business card slit?",
        a: "Yes. A slit can go on one or both pockets. It's one of the most useful add-ons on a folder.",
      },
      {
        q: "What's the difference between foil and spot UV?",
        a: "Foil is a metallic layer, like gold or silver, pressed onto the folder. Spot UV is a clear gloss coat on one area, like your logo. Both make that area stand out, and they can be used together.",
      },
      {
        q: "What's the smallest folder order?",
        a: "Tell us the quantity and we'll price it. The price per folder drops as the quantity goes up.",
      },
      {
        q: "How much do presentation folders cost?",
        a: "It depends on the quantity, the paper, the finish and add-ons like foil or business card slits. Send us what you need and we'll quote it within 24 hours. Reorders cost less per folder.",
      },
      {
        q: "Do you design presentation folders?",
        a: "Yes. We'll lay it out from your logo and colors and show you a proof before anything prints. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "Fill it with [sell sheets](/flyers-and-brochures) and [business cards](/business-cards-printing) that match.",
    related: ["letterhead-and-envelopes", "business-cards-printing", "flyers-and-brochures", "catalogs-and-booklets"],
    industries: ["real-estate", "construction", "dental", "medical-specialty"],
  },
  {
    slug: "catalogs-and-booklets",
    group: "print",
    navLabel: "Catalogs and booklets",
    blurb: "Product catalogs, booklets, programs and manuals in stapled or bound formats.",
    metaTitle: "Catalog, Booklet and Manual Printing in Columbus, Ohio",
    metaDescription: "Catalog and booklet printing in Columbus, Ohio. Stapled booklets, glued catalogs and wire-bound manuals, with a proof you approve. Free quote in 24 hours.",
    h1: "Catalogs and booklets, printed for Columbus businesses",
    lede: "Tell us about how many pages. That decides whether it's stapled, glued or wired.",
    layout: "paper",
    hero: {
      src: "/assets/catalogs-hero.jpg",
      alt: "Three open full-color books on a black surface",
    },
    optionsTitle: "Pick what it's for",
    options: [
      {
        name: "Product catalogs",
        detail: "Your product line with photos, specs and part numbers in one book.",
      },
      {
        name: "Training and safety manuals",
        detail: "Procedures and checklists your crew can keep in the truck or on the shop floor.",
      },
      {
        name: "Event programs",
        detail: "Programs for galas, tournaments, graduations and church events.",
      },
      {
        name: "Capability booklets",
        detail: "Show a prospect your services, equipment and past work in a few clean pages.",
      },
      {
        name: "Saddle-stitched booklets",
        detail: "Stapled on the fold. The most common and lowest-cost binding for slim catalogs and programs.",
      },
      {
        name: "Perfect-bound catalogs",
        detail: "Pages glued into a flat spine like a paperback, with room to print the title on the spine.",
      },
      {
        name: "Wire-O manuals",
        detail: "Wire binding that lets pages lie flat or fold all the way back. Built for manuals and guides.",
      },
      {
        name: "Coil-bound workbooks",
        detail: "Plastic coil binding for workbooks, planners and internal documents.",
      },
    ],
    how: {
      title: "Before you lay out a page",
      steps: [
        ["Count in fours", "Stapled books fold, so the page count has to be a multiple of four."],
        ["Pull the prices out", "Put them on one sheet you can reprint when they change."],
        ["Send real photos", "The originals, not copies off a website."],
      ],
    },
    choose: {
      title: "Saddle stitch, perfect bound or wire-O?",
      body: "Saddle stitching is folded sheets stapled through the spine. It's the lowest-cost binding and the right pick for slim catalogs, programs and newsletters. Because each sheet folds into four pages, the page count has to be a multiple of four.\n\nPerfect binding glues the pages into a flat spine, like a paperback. It needs enough pages to make a real spine, and it lets you print the title on the edge so the book reads on a shelf. Use it for thick catalogs and annual reports.\n\nWire-O and coil let pages lie flat or fold all the way back. That makes them the choice for manuals, recipe books and anything people use with their hands full.",
      rows: [
        ["A slim book", "Staples through the fold"],
        ["A thick one with a name on the spine", "Glued, like a paperback"],
        ["It has to lie flat on a bench", "Wire or coil"],
        ["It changes every few months", "A short run"],
      ],
    },
    sections: [
      {
        heading: "Plan a catalog that's easy to update",
        body: "Prices change more often than products. Put pricing on a separate sheet or insert instead of on every page. When prices go up, you reprint one sheet instead of the whole catalog.\n\nOrganize it the way your customers shop: by category, by job or by season. Put a table of contents up front and a way to order on the back cover.\n\nSend us your product list, your photos and any specs. If your photos came off a website or a phone, we'll tell you which ones will print well and which ones won't before we lay out the pages.",
      },
      {
        heading: "Short runs and reorders",
        body: "A short run is a smart way to test a new catalog, print programs for a one-day event or put a handful of manuals in the trucks.\n\nBigger runs cost less per book. If you know you'll hand out a lot of them over the year, ordering more at once usually saves money. If your catalog changes often, smaller and more frequent runs keep you from throwing out old books.\n\nWe work with manufacturers, retailers, contractors and nonprofits around Columbus and Central Ohio. Tell us the page count, the size and how many you need, and we'll quote a few quantities so you can compare.",
      },
    ],
    send: ["A rough page count", "The trim size", "How many copies", "Photos and product list"],
    faqs: [
      {
        q: "How much does catalog printing cost?",
        a: "It depends on the page count, the size, the paper, the binding and the quantity. Send us those details and we'll quote it within 24 hours. The price per book drops as the quantity goes up.",
      },
      {
        q: "What paper is best for a catalog?",
        a: "Gloss text paper inside makes photos look sharp, with a heavier cover stock outside to protect the pages. Matte works better for text-heavy manuals.",
      },
      {
        q: "Why does a booklet need pages in multiples of four?",
        a: "Each sheet in a stapled booklet folds in half and makes four pages. If your content doesn't fill a multiple of four, add a notes page or an extra photo.",
      },
      {
        q: "Can you print a small number of booklets?",
        a: "Yes. Small runs are fine. Tell us how many you need and we'll quote it.",
      },
      {
        q: "Do you design catalogs?",
        a: "Yes. Send your products, photos and text, and we'll lay out the pages with a proof for you to approve. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "Only a page or two? Look at [brochures](/flyers-and-brochures).",
    related: ["flyers-and-brochures", "presentation-folders", "business-printing", "trade-show-displays"],
    industries: ["construction", "food-and-beverage", "auto-dealers"],
  },
  {
    slug: "menus-and-table-tents",
    group: "print",
    navLabel: "Menus and table tents",
    blurb: "Laminated menus, takeout menus, table tents and specials inserts.",
    metaTitle: "Restaurant Menus and Table Tents in Columbus, Ohio",
    metaDescription: "Menu printing in Columbus, Ohio for restaurants, bars and cafes. Laminated menus, takeout menus, table tents and specials inserts. Quote in 24 hours.",
    h1: "Menus and table tents for Columbus restaurants and bars",
    lede: "How often does the menu change? Every month, print cheap and often. Once a year, laminate it.",
    layout: "paper",
    hero: {
      src: "/assets/printing-brochures.jpg",
      alt: "Open and folded bakery menus and brochures spread out on a dark wood table",
    },
    optionsTitle: "Pick a menu",
    options: [
      {
        name: "Laminated menus",
        detail: "Heavy stock sealed in lamination. Wipeable and built for daily handling.",
      },
      {
        name: "Table tents",
        detail: "Folded cards that stand on tables and bar tops to push specials and happy hour.",
        image: {
          src: "/assets/rack-opt-counter.jpg",
          alt: "Folded tent card on a cafe counter next to a card reader",
        },
      },
      {
        name: "Takeout menus",
        detail: "Menus for the counter, the bag and the neighborhood, with your phone and ordering link.",
      },
      {
        name: "Specials and drink inserts",
        detail: "Clip-in or slide-in pages for seasonal items, so the main menu stays put.",
      },
      {
        name: "Bi-fold menus",
        detail: "Folded once into four pages. A common format for sit-down restaurants.",
      },
      {
        name: "Tri-fold menus",
        detail: "Three panels for apps, entrees, desserts and drinks in one piece.",
      },
      {
        name: "Paper and disposable menus",
        detail: "Low-cost menus for events, catering and places that hand a fresh one to every guest.",
      },
      {
        name: "Catering menus",
        detail: "Menus for parties, offices and events that sell your catering side.",
      },
    ],
    how: {
      title: "Keep the prices current",
      steps: [
        ["Keep the core menu steady", "Laminate the part that doesn't change."],
        ["Move the specials", "Put them on an insert or a table tent."],
        ["Reprint in short runs", "A small stack beats a closet full of old prices."],
      ],
    },
    choose: {
      title: "Laminated, cardstock or paper menus?",
      body: "Laminated menus are for places where menus get handled all day. The lamination seals the paper, so you can wipe off spills and grease and keep using it. Diners, family restaurants and bars usually go this route.\n\nCardstock menus without lamination feel nicer in the hand and cost less, but they wear faster. They work for places with a calmer dining room or menus that change often.\n\nPaper menus are the cheapest per piece. Use them for takeout, events and catering, or if you hand a fresh menu to every guest. A lot of Columbus restaurants mix all three: laminated for the dining room, paper for the bag.",
      rows: [
        ["Handled all day", "Laminated"],
        ["A quieter dining room", "Cardstock"],
        ["Bags, events and catering", "Paper"],
        ["Pushing one drink or dessert", "A table tent"],
      ],
    },
    sections: [
      {
        heading: "Table tents that sell specials",
        body: "A table tent sits right where people are deciding what to order. Use it for the things your menu can't do well: today's special, happy hour, a seasonal drink, dessert, or a QR code for online ordering and reviews.\n\nKeep it to one message per side. A tent crowded with text gets ignored the same way a crowded window does.\n\nTable tents are cheap to reprint, so swap them with the seasons. Print the fall drink list, then the holiday list, then patio season. Your core menu stays the same and the tables still feel fresh.",
      },
      {
        heading: "Takeout menus and keeping prices current",
        body: "Food costs change, and menus have to keep up. If your prices move often, print smaller runs more often instead of a big stack that goes out of date. Specials inserts let you change the seasonal items without reprinting the whole menu.\n\nTakeout menus should do one job: get the next order. Put your phone number and ordering link at the top, list your hours, and add a QR code that opens your online menu.\n\nA takeout menu works in the bag, at the counter and on the doorstep. Pair it with door hangers or EDDM postcards to reach the homes around your kitchen in Columbus and Central Ohio.",
      },
    ],
    send: ["The menu you use now", "What changes and how often", "Photos and logo", "How many tables"],
    faqs: [
      {
        q: "Can you add a QR code to a menu?",
        a: "Yes. A QR code can open your online ordering, your digital menu or your review page. We scan the code on the proof before it prints.",
      },
      {
        q: "Should restaurant menus be laminated?",
        a: "If guests handle them every day, yes. Lamination makes menus wipeable and keeps them looking clean longer. Paper menus make more sense for takeout and events.",
      },
      {
        q: "What size table tent is right?",
        a: "Pick a size that fits your tables without blocking plates or conversation. Small tents suit bar tops and two-tops. Taller tents work for drink lists and dessert features.",
      },
      {
        q: "How often should a menu be reprinted?",
        a: "Whenever your prices or items change enough that staff start explaining corrections. Shorter runs and specials inserts make updates cheaper.",
      },
      {
        q: "How much does menu printing cost?",
        a: "It depends on the size, the paper, lamination and the quantity. Send us your current menu and how many you need, and we'll quote it within 24 hours.",
      },
      {
        q: "Do you design menus?",
        a: "Yes. Send your current menu or your item list, your logo and any photos, and we'll lay it out with a proof to approve. Layout and setup are free on your first order. Logo design is priced separately.",
      },
    ],
    also: "Hours on the door bring people in. See [door lettering](/window-graphics). Coasters are [here](/custom-coasters).",
    related: ["door-hangers", "eddm-postcards", "window-graphics", "custom-labels"],
    industries: ["food-and-beverage"],
  },
  {
    slug: "poster-printing",
    group: "print",
    navLabel: "Posters",
    blurb: "Custom posters for windows, lobbies, events and in-store promotions.",
    metaTitle: "Custom Poster Printing and Mounting in Columbus, Ohio",
    metaDescription: "Custom poster printing in Columbus for storefront windows, lobbies, events and in-store promos. Paper posters, foam board mounting and big sizes. Free quote.",
    h1: "Posters for Columbus windows, lobbies and events",
    lede: "How far away will people read it? That sets the size. Paper for a stack, foam board for an easel.",
    layout: "paper",
    hero: {
      src: "/assets/posters-hero.jpg",
      alt: "Two printed sale posters taped inside a shop window",
    },
    optionsTitle: "Pick where it goes",
    options: [
      {
        name: "Window posters",
        detail: "Promos and hours for the inside of a storefront window. For graphics printed right on the glass, see window graphics.",
        image: {
          src: "/assets/poster-opt-window.jpg",
          alt: "Store hours poster inside a bakery window",
        },
      },
      {
        name: "Event posters",
        detail: "Concerts, fundraisers, festivals and church events, printed in a stack to hang around town.",
        image: {
          src: "/assets/poster-opt-event.jpg",
          alt: "Fall festival poster pinned to a cork bulletin board among smaller flyers",
        },
      },
      {
        name: "Mounted posters",
        detail: "Posters mounted to foam board so they stand on an easel or hang flat on a wall.",
        image: {
          src: "/assets/poster-opt-mounted.jpg",
          alt: "Corner of a poster mounted on white foam board leaning against a wall",
        },
      },
      {
        name: "In-store promo posters",
        detail: "Sale, seasonal and new product posters for the register, the aisle and the front door.",
        image: {
          src: "/assets/poster-opt-instore.jpg",
          alt: "New arrivals poster in a floor sign holder at the end of a store aisle",
        },
      },
      {
        name: "Paper posters",
        detail: "Full color on gloss or matte poster paper for walls, windows and bulletin boards.",
        image: {
          src: "/assets/poster-opt-paper.jpg",
          alt: "Printed paper poster partly unrolled on a table next to rolled posters and tape",
        },
      },
      {
        name: "Lobby and office prints",
        detail: "Large prints of your work, your team or your story for the lobby wall.",
        image: {
          src: "/assets/poster-opt-lobby.jpg",
          alt: "Large framed city skyline print above an office reception desk",
        },
      },
    ],
    how: {
      title: "Will your picture hold up?",
      steps: [
        ["Send the biggest file", "The original photo or logo."],
        ["We check it at full size", "And tell you if it's going to look soft."],
        ["You see the proof", "If it's too small, we tell you what to send instead."],
      ],
      where: "Inside, or behind glass. Rain ruins paper.",
    },
    choose: {
      title: "Paper or mounted?",
      body: "Paper posters cost less and are easy to hang with tape, tacks or a frame. They're the pick for event posters you'll put up all over town.\n\nMounted posters are printed and fixed to foam board. They stay flat, stand on an easel and look finished in a lobby or at a check-in table.\n\nPosters are made for inside. For a sign outside, look at a vinyl banner or a coroplast yard sign. Both handle rain.",
      rows: [
        ["A bulletin board or a counter", "11 x 17"],
        ["A window or a wall", "18 x 24"],
        ["Across the room", "24 x 36"],
        ["Outside", "[A banner](/banners-and-flags) or [a yard sign](/yard-signs-and-signage)"],
      ],
    },
    sections: [
      {
        heading: "Picking a poster size",
        body: "11 x 17, 18 x 24 and 24 x 36 are the common poster sizes, and most frames and holders are made for them. Small posters work on a counter or a bulletin board. Big ones are for windows, walls and anything people read from across the room.\n\nMeasure the spot before you order. A poster that fills the window or the frame looks planned. One that floats in the middle looks like an afterthought.\n\nAny size is fine. If your spot is odd, send us the measurements and we'll set up the file to fit.",
        image: {
          src: "/assets/posters-size-lineup.jpg",
          alt: "Three framed posters in small, medium and large sizes hung in a row on a white wall",
        },
      },
      {
        heading: "Your file decides how it looks",
        body: "A logo or a photo that looks fine on your phone can turn blurry at 24 x 36. Big prints need big files.\n\nSend whatever you have. We'll check it before you approve the proof and tell you if it will hold up at the size you want. If it won't, we'll tell you what to send instead, or rebuild the logo so it prints clean.\n\nYou see a proof before anything prints, so there are no surprises when the poster comes off the printer.",
      },
    ],
    send: ["The size, or the size of the frame", "How many", "Where they're going up", "Your file"],
    faqs: [
      {
        q: "What sizes do posters come in?",
        a: "11 x 17, 18 x 24 and 24 x 36 are the most common, and frames are easy to find for them. Custom sizes are fine too.",
      },
      {
        q: "Can you mount a poster on foam board?",
        a: "Yes. Mounted posters stay flat and stand on an easel, which works well in lobbies and at events.",
      },
      {
        q: "Will a logo look good printed big?",
        a: "Send the file and we'll check it before the proof. If it's too small for the size you want, we'll tell you and help fix it.",
      },
      {
        q: "How much does poster printing cost?",
        a: "It depends on the size, the paper, the quantity and whether it's mounted. Tell us what you need and we'll quote it within 24 hours.",
      },
    ],
    also: "For a photo on an office wall, see [canvas and wall art](/canvas-and-wall-art).",
    related: ["banners-and-flags", "window-graphics", "wall-and-floor-graphics", "flyers-and-brochures"],
    industries: ["food-and-beverage", "auto-dealers"],
  },
  {
    slug: "magnets-and-calendars",
    group: "print",
    navLabel: "Magnets and calendars",
    blurb: "Fridge magnets, business card magnets and wall calendars that stay in the house.",
    metaTitle: "Custom Fridge Magnets and Calendars in Columbus, Ohio",
    metaDescription: "Custom fridge magnets, business card magnets, schedule magnets and wall calendars for Columbus businesses. Your number on the fridge. Free quote in 24 hours.",
    h1: "Fridge magnets and calendars for Columbus service companies",
    lede: "When the furnace quits, people look at the fridge. Put your number there.",
    layout: "paper",
    hero: {
      src: "/assets/magnets-calendars-hero.jpg",
      alt: "Flat lay of a wall calendar, a notepad, business card magnets and a house-shaped magnet in matching red",
    },
    optionsTitle: "Pick where it lives",
    options: [
      {
        name: "Service reminder magnets",
        detail: "A spot to write the next service date, so the customer knows when to call you back.",
        image: {
          src: "/assets/magnet-opt-reminder.jpg",
          alt: "HVAC service reminder magnet with a next service date written in",
        },
      },
      {
        name: "Business card magnets",
        detail: "Your business card printed on a thin magnet. Hand them out after a job or tuck one in with the invoice.",
        image: {
          src: "/assets/magnet-opt-card.jpg",
          alt: "Stack of business card magnets with one flipped to show the magnetic back",
        },
      },
      {
        name: "Custom shape magnets",
        detail: "Cut to the shape of your logo, a house, a tooth or a truck.",
        image: {
          src: "/assets/magnet-opt-shape.jpg",
          alt: "House, tooth, truck and round die-cut magnets on a white fridge",
        },
      },
      {
        name: "Schedule magnets",
        detail: "Season schedules for teams and schools, with your business across the top as the sponsor.",
        image: {
          src: "/assets/magnet-opt-schedule.jpg",
          alt: "Football season schedule magnet with a sponsor band on a black fridge",
        },
      },
      {
        name: "Wall calendars",
        detail: "A full year with your logo and contact info, for clients to hang at home or in the office.",
        image: {
          src: "/assets/magnet-opt-wall-calendar.jpg",
          alt: "Printed wall calendar with a snowy covered bridge photo hanging on an office wall",
        },
      },
      {
        name: "Desk and magnet calendars",
        detail: "A small calendar for the desk, or a one-page year printed on a magnet for the fridge.",
        image: {
          src: "/assets/magnet-opt-year-calendar.jpg",
          alt: "One-page year calendar magnet on a stainless fridge",
        },
      },
    ],
    how: {
      title: "Get them on the fridge",
      steps: [
        ["End of the job", "Write the next service date on one and stick it on the unit or the fridge."],
        ["With the invoice", "Card magnets are thin enough to mail."],
        ["Start of the season", "Team schedules, as soon as the league posts them."],
      ],
    },
    choose: {
      title: "Fridge, desk or wall?",
      rows: [
        ["You want the next call", "A service reminder magnet"],
        ["You sponsor a team", "A schedule magnet"],
        ["You send a gift in December", "A wall calendar, ordered in the fall"],
        ["You want it cheap to mail", "A business card magnet"],
      ],
    },
    sections: [
      {
        heading: "Why service businesses want to be on the fridge",
        body: "When the furnace quits or the sink backs up, people don't search for a company they've never heard of. They look on the fridge. A magnet with your name and number puts you there.\n\nHand one to every customer at the end of a job. Tuck one in with the invoice. It sits in the kitchen until the next time they need you.\n\nKeep the design simple: your name, what you do and a big phone number. A magnet is read from across the kitchen.",
      },
      {
        heading: "Schedule magnets and team sponsorships",
        body: "Every family with a kid on the team keeps the schedule somewhere they'll see it. Print that schedule on a magnet with your name across the top, and you're on the fridge for the whole season.\n\nSchools, youth leagues and booster clubs often look for sponsors. Ask the coach or the athletic director.\n\nSend us the schedule as soon as it's final. We'll lay it out with your logo and the team colors, and you approve a proof before anything prints.",
        image: {
          src: "/assets/magnets-schedule.jpg",
          alt: "Youth soccer schedule magnet with a sponsor band across the top, on a white fridge",
        },
      },
      {
        heading: "Calendars as a year-end gift",
        body: "A wall calendar is a gift clients use every day for a year. Realtors, insurance agents, lenders and service companies send them to past customers in December.\n\nOrder in the fall so they're in hand before the holidays. Use your own photos, local scenes or your team, and keep your contact info on every page.\n\nA one-page calendar magnet is the low-cost version. It goes on the fridge in January and stays there.\n\nFor magnets on a truck or car door, see car magnets.",
        image: {
          src: "/assets/gallery/custom-desk-calendar.jpg",
          alt: "Spiral desk calendar with a barn photo, a March grid and a business name and phone number along the bottom",
        },
      },
    ],
    send: ["Fridge, desk or wall", "How many customers get one", "Your logo and phone", "Photos, for a calendar"],
    faqs: [
      {
        q: "Will a magnet stick to a stainless steel fridge?",
        a: "Not always. Some stainless steel fridges aren't magnetic. The sides of most fridges are, so try a magnet you already have before you order.",
      },
      {
        q: "Can magnets go in the mail?",
        a: "Business card magnets are flat and thin, so they slip into an envelope with an invoice or a letter.",
      },
      {
        q: "When's the time to order calendars?",
        a: "In the fall. That leaves time for the design and the proof, and the calendars are in hand before the holidays.",
      },
      {
        q: "How much do custom magnets cost?",
        a: "It depends on the size, the shape and the quantity. Tell us what you have in mind and we'll quote it within 24 hours.",
      },
      {
        q: "Do you make car magnets too?",
        a: "Yes. Car and truck door magnets are on the car magnets page.",
      },
    ],
    also: "For the unit itself, see [service stickers](/custom-labels). For the side of your car, see [car magnets](/car-magnets).",
    related: ["car-magnets", "postcards", "business-cards-printing", "promotional-products"],
    industries: ["real-estate", "dental"],
  },
];
