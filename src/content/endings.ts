// The last section of every product page: one ending per product, so each page
// closes by asking for exactly what that job needs. A test fails if a product
// page has no ending here.

export interface Ending {
  title: string;
  body: string;
}

export const ENDINGS: Record<string, Ending> = {
  // Labels, decals and lettering
  "custom-labels": { title: "What are you putting your number on?", body: "A water heater, a panel, a box or a bag. Send a photo, the size and about how many, and we'll match the material." },
  "decals-and-stickers": { title: "Where is the decal going?", body: "Glass, paint, a laptop or a toolbox each want a different vinyl. Tell us the surface, the size and how many." },
  "vehicle-lettering": { title: "Send us a photo of the truck door.", body: "We lay your name and number out on your own door. You see it before anything is cut." },
  "fleet-decals": { title: "What do you drive, and how many?", body: "Send the makes, the count and a photo of each kind of truck. We'll tell you which ones your crew can do, and price the set." },
  "trailer-decals": { title: "Send us a photo of the trailer.", body: "Stand back until the whole side fits, and add the width and height. You'll see your name on your own trailer before we cut anything." },
  "boat-lettering": { title: "Send us your number and a photo of the bow.", body: "Got a name for the back? Send that too. You check every letter and number on the proof before we cut it." },
  "golf-cart-decals": { title: "How many carts, and what goes on them?", body: "Numbers, a logo or a sponsor. Send the count and a photo of one cart, and we'll send back a price." },
  "car-magnets": { title: "Check the door with a fridge magnet first.", body: "If it sticks, send us your logo and the door size. If it falls off, the panel is probably aluminum and lettering is the better buy." },
  "window-graphics": { title: "Send us a photo of the glass.", body: "Include the width and height, and your hours if you want them on the door. We'll show you the layout on your own window." },
  "frosted-window-film": { title: "Which glass needs some privacy?", body: "Send a photo of it with the width and height. Tell us who sits behind it and which way they face. We'll show you the film on your own glass." },
  "window-perf": { title: "Is it a truck or a storefront?", body: "Send a straight-on photo of the glass with the width and height. We'll lay your ad out on it so you can see it before we print." },
  "window-clings": { title: "What's the next sale?", body: "Tell us what it should say, the size and the day it goes up. Doing four a year? Send all four." },
  "custom-wallpaper": { title: "How big is the wall?", body: "Send the width, the height and a photo of the room. Add your picture or pattern if you have one. We'll show it to you on that wall." },
  "wall-and-floor-graphics": { title: "Got a wall or a floor in mind?", body: "Send a photo, the measurements and what the surface is made of. Smooth paint, brick and sealed concrete each need a different film." },

  // Signs, banners and displays
  "yard-signs-and-signage": { title: "How many yards this season?", body: "Tell us how many signs, one side or two, and whether you need stakes. Order a stack so every truck carries a few." },
  "aluminum-signs": { title: "Where will the sign hang?", body: "Give us the size, the wall or post it's going on and what it has to say. We'll tell you which panel holds up there." },
  "office-door-signs": { title: "Who needs a sign?", body: "Send the names, the titles and a photo of the hallway. We'll lay out the whole set so you can check every name before we make it." },
  "a-frame-signs": { title: "What goes on the sidewalk?", body: "Send the message and tell us if it changes often. If it does, we'll price a frame with panels you can swap." },
  "safety-and-parking-signs": { title: "Send us your list of signs.", body: "Wording, size and how many of each. Not sure what a lot or a dock needs? Send photos of it." },
  "banners-and-flags": { title: "Indoors, or out in the wind?", body: "Send the size, a photo of the spot and the date you need it up." },
  "trade-show-displays": { title: "When does the show open?", body: "Send us the date, the booth size and your logo. We'll work back from the day you leave." },
  "custom-table-covers": { title: "6 ft or 8 ft?", body: "Send the table size, your logo and the day you need it. We'll lay it out on the cloth and send you a proof." },
  "canvas-and-wall-art": { title: "Send us the picture and the wall.", body: "The original photo file and the width of the wall are enough to start. We'll tell you how big the photo can go before it gets soft." },
  "event-tents": { title: "What's the first event?", body: "Tell us the date, the tent size and what should be printed on the top, the walls or both." },

  // Business printing
  "business-printing": { title: "Send us the whole print list.", body: "Cards, flyers, forms and mailers can be priced together. List what you have now and what's running low." },
  "business-cards-printing": { title: "Running low on cards?", body: "Send your current card or just your name, title and logo. Tell us how many people need them." },
  postcards: { title: "Who's getting the postcard?", body: "Tell us if you're mailing them, handing them out or putting them in the box with an order. That decides the size and the back." },
  "eddm-postcards": { title: "Pick the neighborhoods.", body: "Give us the ZIP codes or streets you want to reach and what you're offering. We'll come back with route counts and a price." },
  "flyers-and-brochures": { title: "One page or a fold?", body: "Send us the words you have, even if they're rough. We'll tell you if it fits a flyer or needs a brochure." },
  "rack-cards": { title: "Where will the cards sit?", body: "A hotel rack, a front counter and a trade show table each call for a different size. Tell us the spot and how many." },
  "door-hangers": { title: "Which streets are you working?", body: "Tell us about how many doors, the offer and when your crew goes out." },
  "letterhead-and-envelopes": { title: "Send us the old letterhead.", body: "We'll match it, or bring it in line with your new logo, and price the envelopes with it." },
  "greeting-cards": { title: "How many people on your list?", body: "Tell us the number of cards, the occasion and whether you want envelopes. Add a photo or your logo if it's going on the front." },
  "plastic-cards": { title: "Gift, loyalty or member card?", body: "Tell us what the card has to do and what system reads it, if any. We'll sort out the barcode, stripe or number." },
  "raffle-and-event-tickets": { title: "When's the raffle?", body: "Send the event date, how many tickets and what number to start on. Tell us if you need stubs." },
  "carbonless-forms": { title: "Send us a photo of the form you use now.", body: "Tell us how many copies the customer, the office and the crew each keep. We'll set up the parts and the numbering." },
  "presentation-folders": { title: "What goes inside the folder?", body: "Tell us what you hand over at a sales call. That sets the pockets, the card slit and the size." },
  "catalogs-and-booklets": { title: "About how many pages?", body: "A rough page count, the trim size and how many copies are enough for a price. Pages can shift later." },
  "menus-and-table-tents": { title: "Send us the menu you use now.", body: "Tell us how many tables and how often the prices move. We'll price paper and laminated." },
  "poster-printing": { title: "Where's the poster going up?", body: "Send the size, how many, and a photo of the spot if you're not sure it fits." },
  "magnets-and-calendars": { title: "How many customers get one?", body: "Give us the count and where it should live. Calendars take planning, so start before fall." },

  // Apparel
  "custom-apparel": { title: "Send us the crew list.", body: "The job, the headcount and your logo. We'll suggest a shirt for each." },
  "screen-printing": { title: "Send us the art and a headcount.", body: "The number of ink colors and the number of shirts set the price. A rough count is fine to start." },
  embroidery: { title: "Send us your logo and we'll check the stitches.", body: "Small letters and thin lines can fill in. We'll tell you what will sew clean before you order a stack of polos." },
  "dtf-printing": { title: "Small run with a lot of colors?", body: "That's what DTF is for. Send the art, what it's going on and how many." },
  "custom-t-shirts": { title: "How many on the crew?", body: "Send the sizes, the shirt color and the art." },
  "custom-polos": { title: "Outfitting the office or the field?", body: "Tell us how many people, men's and women's cuts, and where the logo goes." },
  "custom-jackets": { title: "How many jackets, and when?", body: "Tell us the work, the headcount and the first cold morning you need them for." },
  "custom-hats": { title: "Trucker, fitted or beanie?", body: "Send your logo and pick a style. If it's too detailed for the front of a hat, we'll show you a simpler version." },
  "custom-hoodies-and-pullovers": { title: "What goes on the hoodie?", body: "Send the art, the sizes and the date you need them." },
  "team-stores": { title: "When does the season start?", body: "Tell us the team, the date and what families want to buy. Everyone picks their own items and sizes, so nobody chases a sign-up sheet." },

  // Promo and packaging
  "promotional-products": { title: "When's the event?", body: "Give us the headcount, the budget per person and the date." },
  packaging: { title: "Send us what goes in the box.", body: "The product's size and weight, how you ship it and how many a month. A photo of what you use now helps." },
  "hang-tags": { title: "What's the tag hanging on?", body: "Tell us the product, the size and if it needs a barcode, a hole or a string." },
  "full-rebrand-kits": { title: "Make the list with us.", body: "Send us the new logo and everything the old one is on. We'll mark what has to change by launch day and what can wait." },
  "custom-coasters": { title: "Bar, brewery or wedding?", body: "Tell us the shape, how many and what's on the back. David owned a brewery, so we've gone through a few cases of these." },

  // More from David
  "website-design": { title: "Send us the site you have now.", body: "Tell us what you wish it did. If a full rebuild is more than you need, we'll say so." },
  "local-seo": { title: "What do you want to show up for?", body: "Give us your business name, your town and the search you care about. We'll look at where you stand before we talk price." },
  "business-consulting": { title: "Tell us what's stuck.", body: "One call. If we're not the right fit, we'll tell you that too." },
};
