// The last section of every product page: one ending per product, so each page
// closes by asking for exactly what that job needs. A test fails if a product
// page has no ending here.

export interface Ending {
  title: string;
  body: string;
}

export const ENDINGS: Record<string, Ending> = {
  // Labels, decals and lettering
  "custom-labels": { title: "Send me the jar, bag or box.", body: "Tell me the label size, how many you need and whether it sees a fridge. I'll match the material and send a price." },
  "decals-and-stickers": { title: "Where is the decal going?", body: "Glass, paint, a laptop or a toolbox each want a different vinyl. Tell me the surface, the size and how many." },
  "vehicle-lettering": { title: "Send me a photo of the truck door.", body: "I lay your name and number out on your own door. You see it before anything is cut, then pick a kit or have me install it." },
  "fleet-wraps": { title: "What do you drive, and how many?", body: "Send the makes, the count and a photo of each kind of truck. I'll tell you which ones your crew can letter and which ones to bid out." },
  "car-magnets": { title: "Check the door with a fridge magnet first.", body: "If it sticks, send me your logo and the door size. If it falls off, the panel is probably aluminum and lettering is the better buy." },
  "window-graphics": { title: "Send me a photo of the glass.", body: "Include the width and height, and your hours if you want them on the door. I'll show you the layout on your own window." },
  "wall-and-floor-graphics": { title: "Got a wall or a floor in mind?", body: "Send a photo, the measurements and what the surface is made of. Smooth paint, brick and sealed concrete all need different film." },

  // Signs, banners and displays
  "yard-signs-and-signage": { title: "How many yards this season?", body: "Tell me how many signs, one side or two, and whether you need stakes. Order a stack so every truck carries a few." },
  "aluminum-signs": { title: "Where will the sign hang?", body: "Give me the size, the wall or post it's going on and what it has to say. I'll tell you which panel holds up there." },
  "a-frame-signs": { title: "What goes on the sidewalk?", body: "Send the message and tell me if it changes often. If it does, I'll price a frame with panels you can swap." },
  "safety-and-parking-signs": { title: "Send me your list of signs.", body: "Wording, size and how many of each. If you're not sure what a lot or a dock needs, send photos and we'll make the list together." },
  "banners-and-flags": { title: "Indoors, or out in the wind?", body: "That decides the material. Send the size, where it hangs and the date you need it up." },
  "trade-show-displays": { title: "When does the show open?", body: "Send me the date, the booth size and your logo. I'll work back from the day you leave." },
  "canvas-and-wall-art": { title: "Send me the picture and the wall.", body: "The original photo file and the width of the wall are enough to start. I'll tell you how big the photo can go before it gets soft." },
  "event-tents": { title: "What's the first event?", body: "Tell me the date, the tent size and what should be printed on the top, the walls or both." },

  // Business printing
  "business-printing": { title: "Send me the whole print list.", body: "Cards, flyers, forms and mailers can be priced together. List what you have now and what's running low." },
  "business-cards-printing": { title: "Running low on cards?", body: "Send your current card or just your name, title and logo. Tell me how many people need them." },
  postcards: { title: "Who's getting the postcard?", body: "Tell me if you're mailing them, handing them out or putting them in the box with an order. That decides the size and the back." },
  "eddm-postcards": { title: "Pick the neighborhoods.", body: "Give me the ZIP codes or streets you want to reach and what you're offering. I'll come back with route counts and a price." },
  "flyers-and-brochures": { title: "One page or a fold?", body: "Send me the words you have, even if they're rough. I'll tell you if it fits a flyer or needs a brochure." },
  "rack-cards": { title: "Where will the cards sit?", body: "A hotel rack, a front counter and a trade show table each call for a different size. Tell me the spot and how many." },
  "door-hangers": { title: "Which streets are you working?", body: "Tell me about how many doors, the offer and when your crew goes out." },
  "letterhead-and-envelopes": { title: "Send me the old letterhead.", body: "A scan or a photo is fine. I'll match it, or bring it in line with your new logo, and price the envelopes with it." },
  "greeting-cards": { title: "How many people on your list?", body: "Tell me the number of cards, the occasion and whether you want envelopes. Add a photo or your logo if it's going on the front." },
  "plastic-cards": { title: "Gift, loyalty or member card?", body: "Tell me what the card has to do and what system reads it, if any. I'll sort out the barcode, stripe or number." },
  "raffle-and-event-tickets": { title: "When's the raffle?", body: "Send the event date, how many tickets and what number to start on. Tell me if you need stubs." },
  "carbonless-forms": { title: "Send me a photo of the form you use now.", body: "Tell me how many copies the customer, the office and the crew each keep. I'll set up the parts and the numbering." },
  "presentation-folders": { title: "What goes inside the folder?", body: "Tell me what you hand over at a sales call. That sets the pockets, the card slit and the size." },
  "catalogs-and-booklets": { title: "About how many pages?", body: "A rough page count, the trim size and how many copies are enough for a price. Pages can shift later." },
  "menus-and-table-tents": { title: "How often does the menu change?", body: "If it's every month, print cheap and often. If it's once a year, laminate it. Send me the current menu and I'll price both." },
  "poster-printing": { title: "How far away will people read it?", body: "Send the size, the number of posters and where they're going up." },
  "magnets-and-calendars": { title: "Fridge, desk or wall?", body: "Tell me where it should live and how many customers get one. Calendars take planning, so start before fall." },

  // Apparel
  "custom-apparel": { title: "Who's wearing it?", body: "A crew on a roof and a front desk need different shirts. Tell me the job, the headcount and your logo." },
  "screen-printing": { title: "Send me the art and a headcount.", body: "The number of ink colors and the number of shirts set the price. A rough count is fine to start." },
  embroidery: { title: "Send me your logo and I'll check the stitches.", body: "Small letters and thin lines can fill in. I'll tell you what will sew clean before you order a stack of polos." },
  "dtf-printing": { title: "Small run with a lot of colors?", body: "That's what DTF is for. Send the art, what it's going on and how many." },
  "custom-t-shirts": { title: "Count heads, then add a few.", body: "Send the sizes, the shirt color and the art. New hires always show up the week after you order." },
  "custom-polos": { title: "Outfitting the office or the field?", body: "Tell me how many people, men's and women's cuts, and where the logo goes." },
  "custom-jackets": { title: "How cold is the job?", body: "A soft shell for estimates and an insulated coat for January are different orders. Tell me the work and the headcount." },
  "custom-hats": { title: "Trucker, fitted or beanie?", body: "Send your logo and pick a style. If it's too detailed for the front of a hat, I'll show you a simpler version." },
  "custom-hoodies-and-pullovers": { title: "For the crew or to sell?", body: "Crews need tough. Merch needs soft. Tell me which, the sizes and what goes on it." },
  "team-stores": { title: "When does the season start?", body: "Tell me the team, the date and what families want to buy. Everyone picks their own items and sizes, so nobody chases a sign-up sheet." },

  // Promo and packaging
  "promotional-products": { title: "What's the event, and who gets one?", body: "Give me the headcount, the budget per person and the date. I'll send a short list instead of a 400-page catalog." },
  packaging: { title: "Send me what goes in the box.", body: "The product's size and weight, how you ship it and how many a month. A photo of what you use now helps." },
  "hang-tags": { title: "What's the tag hanging on?", body: "Tell me the product, the size and if it needs a barcode, a hole or a string." },
  "full-rebrand-kits": { title: "Make the list with me.", body: "Send me the new logo and everything the old one is on. We'll mark what has to change by launch day and what can wait." },
  "custom-coasters": { title: "Bar, brewery or wedding?", body: "Tell me the shape, how many and what's on the back. I owned a brewery, so I've gone through a few cases of these." },

  // More from David
  "website-design": { title: "Send me the site you have now.", body: "Tell me what you wish it did. If a full rebuild is more than you need, I'll say so." },
  "local-seo": { title: "What do you want to show up for?", body: "Give me your business name, your town and the search you care about. I'll look at where you stand before we talk price." },
  "business-consulting": { title: "Tell me what's stuck.", body: "One call. If I'm not the right person for it, I'll tell you that too." },
};
