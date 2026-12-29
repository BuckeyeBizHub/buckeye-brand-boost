import type { ProductPage } from "../types";
import { HAT_STYLES, JACKET_STYLES, POLO_STYLES, PULLOVER_STYLES, T_SHIRT_STYLES } from "./apparel-styles";

// Shirts, hats and jackets. Styles on garment pages come from the apparel catalog
// and never carry a price or a cost.
export const APPAREL_PAGES: ProductPage[] = [
  {
    slug: "custom-apparel",
    group: "apparel",
    navLabel: "Custom apparel",
    blurb: "Shirts, polos, jackets, hats and hoodies with your logo, printed or embroidered.",
    metaTitle: "Custom Apparel with Your Logo for Columbus, Ohio Crews",
    metaDescription: "Custom apparel for Columbus businesses, schools and teams: screen printing, embroidery and DTF on tees, polos, jackets, hats and hoodies. Tees from $14 each.",
    h1: "Custom shirts, hats and jackets for Columbus crews",
    lede: "Tell us who's wearing it. A crew on a roof and a front desk need different shirts, and we'll tell you how to put the logo on each.",
    layout: "hub",
    hero: {
      src: "/assets/custom-apparel-polos-hoodies.jpg",
      alt: "Red and black polos, a navy T-shirt and a black hoodie, each with the Buckeye Biz Hub Ohio logo",
    },
    prices: ["screen-printed-tees", "embroidered-polos"],
    children: [
      {
        heading: "What it goes on",
        slugs: [
          "custom-t-shirts",
          "custom-polos",
          "custom-hats",
          "custom-hoodies-and-pullovers",
          "custom-jackets",
          "team-stores",
        ],
      },
      {
        heading: "How the logo goes on",
        slugs: ["screen-printing", "embroidery", "dtf-printing"],
      },
    ],
    optionsTitle: "Also on the rack",
    options: [
      {
        name: "Hi-vis and safety wear",
        detail: "Safety vests and hi-vis shirts with your name on the back.",
        image: {
          src: "/assets/apparel-safety-hivis.jpg",
          alt: "Orange and yellow safety vests on hangers, the front one printed North Fork Plumbing",
        },
      },
    ],
    how: {
      title: "One list for the whole crew",
      steps: [
        ["Write down who needs what", "Name, size, and what they do all day."],
        ["We match the shirt and the logo", "And send a proof of your logo on each piece."],
        ["Someone new starts", "Text us a size. Theirs matches."],
      ],
    },
    choose: {
      title: "Screen printing, embroidery or DTF: which one fits?",
      body: "Screen printing pushes ink through a screen, one screen per color. It costs the least per shirt on bigger runs and handles a bold design on a tee or hoodie. It's the pick for crew shirts, events and giveaways.\n\nEmbroidery stitches your logo into the fabric with thread. It looks sharp on polos, hats and jackets and holds up to years of washing. It's the pick for anything your team wears in front of customers.\n\nDTF prints your design on a film, then heat-presses it onto the garment. Full color, fine detail and no setup per color, so it works for small runs, photos and a different name on every shirt. Not sure which one you need? Send us your logo and the items, and we'll tell you which method fits each piece.",
      rows: [
        ["24 or more tees, one design", "[Screen printing](/screen-printing)"],
        ["Polos, hats and jackets", "[Embroidery](/embroidery)"],
        ["A handful, or a photo", "[DTF](/dtf-printing)"],
        ["Not sure", "Send the logo and the list"],
      ],
    },
    sections: [
      {
        heading: "One team for the whole uniform",
        body: "Most businesses mix methods. Embroidered polos and hats for the people customers see. Screen printed tees for the field. A company hoodie and jacket for winter. Every piece carries the same logo and colors.\n\nYou send one list of who needs what. We put the quote together, source the garments, line up the decoration with trusted partners and get it to you. One team from the proof to the delivery.\n\nWhen you hire someone, reorder a few pieces. Your logo is already set up, so they look like the rest of the crew on day one.",
      },
    ],
    send: [
      "Who's wearing it and what they do",
      "A headcount and sizes",
      "Your logo",
      "A brand you like, if you have one",
    ],
    faqs: [
      {
        q: "What's the minimum order for custom apparel?",
        a: "It depends on the method and the garment. Small runs are fine, and DTF works well for very small orders. Ask and we'll tell you the minimum for your item before you commit.",
      },
      {
        q: "Can one order mix garments and methods?",
        a: "Yes. Embroidered polos for the office, screen printed tees for the crew and hats for everyone can go in one order. Send us a list of who needs what.",
      },
      {
        q: "Can one order mix sizes?",
        a: "Yes. Send a size breakdown with your order. For a school or a big team, a team store lets everyone order their own size.",
      },
      {
        q: "What logo file do you need?",
        a: "Send whatever you have. A vector file (AI, EPS or PDF) is best, but a clear PNG works to start. Your logo gets set up for the method you pick, and you approve a proof first.",
      },
    ],
    also: "Matching the trucks too? See [truck lettering](/vehicle-lettering) and [hard hat stickers](/decals-and-stickers).",
    related: ["promotional-products", "full-rebrand-kits", "decals-and-stickers", "vehicle-lettering"],
    industries: ["roofing", "construction", "lawn-care-landscaping", "dental", "food-and-beverage"],
  },
  {
    slug: "screen-printing",
    group: "apparel",
    navLabel: "Screen printing",
    blurb: "Screen printed tees and hoodies. The lowest cost per shirt on bigger runs.",
    metaTitle: "Custom Screen Printing for Shirts in Columbus, Ohio",
    metaDescription: "Custom screen printing in Columbus, Ohio for crew shirts, events, schools and giveaways. Bold prints on tees and hoodies. Screen printed tees from $14 each.",
    h1: "Screen printed shirts in Columbus, from $14 each",
    lede: "The right pick for 24 or more shirts with one bold design. The price per shirt drops as you order more.",
    layout: "wear",
    hero: {
      src: "/assets/apparel-tshirts-performance.jpg",
      alt: "Row of T-shirts on a rack in blue, green, yellow, orange, red and white, the front one with a white Tigers print",
    },
    prices: ["screen-printed-tees"],
    optionsTitle: "What people print",
    options: [
      {
        name: "Crew and work tees",
        detail: "Your logo on the chest and a big design on the back. The everyday shirt for field crews.",
      },
      {
        name: "Event and fundraiser shirts",
        detail: "5Ks, festivals, church events and fundraisers, one design across every size.",
      },
      {
        name: "School and team shirts",
        detail: "Spirit wear, team shirts and booster club gear in school colors.",
      },
      {
        name: "Hoodies and sweatshirts",
        detail: "A bold print on hoodies and crewnecks for winter and fan gear.",
        image: {
          src: "/assets/printing-hoodies.jpg",
          alt: "Black hoodies on wooden hangers, the front one with a small white chest logo",
        },
      },
      {
        name: "Tanks and long sleeves",
        detail: "Summer tanks and long sleeve tees from the same screens as your T-shirts.",
      },
      {
        name: "Front, back and sleeve prints",
        detail: "Add a back print, a sleeve hit or a second location to make the shirt work harder.",
      },
    ],
    how: {
      title: "How it works",
      steps: [
        ["One screen per color", "Ink gets pushed through onto the shirt, one color at a time."],
        ["Heat sets it", "That's what makes it last in the wash."],
        ["Same setup, more shirts", "Which is why 100 cost less apiece than 24."],
      ],
    },
    choose: {
      title: "When it's the right pick",
      rows: [
        ["24 or more of one design", "Screen print it"],
        ["One or two bold colors", "Screen print it"],
        ["A photo or lots of colors", "[DTF](/dtf-printing)"],
        ["A collar, a hat or a jacket", "[Embroidery](/embroidery)"],
      ],
    },
    sections: [
      {
        heading: "Getting the most out of a screen printed shirt",
        body: "Fewer colors cost less. If your logo has six colors, a one or two color version often looks just as good on a shirt and saves money on every order.\n\nShirt color matters too. A light design on a dark shirt needs a white base layer under the ink, which adds a step. We'll flag that on your proof so there are no surprises.\n\nPut your phone number or website on crew shirts. A shirt on a job site is a small billboard, and people should be able to find you from it.",
        image: {
          src: "/assets/gallery/construction-team-apparel.jpg",
          alt: "Five workers in hard hats and orange hi-vis vests standing together in a warehouse",
        },
      },
      {
        heading: "How screen printing works",
        body: "Each color in your design gets its own screen. Ink gets pushed through the screen onto the shirt, one color at a time, then cured with heat so it holds up in the wash.\n\nBecause every color needs its own screen, setup is the same whether you print a few shirts or a few hundred. That's why the price per shirt drops as the order grows, and why screen printing is the go-to for bigger runs.\n\nIt also keeps your colors bright and solid. A one or two color logo is the sweet spot. Full color photos and lots of gradients are better done with DTF.",
      },
      {
        heading: "Ordering screen printing in Columbus",
        body: "There's no walk-in shop. Send us your design, the shirt you want, the colors and a size breakdown. We send back a price and a proof, and nothing prints until you approve it.\n\nYour screens and art stay set up, so reorders are easy.",
      },
    ],
    send: ["Your art", "How many shirts and what sizes", "Shirt color", "Front, back or both"],
    faqs: [
      {
        q: "How much do screen printed shirts cost?",
        a: "Screen printed tees start at $14 each. The shirt, the number of colors, the number of print locations and the quantity set the final price. The price per shirt drops as quantity goes up.",
      },
      {
        q: "What's the minimum for screen printing?",
        a: "Screen printing has a minimum because of the setup for each color. Ask and we'll tell you the minimum for your job. For very small runs, DTF is often the better fit.",
      },
      {
        q: "Does the number of colors change the price?",
        a: "Yes. Each color needs its own screen, so more colors cost more. A one or two color version of your logo usually saves money.",
      },
      {
        q: "Will the print crack or fade?",
        a: "A properly cured screen print holds up to a lot of washing. Wash inside out in cold water and skip high heat in the dryer to keep it looking new longer.",
      },
      {
        q: "Can you print on hoodies and dark shirts?",
        a: "Yes. Dark shirts get a white base layer under the ink so the colors stay bright. You see it on the proof first.",
      },
    ],
    also: "Pick the shirt on the [T-shirts](/custom-t-shirts) page, or see [hoodies](/custom-hoodies-and-pullovers).",
    related: ["custom-t-shirts", "custom-hoodies-and-pullovers", "dtf-printing", "team-stores"],
    industries: ["construction", "roofing", "lawn-care-landscaping", "food-and-beverage"],
  },
  {
    slug: "embroidery",
    group: "apparel",
    navLabel: "Embroidery",
    blurb: "Embroidered polos, hats and jackets. Stitched logos that look sharp for years.",
    metaTitle: "Custom Embroidery in Columbus, Ohio: Polos and Hats",
    metaDescription: "Custom embroidery in Columbus, Ohio for polos, hats, jackets and workwear. Stitched logos that hold up to years of washing. Embroidered polos from $29 each.",
    h1: "Custom embroidery in Columbus, Ohio",
    lede: "Stitched logos on polos, hats, jackets and work shirts. The right pick for anything your people wear in front of customers.",
    layout: "wear",
    hero: {
      src: "/assets/apparel-polos-golf.jpg",
      alt: "Folded red, green and navy polo shirts with small stitched chest logos, with a navy polo hanging behind them",
    },
    prices: ["embroidered-polos"],
    optionsTitle: "What to stitch",
    options: [
      {
        name: "Embroidered polos",
        detail: "A stitched left chest logo for the office, the showroom and customer visits.",
      },
      {
        name: "Hats and beanies",
        detail: "Structured caps, trucker hats and knit beanies with a stitched logo or a sewn-on patch.",
        image: {
          src: "/assets/custom-hats-headwear.jpg",
          alt: "Black, navy and gray ballcaps and black and red knit beanies, each with the same stitched wheat logo",
        },
      },
      {
        name: "Jackets and vests",
        detail: "Soft shells, work jackets, fleece and vests with your logo on the chest.",
        image: {
          src: "/assets/apparel-jackets-outerwear.jpg",
          alt: "Navy and red work jackets on a rack in an embroidery shop, the front one with an orange stitched chest logo",
        },
      },
      {
        name: "Work and button-up shirts",
        detail: "Work shirts, button-ups and scrubs with your logo, so customers know who's at the door.",
      },
      {
        name: "Quarter-zips and pullovers",
        detail: "A clean stitched logo on quarter-zips and crewnecks for sales teams and office staff.",
      },
      {
        name: "Personalized names",
        detail: "Each person's name stitched under the logo. A good fit for service techs and front desk staff.",
      },
      {
        name: "Sleeve and back logos",
        detail: "Add a second logo on the sleeve or a name across the back.",
      },
    ],
    how: {
      title: "Getting your logo ready",
      steps: [
        ["Send the logo", "We check it for small letters and thin lines that fill in with thread."],
        ["Look at the proof", "If it needs a simpler version for a hat, you see it first."],
        ["It stays on file", "New hire? Their polo matches the rest."],
      ],
    },
    choose: {
      title: "Embroidery, screen printing or DTF?",
      body: "Pick embroidery for polos, hats, jackets and anything with a collar. It suits a small logo on a thicker fabric. On a thin T-shirt, a dense stitched logo can feel heavy and make the fabric pucker.\n\nPick [screen printing](/screen-printing) for T-shirts and hoodies with a big, bold design, when you need a couple dozen or more. Screen printed tees start at $14 each.\n\nPick [DTF printing](/dtf-printing) for photos, fades and full color art, or for a handful of shirts. You can mix methods in one order: stitched polos for the office and printed tees for the crew, with the same logo on both.",
      rows: [
        ["Polos, hats and jackets", "Stitch it"],
        ["A small logo on thick fabric", "Stitch it"],
        ["A big design on a T-shirt", "[Screen print it](/screen-printing)"],
        ["A photo or a fade", "[DTF](/dtf-printing)"],
      ],
    },
    sections: [
      {
        heading: "What custom embroidery costs in Columbus",
        body: "Embroidered polos start at $29 each with a left chest logo, 12 minimum. That price includes the polo. Hats, jackets, quarter-zips and work shirts get quoted by the piece, because the cost of the garment varies so much.\n\nFour things move the price: the garment you pick, how many you order, how big and detailed the logo is, and how many spots get stitched. A bigger logo takes more stitches and more time on the machine. A second logo on the sleeve or a name on each shirt adds to it.\n\nThe easiest way to keep the cost down is to put one logo on the left chest and order the whole team at once. Layout and setup are free on your first order. Logo design is priced separately. Send us the items, sizes and your logo, and you'll have a free quote within 24 hours.",
      },
      {
        heading: "What to embroider, and where the logo goes",
        body: "Most teams start with [polos](/custom-polos) for the people customers see. The logo goes on the left chest, with a name under it or on the other side if you want one.\n\n[Hats and beanies](/custom-hats) are next. A ballcap takes the logo on the front, and a cuffed beanie takes it on the cuff. Keep a hat logo simple. The front of a cap is small and curved, so fine print gets lost.\n\nFor cold weather, a stitched chest logo looks right on [soft shells, work jackets and vests](/custom-jackets) and on [quarter-zips and crewnecks](/custom-hoodies-and-pullovers). If you want your company name big across the back too, that part usually gets printed.",
      },
      {
        heading: "Why embroidery for work clothes",
        body: "Embroidery stitches your logo into the fabric with thread. It has texture and depth that ink doesn't, which is why polos, hats and jackets almost always get stitched.\n\nIt also lasts. A stitched logo doesn't crack, peel or fade the way a cheap print can. Your techs can wash their shirts every week and the logo still looks right.\n\nEmbroidery fits best on a left chest, a hat front or a sleeve. A huge design across the back of a T-shirt is a job for screen printing or DTF.",
      },
      {
        heading: "Getting your logo ready to stitch",
        body: "Before anything gets stitched, your logo is set up for embroidery. The machine follows a stitch file, not a picture, so the logo gets rebuilt for thread.\n\nTiny text and thin lines don't always stitch clean, especially on a hat. We'll flag anything that needs a simpler version and show you a proof. You approve it before the first garment gets sewn.\n\nOnce your logo is set up, reorders are easy. New hire? Order a few more polos and they match the rest of the crew.",
      },
      {
        heading: "Embroidery near us in Columbus",
        body: "There's no walk-in shop. The whole job runs by phone and email, and it ships to you. Send your logo and tell us the items, sizes and colors, and we'll send a quote and a proof.\n\nThe stitching is done in Central Ohio. One team from the proof to the delivery. We serve Columbus, Dublin, Westerville, Hilliard, Grove City and the rest of Central Ohio.",
      },
    ],
    send: ["Your logo", "What it's going on", "Sizes, men's and women's", "Names, if you want them"],
    faqs: [
      {
        q: "How much do embroidered polos cost?",
        a: "Embroidered polos with a left chest logo start at $29 each. The garment, the quantity, the size of the logo and any extra locations set the final price.",
      },
      {
        q: "What's the minimum order for embroidery?",
        a: "Embroidered polos have a 12 piece minimum. For hats, jackets and other items, ask and we'll tell you the minimum before you commit. You can mix sizes in one order.",
      },
      {
        q: "Do you embroider logos on hats?",
        a: "Yes. Caps, trucker hats and beanies, stitched directly or with a sewn-on patch. A very detailed logo sometimes needs a simpler version to fit a hat, and you see a proof first.",
      },
      {
        q: "Is there a setup fee for a logo?",
        a: "Layout and setup are free on your first order. Logo design is priced separately. Your logo stays set up after that, so reorders match.",
      },
      {
        q: "Is embroidery better than screen printing?",
        a: "It depends on the garment. Embroidery looks best on polos, hats and jackets. Screen printing is the better pick for T-shirts and big designs, and it costs less per shirt on bigger runs.",
      },
      {
        q: "Can each shirt have a different name?",
        a: "Yes. Names under the logo are common for service techs and front desk staff. Send a list of names with the sizes.",
      },
    ],
    also: "Go straight to [polos](/custom-polos), [hats](/custom-hats) or [jackets](/custom-jackets).",
    related: ["custom-polos", "custom-hats", "custom-jackets", "screen-printing"],
    industries: ["dental", "medical-specialty", "real-estate", "auto-dealers", "food-and-beverage"],
  },
  {
    slug: "dtf-printing",
    group: "apparel",
    navLabel: "DTF printing",
    blurb: "Full color DTF prints for small runs, photos and a different name on every shirt.",
    metaTitle: "DTF Printing for Small Shirt Orders in Columbus, Ohio",
    metaDescription: "DTF printing in Columbus, Ohio: full color designs, photos and names on tees, hoodies and hats, with no setup per color. A good fit for small apparel runs.",
    h1: "DTF printing in Columbus for small runs and full color",
    lede: "The right pick when you need a few shirts, a photo, or a different name on every back.",
    layout: "wear",
    hero: {
      src: "/assets/printing-hoodies.jpg",
      alt: "Black hoodies on wooden hangers, the front one with a small white chest logo",
    },
    optionsTitle: "What it's good at",
    options: [
      {
        name: "Small runs",
        detail: "A good fit when you need a handful of shirts, not a few hundred.",
      },
      {
        name: "Names and numbers",
        detail: "A different name or number on every shirt, for teams, staff and families.",
      },
      {
        name: "Full color logos and art",
        detail: "Gradients, photos and lots of colors print in one pass, with no extra cost per color.",
      },
      {
        name: "Polyester and performance wear",
        detail: "Works on polyester, blends and performance shirts as well as cotton.",
      },
      {
        name: "Hoodies, hats and bags",
        detail: "Transfers go on hoodies, caps, totes and other items that are hard to screen print.",
      },
      {
        name: "Mixed designs in one order",
        detail: "Several designs or versions in one order without paying setup for each one.",
      },
    ],
    how: {
      title: "How it works",
      steps: [
        ["Print it on film", "Your whole design, all the colors, in one pass."],
        ["Press it on", "Heat sets it into the shirt and the film peels away."],
        ["Wash it right", "Inside out, cold water, low heat in the dryer."],
      ],
    },
    choose: {
      title: "When it's the right pick",
      rows: [
        ["A handful of shirts", "DTF"],
        ["Names or numbers", "DTF"],
        ["Two dozen or more, one design", "[Screen printing](/screen-printing)"],
        ["A polo or a cap", "[Embroidery](/embroidery)"],
      ],
    },
    sections: [
      {
        heading: "How DTF printing works",
        body: "Your design gets printed onto a special film with a layer of adhesive powder. Then the film is heat-pressed onto the garment and peeled away, leaving the print on the fabric.\n\nThere are no screens, so there's no setup for each color. A six color logo costs the same to print as a one color logo. That makes DTF the easy pick for small orders and full color art.\n\nThe print sits on top of the fabric with a smooth, flexible feel. It stretches with the shirt and holds up in the wash when you follow the care steps.",
      },
    ],
    send: ["Your art", "What it's going on", "How many", "The list of names, if there is one"],
    faqs: [
      {
        q: "Is DTF good for small orders?",
        a: "Yes. With no screens to set up, DTF is often the best value for small runs and one-off designs.",
      },
      {
        q: "How long does a DTF print last?",
        a: "A good DTF print holds up to regular washing. Wash inside out in cold water and skip high heat in the dryer.",
      },
      {
        q: "Can DTF print on polyester?",
        a: "Yes. DTF works on cotton, polyester and blends, including performance shirts.",
      },
      {
        q: "How much does DTF printing cost?",
        a: "It depends on the garment, the print size and the quantity. Send us the design and the list of shirts and we'll put a quote together.",
      },
    ],
    also: "Outfitting a whole team? Everyone can order their own from a [team store](/team-stores).",
    related: ["screen-printing", "custom-t-shirts", "team-stores", "embroidery"],
  },
  {
    slug: "custom-t-shirts",
    group: "apparel",
    navLabel: "T-shirts and work tees",
    blurb: "Custom T-shirts and heavyweight work tees for crews, events and teams.",
    metaTitle: "Custom T-Shirts and Work Tees for Columbus, Ohio Crews",
    metaDescription: "Custom T-shirts in Columbus, Ohio: crew shirts, heavyweight work tees and event shirts, screen printed or DTF printed. Screen printed tees from $14 each.",
    h1: "Custom T-shirts for Columbus crews",
    lede: "The shirt your guys pull on at six in the morning. Your name on the chest, your number on the back.",
    layout: "wear",
    art: "shirt",
    hero: {
      src: "/assets/apparel-tshirts-performance.jpg",
      alt: "Row of T-shirts on a rack in blue, green, yellow, orange, red and white, the front one with a white Tigers print",
    },
    prices: ["screen-printed-tees"],
    optionsTitle: "Pick the tee",
    options: [
      {
        name: "Heavyweight work tees",
        detail: "Thicker cotton that holds up on job sites, with pocket options.",
      },
      {
        name: "Hi-vis tees",
        detail: "Safety green and orange shirts for crews near traffic.",
      },
      {
        name: "Performance tees",
        detail: "Moisture-wicking shirts for hot days outside, sports and 5Ks.",
      },
      {
        name: "Soft blend tees",
        detail: "Lighter, softer shirts people like to wear on the weekend too.",
      },
      {
        name: "Everyday cotton tees",
        detail: "Classic crew necks for events, giveaways and staff shirts. The lowest cost per shirt.",
      },
      {
        name: "Long sleeve tees",
        detail: "Sun protection in summer and a layer in spring and fall.",
      },
    ],
    styles: T_SHIRT_STYLES,
    stylesImage: { src: "/assets/apparel-tshirts-performance.jpg", alt: "Row of T-shirts on a rack in blue, green, yellow, orange, red and white, the front one with a white Tigers print" },
    how: {
      title: "Order for the crew",
      steps: [
        ["Count heads", "Then add a few. New hires show up the week after you order."],
        ["Pick the shirt", "Tell us the work and we'll suggest two or three."],
        ["Approve the proof", "Logo size, shirt color and the phone number on the back."],
      ],
    },
    choose: {
      title: "Which shirt fits the work?",
      body: "Start with how the shirt gets worn. A crew working outside all summer needs something different from a giveaway at a festival.\n\nEveryday cotton tees cost the least and work for events and giveaways. Soft blends feel better and get worn more often, so your logo gets seen more. Heavyweight work tees hold up to job sites and a lot of washing. Performance tees keep crews cooler on hot days.\n\nTell us the job and the budget, and we'll suggest two or three shirts that fit.",
      rows: [
        ["Roofs, concrete and framing", "Heavyweight, with a pocket"],
        ["Near traffic", "Hi-vis"],
        ["Outside in July", "Performance"],
        ["Giveaways and events", "Everyday cotton"],
      ],
    },
    sections: [
      {
        heading: "What goes on the back",
        body: "Put your phone number or website across the shoulders. Neighbors watching your crew work can find you without looking you up.\n\nA light design on a dark shirt needs a layer of white under it. We'll show you on the proof.",
      },
    ],
    send: ["Sizes and how many", "Shirt color", "Your logo", "What goes on the back"],
    faqs: [
      {
        q: "How much do custom T-shirts cost?",
        a: "Screen printed tees start at $14 each. The shirt, the number of colors, the print locations and the quantity set the final price.",
      },
      {
        q: "What's the difference between screen printing and DTF on a T-shirt?",
        a: "Screen printing costs less per shirt on bigger runs of one design. DTF works better for small runs, full color art and different names on each shirt.",
      },
      {
        q: "Can one order have different sizes and colors?",
        a: "Yes. Send a size breakdown. Mixing shirt colors is possible too, and we'll tell you if a design needs adjusting for a darker shirt.",
      },
      {
        q: "Do you have work tees with pockets?",
        a: "Yes. Heavyweight pocket tees are a common pick for crews. The logo can go on the pocket or above it.",
      },
    ],
    also: "Cold mornings call for [hoodies](/custom-hoodies-and-pullovers) and [beanies](/custom-hats).",
    related: ["screen-printing", "dtf-printing", "custom-hoodies-and-pullovers", "custom-hats"],
    industries: ["construction", "roofing", "lawn-care-landscaping", "fleet-and-logistics"],
  },
  {
    slug: "custom-polos",
    group: "apparel",
    navLabel: "Polos",
    blurb: "Embroidered polos for offices, techs and customer-facing staff.",
    metaTitle: "Custom Embroidered Polo Shirts in Columbus, From $29",
    metaDescription: "Custom embroidered polo shirts in Columbus, Ohio for offices, service techs and sales teams. Snag-resistant, moisture-wicking and cotton options. From $29 each.",
    h1: "Embroidered polos for Columbus offices and techs",
    lede: "For the person at the door and the person at the desk. Your logo stitched on the chest, from $29 each, 12 or more.",
    layout: "wear",
    hero: {
      src: "/assets/apparel-polos-golf.jpg",
      alt: "Folded red, green and navy polo shirts with small stitched chest logos, with a navy polo hanging behind them",
    },
    prices: ["embroidered-polos"],
    optionsTitle: "Pick the polo",
    options: [
      {
        name: "Snag-resistant polos",
        detail: "Tough fabric for techs who climb through attics and crawl spaces.",
      },
      {
        name: "Moisture-wicking polos",
        detail: "Performance polos that stay cooler and dry faster in summer.",
      },
      {
        name: "Cotton pique polos",
        detail: "The classic soft polo for the office and front desk.",
      },
      {
        name: "Women's cut polos",
        detail: "Matching styles in a women's fit, so the whole team looks the same.",
      },
      {
        name: "Long sleeve polos",
        detail: "Same look for cooler months.",
      },
      {
        name: "Names and sleeve logos",
        detail: "Each person's name under the logo, or a second logo on the sleeve.",
      },
    ],
    styles: POLO_STYLES,
    stylesImage: { src: "/assets/custom-apparel-polos-hoodies.jpg", alt: "Two polos, a T-shirt and a hoodie with the Buckeye Biz Hub logo" },
    how: {
      title: "Outfit the team",
      steps: [
        ["Split the list", "Field on one side, office on the other."],
        ["Pick the cut", "Men's and women's, in the same color."],
        ["Add names", "Under the logo, if customers should know who's at the door."],
      ],
    },
    choose: {
      title: "Which polo fits your team",
      body: "Techs who work in attics, basements and crawl spaces need a snag-resistant polo. It survives the job and still looks neat at the customer's door.\n\nCrews outside in summer do better in a moisture-wicking polo. Office and front desk staff usually like a soft cotton pique.\n\nMost polos come in men's and women's cuts and a wide run of sizes, so the whole team can match. Tell us who wears them and we'll suggest a few that fit.",
      rows: [
        ["Attics, basements and crawl spaces", "Snag-resistant"],
        ["Outside in summer", "Moisture-wicking"],
        ["Front desk", "Cotton pique"],
        ["A golf outing", "Moisture-wicking"],
      ],
    },
    sections: [
      {
        heading: "Stitched logos that last",
        body: "Polos almost always get [embroidered](/embroidery). A stitched logo looks more professional than ink on a collared shirt, and it holds up to weekly washing.\n\nYour logo gets set up for stitching once, and you approve a proof first. After that, reorders for new hires are quick and match the rest of the team.",
      },
    ],
    send: ["How many people, field and office", "Men's and women's sizes", "Your logo", "Names, if you want them"],
    faqs: [
      {
        q: "Do polos come in matching men's and women's cuts?",
        a: "Yes. Most popular polos come in men's and women's cuts in the same colors.",
      },
      {
        q: "Can polos be screen printed instead?",
        a: "They can, but embroidery looks better on a collared shirt and lasts longer. Most businesses choose embroidery for polos.",
      },
      {
        q: "Can you add each person's name?",
        a: "Yes. Send a list of names with the sizes and each one gets stitched under the logo.",
      },
    ],
    also: "For winter, put the same logo on [jackets and vests](/custom-jackets).",
    related: ["embroidery", "custom-hats", "custom-jackets", "custom-t-shirts"],
    industries: ["dental", "medical-specialty", "real-estate", "auto-dealers"],
  },
  {
    slug: "custom-jackets",
    group: "apparel",
    navLabel: "Jackets",
    blurb: "Soft shells, work jackets, fleece and vests with your logo.",
    metaTitle: "Custom Work Jackets with Your Logo in Columbus, Ohio",
    metaDescription: "Custom jackets in Columbus, Ohio: soft shells, work jackets, fleece, puffers and vests with an embroidered logo or a big back print. Built for Ohio winters.",
    h1: "Custom work jackets for Columbus crews",
    lede: "How cold is the job? A soft shell for estimates and an insulated coat for January are different orders.",
    layout: "wear",
    hero: {
      src: "/assets/apparel-jackets-outerwear.jpg",
      alt: "Navy and red work jackets on a rack in an embroidery shop, the front one with an orange stitched chest logo",
    },
    optionsTitle: "Pick the jacket",
    options: [
      {
        name: "Work jackets",
        detail: "Heavy canvas and insulated jackets for crews outside in the cold.",
      },
      {
        name: "Soft shell jackets",
        detail: "Wind and water resistant, light enough for spring and fall. A favorite for office and sales staff.",
      },
      {
        name: "Vests",
        detail: "Puffer, fleece and soft shell vests over a polo or a hoodie.",
      },
      {
        name: "Fleece jackets",
        detail: "Warm, light and easy to layer.",
      },
      {
        name: "Puffer jackets",
        detail: "Insulated warmth for the coldest weeks.",
      },
      {
        name: "Rain jackets and windbreakers",
        detail: "Light shells for wet days on the job or at the field.",
      },
    ],
    styles: JACKET_STYLES,
    how: {
      title: "Order before it's cold",
      steps: [
        ["Pick one style", "Jackets cost more than shirts, so keep the whole team in the same one."],
        ["Get sizes in the fall", "Popular sizes run out once the cold hits."],
        ["Leave room", "Ask people for the size they'd wear over a hoodie."],
      ],
    },
    choose: {
      title: "Picking a jacket for an Ohio winter",
      body: "Match the jacket to the work. Crews outside all day need an insulated work jacket. Sales teams and office staff get more use out of a soft shell or fleece they can wear to a meeting.\n\nVests are the easy middle ground. They layer over a polo or a hoodie and keep the logo visible.\n\nJackets cost more per piece than shirts, so pick one style for the whole team and order it in a range of sizes.",
      rows: [
        ["On a roof in January", "Insulated work jacket"],
        ["Estimates and meetings", "Soft shell"],
        ["In and out of the truck", "A vest"],
        ["Rain at the ball field", "A shell"],
      ],
    },
    sections: [
      {
        heading: "Embroidered or printed?",
        body: "Most jackets get an [embroidered logo](/embroidery) on the chest. It looks sharp and holds up season after season.\n\nFor a big design or your company name across the back, a print works better. Some jackets have fabrics that are hard to print, so we'll tell you which decoration fits each style and show you a proof first.",
      },
    ],
    send: ["The work, and the weather", "Sizes", "Your logo", "Chest, back or both"],
    faqs: [
      {
        q: "Can you embroider on any jacket?",
        a: "Most jackets, yes. Some waterproof and puffy fabrics need special handling, so we'll confirm what works for the style you pick.",
      },
      {
        q: "Can you put a large logo on the back?",
        a: "Yes. A large back design is usually printed rather than stitched. You see a proof first.",
      },
      {
        q: "How much do custom jackets cost?",
        a: "It depends on the jacket, the decoration and the quantity. Send us the style and the sizes and we'll put a quote together.",
      },
      {
        q: "When's the time to order winter jackets?",
        a: "Early. Jackets take longer to source in popular sizes once the cold hits. Order in the fall so they're ready when you need them.",
      },
    ],
    also: "The logo gets [stitched](/embroidery) on most jackets. For layers under it, see [hoodies](/custom-hoodies-and-pullovers).",
    related: ["embroidery", "custom-hoodies-and-pullovers", "custom-hats", "custom-polos"],
    industries: ["construction", "roofing", "lawn-care-landscaping", "real-estate"],
  },
  {
    slug: "custom-hats",
    group: "apparel",
    navLabel: "Hats and beanies",
    blurb: "Ballcaps, trucker hats and winter beanies with a stitched logo or patch.",
    metaTitle: "Custom Hats, Trucker Caps and Beanies in Columbus, Ohio",
    metaDescription: "Custom hats in Columbus, Ohio: embroidered ballcaps, trucker hats, patch hats and winter beanies with your logo. For crews, teams, schools and giveaways.",
    h1: "Custom hats and beanies for Columbus crews",
    lede: "The one thing everybody keeps. Trucker, fitted or beanie, with your logo stitched on or sewn on as a patch.",
    layout: "wear",
    hero: {
      src: "/assets/custom-hats-headwear.jpg",
      alt: "Black, navy and gray ballcaps and black and red knit beanies, each with the same stitched wheat logo",
    },
    optionsTitle: "Pick the hat",
    options: [
      {
        name: "Trucker hats",
        detail: "Mesh back caps that breathe on hot days. A crew favorite.",
      },
      {
        name: "Structured ballcaps",
        detail: "Classic six panel caps that hold their shape and show off a front logo.",
      },
      {
        name: "Patch hats",
        detail: "A woven, embroidered or leather patch sewn on for a rugged look.",
      },
      {
        name: "Winter beanies",
        detail: "Knit beanies, cuffed or with a pom, for cold mornings on the job.",
      },
      {
        name: "Performance caps",
        detail: "Lightweight caps that wick sweat for summer crews and outdoor events.",
      },
      {
        name: "Unstructured dad hats",
        detail: "Soft, relaxed caps with a low profile.",
      },
    ],
    styles: HAT_STYLES,
    how: {
      title: "Make the logo fit a hat",
      steps: [
        ["Send it", "We look at the small type first. The front of a cap is small and curved."],
        ["Simplify if you have to", "Sometimes the initials or the icon work better than the whole name."],
        ["Pick stitch or patch", "You see a proof on the hat you chose."],
      ],
    },
    choose: {
      title: "Stitched logo or patch?",
      body: "A [logo stitched](/embroidery) straight onto the front of a cap is the classic look. It works best when the logo is simple, because a hat front is small and curved.\n\nA patch sewn onto the front gives a rugged look and handles more detail. Woven patches hold fine detail, embroidered patches have texture, and leather patches look sharp on trucker hats. You see a proof of your logo on the hat before anything gets made.",
      rows: [
        ["A simple logo", "Stitch it"],
        ["Fine detail", "A woven patch"],
        ["A rugged look on a trucker", "A leather patch"],
        ["Cold mornings", "A cuffed beanie"],
      ],
    },
    sections: [
      {
        heading: "Caps for summer, beanies for winter",
        body: "Hats are the item people keep. A good cap gets worn for years, on the job and off it.\n\nIn summer, crews like trucker hats and performance caps that breathe. In winter, a knit beanie with your logo keeps the crew warm and branded. Many businesses order both and hand them out by season.\n\nStructured caps hold their shape and show a front logo best. Unstructured caps look more relaxed. Tell us who wears them and we'll suggest a few styles.",
      },
    ],
    send: ["Your logo", "The style of hat", "Hat colors", "How many"],
    faqs: [
      {
        q: "Can a hat be embroidered with a detailed logo?",
        a: "Yes. A very detailed logo sometimes needs a simpler version to fit a curved hat front, and you approve a proof first.",
      },
      {
        q: "What's the difference between structured and unstructured hats?",
        a: "Structured caps have a stiff front that holds its shape. Unstructured caps are soft and sit lower on the head.",
      },
      {
        q: "Do you make custom beanies?",
        a: "Yes. Cuffed beanies, pom beanies and fleece-lined knits, with a stitched logo or a patch.",
      },
      {
        q: "How much do custom hats cost?",
        a: "It depends on the hat, the decoration and the quantity. Send us your logo and the style and we'll put a quote together.",
      },
    ],
    also: "Hats go out with [T-shirts](/custom-t-shirts) in one order all the time.",
    related: ["embroidery", "custom-t-shirts", "custom-jackets", "promotional-products"],
    industries: ["construction", "roofing", "lawn-care-landscaping", "food-and-beverage"],
  },
  {
    slug: "custom-hoodies-and-pullovers",
    group: "apparel",
    navLabel: "Hoodies and pullovers",
    blurb: "Hoodies, crewnecks and quarter-zips, printed or embroidered.",
    metaTitle: "Custom Hoodies, Crewnecks and Quarter-Zips, Columbus",
    metaDescription: "Custom hoodies, crewnecks and quarter-zip pullovers in Columbus, Ohio, screen printed, embroidered or DTF printed. For crews, teams, schools and staff.",
    h1: "Custom hoodies for Columbus crews, teams and staff",
    lede: "For the crew or to sell? Crews need tough. Merch needs soft. Tell us which.",
    layout: "wear",
    hero: {
      src: "/assets/printing-hoodies.jpg",
      alt: "Black hoodies on wooden hangers, the front one with a small white chest logo",
    },
    optionsTitle: "Pick the layer",
    options: [
      {
        name: "Pullover hoodies",
        detail: "The classic hooded sweatshirt with a front pocket.",
      },
      {
        name: "Zip hoodies",
        detail: "Full zip hoodies that layer over a work shirt.",
      },
      {
        name: "Quarter-zip pullovers",
        detail: "A sharper layer for sales teams, offices and coaches, usually embroidered.",
      },
      {
        name: "Crewneck sweatshirts",
        detail: "A clean, simple sweatshirt for teams, schools and staff.",
      },
      {
        name: "Heavyweight and garment dyed",
        detail: "Thicker, softer sweatshirts people wear long after the event.",
      },
      {
        name: "Performance pullovers",
        detail: "Light, moisture-wicking layers for outdoor work and sports.",
      },
    ],
    styles: PULLOVER_STYLES,
    how: {
      title: "Three things to decide",
      steps: [
        ["Who it's for", "A crew, an office or a fan."],
        ["How big the logo is", "Small on the chest, or across the back."],
        ["How it goes on", "Stitched if it's small, printed if it's big."],
      ],
    },
    choose: {
      title: "Hoodie, crewneck or quarter-zip?",
      body: "Hoodies are the go-to for crews, schools and fans. They take a big print on the back and a logo on the front.\n\nCrewnecks are cleaner and work well for teams and staff. Quarter-zips look sharper and fit offices, sales teams and coaches. They almost always get an embroidered chest logo.\n\nHeavier, softer sweatshirts cost a bit more and get worn a lot longer. If it's a gift, it's worth it.",
      rows: [
        ["Crews, schools and fans", "A hoodie"],
        ["Over a work shirt", "A zip hoodie"],
        ["Sales and office", "A quarter-zip"],
        ["A gift", "Heavyweight, garment dyed"],
      ],
    },
    sections: [
      {
        heading: "Printed or embroidered?",
        body: "For a big design or a school logo across the front or back, screen printing or DTF is the pick. For a small chest logo on a quarter-zip or a crewneck, [embroidery](/embroidery) looks better.\n\nMany orders use both: a stitched chest logo on the front and a printed design on the back. Send us what you have in mind and you'll see a proof first.",
      },
    ],
    send: ["Sizes and how many", "Front, back or both", "Your logo or art", "Crew, team or merch"],
    faqs: [
      {
        q: "Can you print on hoodies?",
        a: "Yes. Hoodies take screen printing, DTF and embroidery. Big designs get printed. Small chest logos often get stitched.",
      },
      {
        q: "What's a quarter-zip pullover?",
        a: "A pullover with a short zipper at the neck. It looks sharper than a hoodie and is popular with sales teams, offices and coaches.",
      },
      {
        q: "How much do custom hoodies cost?",
        a: "It depends on the hoodie, the decoration, the print locations and the quantity. Send us the style and sizes and we'll put a quote together.",
      },
      {
        q: "Can students and parents order their own sizes?",
        a: "Yes. A team or spirit store lets each person order and pay for their own hoodie.",
      },
    ],
    also: "For a school or a league, let people order their own from a [team store](/team-stores).",
    related: ["screen-printing", "embroidery", "custom-jackets", "team-stores"],
    industries: ["construction", "roofing", "lawn-care-landscaping"],
  },
  {
    slug: "team-stores",
    group: "apparel",
    navLabel: "Team and spirit stores",
    blurb: "Online stores for schools, teams and companies. Everyone orders their own sizes.",
    metaTitle: "Team Stores and School Spirit Stores, Columbus, Ohio",
    metaDescription: "Online team stores and school spirit stores for Columbus schools, teams and companies. Everyone picks their own items and sizes. Apparel, decals and more.",
    h1: "Team stores for Columbus schools, teams and companies",
    lede: "No more collecting sizes on a clipboard. Everyone picks their own, pays when they order, and you never touch the cash.",
    layout: "wear",
    hero: {
      src: "/assets/printing-teamwear.jpg",
      alt: "Black, yellow and white polo shirts and a white cap on a gym bench, each with the same blue star",
    },
    optionsTitle: "Pick a store",
    options: [
      {
        name: "Team and league stores",
        detail: "Practice shirts, hoodies and fan gear for a team or a whole league.",
      },
      {
        name: "School spirit stores",
        detail: "Spirit wear in school colors for students, parents and staff.",
      },
      {
        name: "Booster club fundraisers",
        detail: "Spirit wear that raises money for the program.",
      },
      {
        name: "Company stores",
        detail: "A store for your staff to order uniforms and company gear on their own.",
      },
      {
        name: "Spirit decals and magnets",
        detail: "Car decals, window stickers and magnets sold right next to the apparel.",
      },
      {
        name: "Yard signs and banners",
        detail: "Senior night signs, team banners and player signs to round out the store.",
        image: {
          src: "/assets/gallery/sports-yard-sign-football-2026.jpg",
          alt: "Green Go Tigers yard sign with a football and the number 12 in a front yard",
        },
      },
    ],
    how: {
      title: "How a store runs",
      steps: [
        ["Tell us what to sell", "The items, the colors and the designs."],
        ["It opens for a set window", "Usually around a season. Families order and pay online."],
        ["It closes, then it's made", "All in one batch, so there's no box of leftover sizes."],
      ],
    },
    choose: {
      title: "Is a store worth it?",
      rows: [
        ["A whole league or school", "Yes"],
        ["Ten kids on one team", "Send us one list instead"],
        ["You want to raise money", "Yes. Ask how that gets set up"],
        ["New hires all year", "A company store"],
      ],
    },
    sections: [
      {
        heading: "How a team store works",
        body: "You tell us what to sell: the items, the colors and the designs. The store gets built with your logo and opens for a set window, usually around a season or an event.\n\nParents, players or staff shop online, pick their sizes and pay when they order. Nobody collects cash or chases sizes. When the store closes, the orders get made in one batch.\n\nYou don't buy extra stock up front or end up with a box of the wrong sizes.",
      },
      {
        heading: "Company stores for growing teams",
        body: "A company store gives your staff one place to order uniforms and company gear. New hires order their own sizes. Managers stop keeping spreadsheets.\n\nYou pick the approved items and colors so everything stays on brand. Tell us how your team orders today and we'll show you how a store would work for you.",
      },
      {
        heading: "More than shirts",
        body: "Spirit stores can carry more than apparel. Car decals, window stickers, magnets, yard signs and banners sell well next to the hoodies.\n\nWe already make those items for Central Ohio businesses, so they match the apparel with the same logo and colors.",
      },
    ],
    send: [
      "The team or school and the colors",
      "When the season starts",
      "What families want to buy",
      "Your logo or mascot",
    ],
    faqs: [
      {
        q: "Does a team store cost the school anything?",
        a: "Tell us your goals and we'll walk you through the options and any costs before anything gets built.",
      },
      {
        q: "Can a team store raise money?",
        a: "Yes. Many booster clubs and schools use a spirit store as a fundraiser. Ask and we'll explain how it can be set up.",
      },
      {
        q: "How do people get their orders?",
        a: "Orders get made after the store closes. They can be delivered together to the school or team, or shipped, depending on how the store is set up.",
      },
      {
        q: "Can the store sell decals and yard signs?",
        a: "Yes. Car decals, window stickers, magnets, yard signs and banners can sell alongside the apparel.",
      },
    ],
    also: "Need [signs for senior night](/yard-signs-and-signage) or [a banner for the gym](/banners-and-flags)? Same colors, same order.",
    related: ["custom-hoodies-and-pullovers", "decals-and-stickers", "yard-signs-and-signage", "screen-printing"],
  },
];
