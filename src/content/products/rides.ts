import type { ProductPage } from "../types";

// Trailers, boats and golf carts (David, Dec 29, 2026). ATVs are a section on the golf cart page.
// No prices yet: David hasn't set any, so these pages say "Get a price".
// Boat number rules: 33 CFR 173.27 and Ohio Administrative Code 1501:47-1-07, both read Dec 29, 2026.
// USDOT marking: 49 CFR 390.21 covers the self-propelled vehicle.

export const RIDE_PAGES: ProductPage[] = [
  {
    slug: "trailer-decals",
    group: "labels",
    navLabel: "Trailer decals",
    blurb: "Your name, phone and what you do, big enough to read from the road.",
    metaTitle: "Custom Trailer Decals and Lettering for Work Trailers",
    metaDescription: "Custom trailer decals for enclosed, landscaping, dump and food trailers. Name, phone and logo. A 48 x 24 pair from $85. We ship anywhere in the US.",
    h1: "Trailer decals people can read from the road",
    lede: "It sits at the curb the whole time you work. Put your name, your number and what you do on the side, and on the back doors too.",
    layout: "decal",
    art: "trailer",
    hero: {
      src: "/photos/diy/trailer-name.jpg",
      alt: "A white enclosed trailer with a large North Fork Plumbing logo and phone number on the side",
    },
    prices: ["trailer-pair"],
    jobs: [
      {
        image: { src: "/photos/jobs/trailer-taped.jpg", alt: "A black trailer in a garage with the lettering, logo and stripe decals taped in place under paper" },
        caption: "Everything goes up with tape first, so you can step back and look.",
      },
      {
        image: { src: "/photos/jobs/trailer-side.jpg", alt: "The same black trailer finished, with Jackets Football, a large M and orange and white stripes" },
        caption: "The same side, finished.",
      },
      {
        image: { src: "/photos/jobs/trailer-door-side.jpg", alt: "The other side of the black trailer, with Jackets Football and a large M to the left of a side door" },
        caption: "The other side has a door, so the layout slides over to miss it.",
      },
    ],
    optionsTitle: "What kind of trailer is it?",
    options: [
      {
        name: "Enclosed trailers",
        detail: "The most room you'll ever get. Logo and phone on both sides, big. A short list of what you do fits under them.",
        image: {
          src: "/assets/decal-opt-vinyl.jpg",
          alt: "Large red and charcoal vinyl logo decal with a phone number on the side of a white enclosed trailer",
        },
      },
      {
        name: "Landscaping and utility trailers",
        detail: "Open rails don't leave much to stick to. Use the solid side boards, the front panel or the gate, and letter the mowers too.",
        image: {
          src: "/assets/decal-opt-equipment.jpg",
          alt: "Red riding mower on a trailer ramp with a white Unit 12 and phone number decal",
        },
      },
      {
        name: "Dump trailers",
        detail: "Ribs break up the side, so the letters go in the flat bays between them. Send a photo and we'll fit the words to the bays.",
      },
      {
        name: "Food and vendor trailers",
        detail: "Your name up high, over the window line. The menu goes on its own panel, so you can change it without redoing the name.",
      },
      {
        name: "Back doors",
        detail: "The driver behind you is stuck there at every light. Phone number first, then your website.",
        image: {
          src: "/photos/diy/trailer-panel.jpg",
          alt: "A white trailer with a navy North Fork Plumbing decal on the side and the phone number on a back door",
          pos: "85% 45%",
        },
      },
      {
        name: "Trailer numbers",
        detail: "Got more than one? Number them on the front corner and the back, so the office knows which one is out.",
      },
    ],
    how: {
      title: "How to measure a trailer",
      steps: [
        ["Take a straight-on photo", "Stand back until the whole side fits. One of each side, and one of the back."],
        ["Measure the flat part", "Width and height of the clear space, in inches. Stop at the door, the vents, the lights and the fender."],
        ["Mark the bumps", "Tell us how far apart the rivets, ribs and seams are. We'll place the letters around the worst of them."],
      ],
      where: "Smooth or lightly riveted sides with the paint in good shape. Corrugated steel, bare rusty metal and chalky paint are poor places for a decal.",
    },
    choose: {
      title: "What's the side made of?",
      rows: [
        ["Smooth panels with no rivets", "The easiest one. Go as big as you like"],
        ["Rivets every few inches", "It can be done, but they need extra work. Send a close-up"],
        ["Ribbed or corrugated sides", "Letter the flat bays, or mount a flat [aluminum sign](/aluminum-signs)"],
        ["A rental or a borrowed trailer", "[Magnets](/car-magnets), if a fridge magnet sticks to it. Aluminum sides won't hold one"],
      ],
    },
    send: [
      "A photo of each side and the back, straight on",
      "Width and height of the flat space, in inches",
      "A close-up of the rivets or ribs",
      "Your name, phone and logo",
    ],
    sections: [
      {
        heading: "What to put on the side of a work trailer",
        body: "Three things: who you are, what you do and how to call you. If your name doesn't say what you do, add it. \"North Fork\" could be anything. \"North Fork Plumbing\" can't.\n\nMake the phone number big. It's the part people need. Leave clear space around it.\n\nSkip the long list of services. Nobody reads ten lines on a trailer that's moving. Pick the two or three jobs you want more of.",
      },
      {
        heading: "Rivets, ribs and seams",
        body: "Vinyl wants to lie flat. Over a rivet it tents up, and a tent is where water and dirt get in. Someone patient can work the vinyl down around each rivet, but it takes time, so do the practice decal first.\n\nWe look at your photo before we lay anything out. Sometimes moving a line two inches keeps a letter off a seam. Sometimes a smaller logo in a clean spot looks better than a big one full of bumps.\n\nIf we think it won't hold, we'll say so before you order.",
      },
      {
        heading: "Do trailers need USDOT numbers?",
        body: "The federal marking rule is written for the vehicle with the engine. That means the USDOT number goes on both sides of the truck doing the pulling. States can have their own rules, so ask FMCSA or your state about your setup.\n\nNeed the numbers for the truck? They're on the [truck lettering page](/vehicle-lettering).",
      },
      {
        heading: "Make the trailer match the truck",
        body: "They go down the road together, so they should look like one company. Use the same logo, the same colors and the same phone number, in the same order.\n\nWe keep your files. If we did the truck, the trailer starts from that layout. If somebody else did it, send us a photo and we'll match it as closely as we can on the proof.",
      },
    ],
    faqs: [
      {
        q: "How much do trailer decals cost?",
        a: "A pair of full-color 48 x 24 decals starts at $85 for smooth, flat sides. Rivets and curves need a film that stretches, and that costs more. Shipping is extra. Send a photo and the measurements and you'll have a price within 24 hours.",
      },
      {
        q: "Can trailer decals go over rivets?",
        a: "Sometimes. Low, widely spaced rivets are workable if you take your time. Tight rows and tall ribs aren't. Send a close-up and we'll tell you before you spend anything.",
      },
      {
        q: "How big should the letters be on a trailer?",
        a: "Bigger than you think. Your name and phone should be easy to read from across a parking lot. We'll show you the layout on a photo of your own trailer, so you can judge it.",
      },
      {
        q: "Is putting a big trailer decal on a two-person job?",
        a: "Yes, get a helper. One person holds the far end while the other works the squeegee. We can also cut a big design into sections that are easier to handle.",
      },
      {
        q: "Do you put decals on trailers for people?",
        a: "We ship them ready for you to put on. If you're around Columbus, Ohio, send a photo and ask us about installing it.",
      },
    ],
    also: "Lettering the truck too? Start with [truck and van lettering](/vehicle-lettering). Running several? See [fleet decal sets](/fleet-decals).",
    related: ["vehicle-lettering", "fleet-decals", "decals-and-stickers", "car-magnets"],
    industries: ["lawn-care-landscaping", "construction", "roofing"],
  },
  {
    slug: "boat-lettering",
    group: "labels",
    navLabel: "Boat lettering and numbers",
    blurb: "Registration numbers, a name for the back, or your business on the side.",
    metaTitle: "Boat Registration Numbers, Boat Lettering and Name Decals",
    metaDescription: "Boat registration numbers in plain block letters, 3 inches or taller. Full-color decals for the boat name start at $45. We ship anywhere in the US.",
    h1: "Boat registration numbers, names and lettering",
    lede: "Numbers for both sides of the bow, a name for the back, or your business on the hull. Spaced and ready to stick on.",
    layout: "decal",
    art: "boat",
    hero: {
      src: "/photos/diy/boat-name.jpg",
      alt: "A white boat on a trailer with registration numbers near the front and the North Fork Plumbing logo toward the back",
    },
    prices: ["boat-name", "boat-business"],
    optionsTitle: "What does the boat need?",
    options: [
      {
        name: "Registration numbers",
        detail: "Two sets, one for each side of the bow. Plain block letters, 3 inches or taller, in a color that stands out from the hull.",
        image: {
          src: "/photos/diy/boat-name.jpg",
          alt: "A white center console boat with dark registration numbers on the front half of the hull",
          pos: "20% 60%",
        },
      },
      {
        name: "A boat name",
        detail: "Across the back, in any style you like. Script, block or your own drawing. Add the home port under it if you want.",
        image: {
          src: "/photos/diy/boat-transom.jpg",
          alt: "The name Second Wind in navy script with a red outline across the back of a white pontoon boat at a dock",
        },
      },
      {
        name: "Your business on the side",
        detail: "For marinas, guides, rental fleets and dock builders. It goes on the back half of the hull, away from the numbers.",
      },
      {
        name: "Rental and fleet numbers",
        detail: "Pontoons, kayaks and jon boats, numbered so the dock knows which one is out.",
      },
    ],
    how: {
      title: "Get the numbers right the first time",
      steps: [
        ["Read them off the registration", "Send us a photo of the card or type the number exactly. We'll put it on a proof, and you check every character."],
        ["Measure the spot", "Length and height of the flat area on each side of the bow, plus a photo of both sides."],
        ["Clean it, then stick it", "Do it on the trailer. Wash off the wax, scum and salt, wipe the spot with alcohol and let it dry."],
      ],
      where: "Clean, smooth gelcoat and painted aluminum. Keep the numbers off the windows. Rough non-skid, bare oxidized aluminum and inflatable tubes need a different answer, so send a photo.",
    },
    choose: {
      title: "What color should the numbers be?",
      rows: [
        ["White or light hull", "Black, navy or dark red"],
        ["Dark hull", "White or silver-gray"],
        ["Stripes or a busy graphic", "A plain spot, or a solid block of color behind the numbers"],
        ["You like a fancy font", "Save it for the boat's name. Numbers have to be plain block"],
      ],
    },
    send: [
      "Your registration number, exactly as it's printed",
      "A photo of both sides of the bow",
      "The boat's name, and a style you like",
      "Hull color and the length of the flat spot",
    ],
    sections: [
      {
        heading: "Boat registration number rules",
        body: "The federal rule, 33 CFR 173.27, is short. The number goes on each side of the front half of the boat. It has to be plain, vertical block characters at least 3 inches tall, in a color that stands out from the hull, and it reads left to right.\n\nSpacing counts too. Leave a gap or a hyphen between the letters and the numbers, as wide as one letter. It looks like OH 1234 AB or OH-1234-AB. Not OH1234AB.\n\nStates add their own rules, including where the registration sticker goes. Check your state's boating agency before you stick anything down. You can read [the federal rule here](https://www.law.cornell.edu/cfr/text/33/173.27).",
      },
      {
        heading: "Ohio boat numbers",
        body: "Ohio's rule follows the federal one: each side of the front half, block characters, at least 3 inches tall, in a color that contrasts with the hull. The three parts are split by hyphens or spaces.\n\nOhio also says no other letters or numbers can go on the front half of the boat. So a business name or a phone number belongs farther back.\n\nThe full wording is in [Ohio Administrative Code 1501:47-1-07](https://codes.ohio.gov/ohio-administrative-code/rule-1501:47-1-07).",
      },
      {
        heading: "Putting a name on the back",
        body: "Look at what's in the way first. Swim ladders, outboards, drain plugs and trim tabs all eat into the space, so take the photo with everything in place.\n\nShort names can go big. Long ones may need two lines or a slight curve to follow the back of the boat. We'll show you the name on your own photo before we cut it.\n\nIf the boat is documented with the Coast Guard, it has its own marking rules for the name and home port. Check those before you pick a size.",
      },
      {
        heading: "Curved hulls",
        body: "The front of a boat curves two ways at once. A long decal wants to run straight, so it can look like it's climbing or diving even when it's level.\n\nTape it up first and step back to the dock. Look at it from where people will see it, move the ends until it looks right, then stick it. The numbers for each side come as their own piece, so you can set one side and match the other.",
      },
    ],
    faqs: [
      {
        q: "What size do boat registration numbers have to be?",
        a: "At least 3 inches tall under the federal rule, in plain block characters. Going a little bigger is fine if the bow has room.",
      },
      {
        q: "Do boat numbers go on both sides?",
        a: "Yes. Each side of the front half of the boat, and both read left to right. We send two sets.",
      },
      {
        q: "Can boat numbers be any color?",
        a: "Any color that stands out from the hull. Dark on a light boat, light on a dark one. If the patrol can't read them from a distance, they aren't doing the job.",
      },
      {
        q: "Will vinyl lettering stay on a boat in the water?",
        a: "Outdoor vinyl on clean, smooth gelcoat holds well above the waterline. Don't put it where it stays underwater. Tell us if the boat lives in the water, and give it time to stick before you launch.",
      },
      {
        q: "How do you take old boat numbers off?",
        a: "Warm them with a hair dryer, lift a corner and pull slowly. Clean off the glue before the new ones go on. The hull may be a different shade underneath, so a slightly bigger set helps cover it.",
      },
      {
        q: "Do you print registration stickers?",
        a: "No. The state issues those. We make the numbers and letters that go next to them.",
      },
    ],
    also: "The boat trailer has room too. See [trailer decals](/trailer-decals). For coolers, gear and giveaways, see [decals and stickers](/decals-and-stickers).",
    related: ["trailer-decals", "decals-and-stickers", "golf-cart-decals", "vehicle-lettering"],
  },
  {
    slug: "golf-cart-decals",
    group: "labels",
    navLabel: "Golf cart and ATV decals",
    blurb: "Cart numbers, course logos, event sponsors, and ATVs with smooth plastic.",
    metaTitle: "Custom Golf Cart Decals, Cart Numbers and Sponsor Decals",
    metaDescription: "Custom golf cart decals: numbered sets for courses and campgrounds, logos, and sponsor decals for outings. ATVs too. We ship anywhere in the US.",
    h1: "Golf cart decals, numbers and sponsor logos",
    lede: "For courses, campgrounds, neighborhoods, events and crews. Number the whole line of carts, or put your logo on one.",
    layout: "decal",
    art: "cart",
    hero: {
      src: "/photos/diy/cart-name.jpg",
      alt: "A white golf cart with the North Fork Plumbing logo and phone number on the cargo box",
    },
    optionsTitle: "Who's driving it?",
    options: [
      {
        name: "Cart numbers",
        detail: "Every cart numbered front and back, so the shop knows which one is still out. Tell us where to start and stop, and which numbers to skip.",
        image: {
          src: "/photos/diy/cart-row.jpg",
          alt: "Four white golf carts in a row with round green number decals, 14 through 17, on the front",
          pos: "80% 45%",
        },
      },
      {
        name: "Course and campground logos",
        detail: "Your logo on the front cowl or the sides, the same spot on every cart.",
      },
      {
        name: "Outing and event sponsors",
        detail: "One sponsor per cart or one on all of them. Ask for removable vinyl, and they come off after the event.",
        image: {
          src: "/photos/diy/cart-sponsor.jpg",
          alt: "The front of golf cart 14 with a decal under the number that reads Hole sponsor: East Main Bakery",
        },
      },
      {
        name: "Your business cart",
        detail: "Job sites, dealer lots and big properties. The cargo box is flat, so that's where the name goes.",
        image: {
          src: "/photos/diy/cart-name.jpg",
          alt: "The flat white cargo box on a golf cart with the North Fork Plumbing logo and phone number",
          pos: "85% 60%",
        },
      },
      {
        name: "ATVs and side-by-sides",
        detail: "Farm, ranch and crew machines: a unit number, a name or a logo on the smooth plastic.",
        art: "atv",
      },
    ],
    how: {
      title: "Numbering a line of carts",
      steps: [
        ["Count the carts", "Tell us how many, the first number and any to leave out. Note the make if you have more than one kind."],
        ["Pick two spots", "Front cowl and back body work for most carts. Send a photo of one cart from each end."],
        ["Do one first", "Put the first set on, stand where the staff stands and see if you can read it. Then do the rest."],
      ],
      where: "Smooth, glossy body panels, the cargo box and the windshield edge. Skip the textured bumpers, the seat base and anything that flexes.",
    },
    choose: {
      title: "Stay on, or come off?",
      rows: [
        ["Numbers that stay for good", "Outdoor vinyl with a laminate, so washing doesn't wear it"],
        ["Sponsors for one weekend", "Removable vinyl. Take it off soon after the event"],
        ["A rental fleet you'll trade in", "Tell us the date. We'll pick a vinyl that comes off when the carts go back"],
        ["Sponsors at the tees too", "[Yard signs](/yard-signs-and-signage) on stakes, printed on both sides"],
      ],
    },
    send: [
      "How many carts, and the numbers you want",
      "A photo of one cart from the front, side and back",
      "Your logo, or the sponsors' logos",
      "The event date, if there is one",
    ],
    sections: [
      {
        heading: "Sponsor decals for a golf outing",
        body: "Sell the carts as a sponsor spot. Every foursome looks at the front of the cart all day, and the sponsor gets seen on every hole.\n\nCollect the logos early, because one missing logo holds up the whole set. Ask each sponsor for the original art file, and send them to us in one batch. We'll put every one on a proof so you can check the names before we print.\n\nThe rest of the outing can match: hole signs, a welcome [banner](/banners-and-flags) and a [tent](/event-tents) for the sign-in table.",
      },
      {
        heading: "Which parts of a golf cart hold a decal",
        body: "The front cowl and the back body are the best spots. They're smooth, they're painted or molded glossy, and people see them.\n\nThe front curves, so a wide logo can wrinkle at the ends. We'll size it to the flattest part. The roof is out of sight on most carts, and the plastic around the wheels gets scraped and sprayed with grit.\n\nWax and plastic shine keep vinyl from sticking. Wash the spot and wipe it with alcohol first.",
      },
      {
        heading: "ATV and UTV decals",
        body: "ATVs depend on the plastic. Smooth, glossy panels hold a decal. Rough, grainy plastic often won't, no matter how well you clean it. Run your thumb over it. If it feels like an orange peel, send us a photo before you spend anything.\n\nWe make names, unit numbers and logos for farms, crews, rental outfits and hunting properties. We don't make full race graphics kits cut to a model. For those, go to a shop that has the pattern for your machine.\n\nPut the number where mud and boots don't reach. The front cowl and the sides of the cargo bed on a side-by-side are good places to start.",
      },
    ],
    faqs: [
      {
        q: "How much do golf cart decals cost?",
        a: "It depends on the size, how many carts and whether it's numbers or full-color logos. Tell us the count and send a photo, and you'll have a price within 24 hours.",
      },
      {
        q: "Can every golf cart have a different number?",
        a: "Yes. Give us the first and last number and any you want to skip. We'll show the full list on the proof, so nothing gets doubled.",
      },
      {
        q: "Do golf cart sponsor decals come off after the event?",
        a: "Yes. Ask for removable vinyl, warm it with a hair dryer and peel it slowly. Do it soon after. Leave one in the sun all summer and it gets harder. Tell us the event date and we'll match the vinyl to it.",
      },
      {
        q: "Will a decal stick to ATV plastic?",
        a: "To smooth, glossy plastic, yes. To rough plastic, often not. Send a close-up and we'll tell you before you order.",
      },
      {
        q: "Can you make decals for just one cart?",
        a: "Yes. One cart is fine. Send a photo and what you want it to say.",
      },
    ],
    also: "Got a truck to match? See [truck and van lettering](/vehicle-lettering). Pulling the cart on a trailer? See [trailer decals](/trailer-decals).",
    related: ["yard-signs-and-signage", "banners-and-flags", "decals-and-stickers", "trailer-decals"],
  },
];
