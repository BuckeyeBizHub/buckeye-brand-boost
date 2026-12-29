import type { Faq } from "@/content/types";
import { KIT_PRICE_NOTE, WRAP_ANSWERS } from "@/content/diy-kits";
import { breadcrumbLd, faqLd } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { CtaBand, Crumbs } from "@/components/site/blocks";
import { WRAP } from "@/components/site/product";
import { JsonLd, WithLinks } from "@/components/site/ui";

const GROUPS: { id: string; heading: string; items: Faq[] }[] = [
  {
    id: "decals",
    heading: "Putting decals on yourself",
    items: [
      { q: "Can you really put a decal on yourself?", a: "Yes, if the surface is flat, smooth and clean. Glass is the easiest place to start. Flat truck doors, tailgates and trailer sides work too." },
      { q: "What's transfer tape?", a: "It's the layer on top that holds cut letters in line. Your whole name comes already spaced, so you place one piece instead of every letter. Press it down, peel the tape off, and the letters stay. Not every job has it. A lot of printed decals go on like a big sticker." },
      { q: "What tools come in the box?", a: "A truck door kit has a felt-edge squeegee, masking tape, alcohol wipes, a practice decal, a placement sheet and step cards. A shop door kit adds a plastic scraper for old lettering. You bring soap, water, a clean towel and a tape measure." },
      { q: "What are the steps?", a: "Six of them. Clean it. Tape it up and step back. Run one strip of tape across the top as a hinge. Peel the paper off the back. Squeegee from the center out. Peel off the transfer tape. [See the pictures](/diy-decal-kits)." },
      { q: "What if one gets messed up?", a: "We cut that one decal again free, once per kit. There's a practice decal in the box too, so try that one first." },
      { q: "What does a kit cost?", a: `Truck door and shop door kits start at $99. ${KIT_PRICE_NOTE}` },
      { q: "Does this work for a whole fleet?", a: "Yes. A set for 5 trucks starts at $645, with one numbered bag for each truck. Start with one, then do the rest. [See fleet sets](/fleet-decals)." },
      { q: "When is it better to have it installed?", a: "Rivets, deep curves, peeling paint, or anything you can't reach from the ground. Send a photo and we'll tell you. We install truck door and shop door decals around Columbus." },
      { q: "Will a decal hurt the paint?", a: "On factory paint in good shape, vinyl that's put on and taken off the right way generally won't. Repainted panels and peeling clear coat are the exception. On a lease, check your terms first." },
    ],
  },
  {
    id: "printing",
    heading: "Printing, signs and shirts",
    items: [
      { q: "What do you print?", a: "Banners, flags, tents, yard signs, cards, work orders, mailers, shirts, hats, stickers, labels and a lot more. [Here's the full list](/services)." },
      { q: "Vinyl banner or mesh?", a: "Vinyl on a wall, a stage or a table. Mesh on a windy fence, because the wind goes through it. [More on banners](/banners-and-flags)." },
      { q: "What size are the yard signs?", a: "18 x 24 inches on corrugated plastic is the standard. 10 start at $95, printed on both sides with stakes. [See yard signs](/yard-signs-and-signage)." },
      { q: "Can you copy an old work order?", a: "Yes. Send us a photo. We rebuild it with your logo in 2, 3 or 4 parts, numbered if you want. [See work orders](/carbonless-forms)." },
      { q: "Embroidery or screen printing?", a: "Embroidery for polos, hats and jackets. Screen printing for T-shirts, 24 or more. A handful of shirts or a photo is a job for DTF. [See shirts](/custom-apparel)." },
      { q: "What kind of file works best?", a: "A print-ready PDF is best. AI, EPS and large PNG or JPG files work too. If all you have is a photo of the old one, send that." },
      { q: "Can you help with the design?", a: "Yes. Layout and setup are free on your first order. Logo design is priced separately. Send your logo and what it needs to say, or a sketch." },
    ],
  },
  {
    id: "ordering",
    heading: "Ordering",
    items: [
      { q: "How does getting a price work?", a: "Fill out [the form](/contact), call or text (614) 561-3358, or email david@buckeyebizhub.com. You'll have a price within 24 hours, or the questions we need answered to get you one." },
      { q: "Is there a minimum?", a: "It depends on the item. Signs and banners can be a single piece. Printed tees start at 24 and stitched polos at 12. Ask and we'll tell you for yours." },
      { q: "Do you send a proof before you make it?", a: "Yes. You approve a proof before we make anything. If what you get doesn't match the proof you approved, we redo it free." },
      { q: "How long does it take?", a: "Most printing gets to you in 3 to 10 days, depending on the design and the card stock. Signs, shirts and decals depend on the item and how many. Either way, we'll give you the date when you order. In a time crunch? Tell us first and we'll help you choose what fits." },
      { q: "Do you ship?", a: "Yes, anywhere in the US. It shows up ready to hang, hand out or put on. Installing is the one thing we only do around Columbus." },
      { q: "How do reorders work?", a: "We keep your file, so the next one matches the first one. Tell us what's low and how many." },
      { q: "What are the ways to pay?", a: "Credit card, ACH bank transfer or business check. Net payment terms are available for established customers." },
      { q: "Do you have a shop to visit?", a: "No. We're home-based. Call, text or email and we'll take it from there." },
    ],
  },
  { id: "wraps", heading: "Full wraps", items: [{ q: WRAP_ANSWERS[0].q, a: `${WRAP_ANSWERS[0].a} [Send photos](/vehicle-wraps).` }] },
];

export default function FAQ() {
  return (
    <>
      <JsonLd
        data={[
          faqLd(GROUPS.flatMap((g) => g.items)),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />
      <section className={cn(WRAP, "pb-9 pt-7 md:pb-12 md:pt-10")}>
        <Crumbs items={[{ name: "Home", href: "/" }, { name: "FAQ" }]} />
        <h1 className="text-[clamp(2.4rem,5.4vw,4.6rem)]">Questions people ask before they order</h1>
        <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[1.1rem] font-semibold">
          {GROUPS.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
                {g.heading}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <div className={cn(WRAP, "pb-14 md:pb-20")}>
        {GROUPS.map((g) => (
          <section key={g.id} id={g.id} className="grid gap-x-14 gap-y-6 border-t-[3px] border-ink py-10 md:grid-cols-[1fr_2fr] md:py-14">
            <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)] md:sticky md:top-28 md:self-start">{g.heading}</h2>
            <div>
              {g.items.map((f) => (
                <div key={f.q} className="border-b border-ink/40 py-5 first:pt-0 last:border-0">
                  <h3 className="text-[1.35rem] leading-tight tracking-[-0.01em]">{f.q}</h3>
                  <p className="mt-2 max-w-[66ch] text-[1.08rem] text-body">
                    <WithLinks text={f.a} />
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <CtaBand title="Didn't see yours?" body="Ask us. We answer every one." />
    </>
  );
}
