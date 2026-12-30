// The parts of a product page. ProductPageView puts them in a different order,
// with a different look, for each page type.
import Link from "next/link";
import type { ReactNode } from "react";
import { STEPS } from "@/content/diy-kits";
import { PRICES, formatPrice, type PriceKey } from "@/content/prices";
import type { Img, ProductOption, ProductPage } from "@/content/types";
import { responsive } from "@/lib/responsive-image";
import { cn } from "@/lib/utils";
import TryName from "@/components/diy/TryName";
import { Paragraphs, WithLinks } from "./ui";

export const WRAP = "mx-auto w-full max-w-[1320px] px-5 lg:px-10";
export const H2 = "text-[clamp(1.95rem,3.9vw,3.1rem)]";

/** One band of the page. */
export function Band({ tone = "white", rule, className, children }: { tone?: "white" | "grey" | "green" | "ink" | "blue"; rule?: boolean; className?: string; children: ReactNode }) {
  const bg = { white: "bg-white text-ink", grey: "bg-cream text-ink", green: "bg-[hsl(var(--green))] text-white", ink: "bg-ink text-white", blue: "bg-[hsl(var(--blue))] text-white" }[tone];
  return (
    <section className={bg}>
      <div className={cn(WRAP, "py-14 md:py-20", rule && "relative before:absolute before:inset-x-5 before:top-0 before:h-[3px] before:bg-ink lg:before:inset-x-10", className)}>{children}</div>
    </section>
  );
}

export function Photo({ img, sizes, className, eager }: { img: Img; sizes: string; className?: string; eager?: boolean }) {
  return (
    <img
      src={img.src}
      {...responsive(img.src, sizes)}
      alt={img.alt}
      loading={eager ? undefined : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={cn("block w-full bg-cream object-cover", className)}
      style={img.pos ? { objectPosition: img.pos } : undefined}
    />
  );
}

/** "from $99" with what it buys. */
export function StartPrice({ k, className }: { k: PriceKey; className?: string }) {
  const p = PRICES[k];
  return (
    <p className={className}>
      <span className="block text-[1.05rem] font-bold leading-tight">{p.item}</span>
      <span className="font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-none text-brand">
        <span className="text-[0.5em]">from </span>
        {formatPrice(p)}
      </span>
      <span className="mt-1 block max-w-[30ch] text-[0.95rem] leading-snug text-muted-foreground">{p.spec}</span>
    </p>
  );
}

/** An option's photo, or the product picture with the typed name on it. `ratio` is an aspect class. */
function OptionPhoto({ o, ratio, className }: { o: ProductOption; ratio: string; className?: string }) {
  return o.art ? (
    <TryName art={o.art} input={false} className={cn("relative [&_.tn]:h-full [&_svg]:absolute [&_svg]:inset-0", ratio, className)} />
  ) : (
    <Photo img={o.image!} sizes="(min-width: 768px) 45vw, 100vw" className={cn(ratio, className)} />
  );
}

function OptionName({ o }: { o: ProductOption }) {
  return o.href ? (
    <Link href={o.href} className="underline decoration-brand decoration-[3px] underline-offset-[6px] hover:text-brand">
      {o.name}
    </Link>
  ) : (
    <>{o.name}</>
  );
}

/** The options as rows with a heavy rule between them, in the order they were written. */
export function OptionRows({ options, flip }: { options: ProductOption[]; flip?: boolean }) {
  return (
    <ul className="border-b-[3px] border-ink">
      {options.map((o) =>
        o.image || o.art ? (
          <li key={o.name} className={cn("grid gap-x-12 gap-y-5 border-t-[3px] border-ink pb-9 pt-6 md:items-center md:py-8", flip ? "md:grid-cols-[1.25fr_1fr]" : "md:grid-cols-[1fr_1.25fr]")}>
            <OptionPhoto o={o} ratio="aspect-[16/10]" className={cn(flip && "md:order-2")} />
            <div>
              <h3 className="text-[clamp(1.6rem,3vw,2.3rem)]">
                <OptionName o={o} />
              </h3>
              <p className="mt-3 max-w-[46ch] text-lg text-body">{o.detail}</p>
            </div>
          </li>
        ) : (
          <li key={o.name} className={cn("grid gap-x-12 gap-y-2 border-t-[3px] border-ink py-6 md:items-baseline", flip ? "md:grid-cols-[1.25fr_1fr]" : "md:grid-cols-[1fr_1.25fr]")}>
            <h3 className="text-[clamp(1.5rem,2.4vw,1.9rem)]">
              <OptionName o={o} />
            </h3>
            <p className="max-w-[46ch] text-lg text-body">{o.detail}</p>
          </li>
        ),
      )}
    </ul>
  );
}

/** Options without photos: name on the left, what it's good for on the right. */
export function OptionLines({ options }: { options: ProductOption[] }) {
  return (
    <dl className="border-b-[3px] border-ink">
      {options.map((o) => (
        <div key={o.name} className="grid gap-x-12 gap-y-1.5 border-t-[3px] border-ink py-5 md:grid-cols-[1fr_1.25fr] md:items-baseline">
          <dt className="font-display text-[1.45rem] leading-tight">
            <OptionName o={o} />
          </dt>
          <dd className="max-w-[56ch] text-[1.08rem] text-body">{o.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Two or three across, photo on top. For garments, booths and tickets. */
export function OptionGrid({ options, cols = 3 }: { options: ProductOption[]; cols?: 2 | 3 }) {
  const photos = options.filter((o) => o.image || o.art);
  // One photo alone leaves a hole in the grid, so it goes in as a line with the rest.
  const withPhoto = photos.length > 1 ? photos : [];
  const plain = withPhoto.length ? options.filter((o) => !o.image && !o.art) : options;
  return (
    <>
      {withPhoto.length > 0 && (
        <ul className={cn("mb-12 grid gap-x-8 gap-y-10 sm:grid-cols-2", cols === 3 && withPhoto.length !== 2 && withPhoto.length !== 4 && "lg:grid-cols-3")}>
          {withPhoto.map((o) => (
            <li key={o.name}>
              <OptionPhoto o={o} ratio="aspect-[4/3]" />
              <h3 className="mt-4 text-[1.55rem]">
                <OptionName o={o} />
              </h3>
              <p className="mt-2 max-w-[46ch] text-body">{o.detail}</p>
            </li>
          ))}
        </ul>
      )}
      {plain.length > 0 && (
        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {plain.map((o) => (
            <li key={o.name} className="border-t-[3px] border-ink pt-4">
              <h3 className="text-[1.35rem]">
                <OptionName o={o} />
              </h3>
              <p className="mt-2 text-body">{o.detail}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** Real jobs, in a row with a line under each. */
export function JobPhotos({ jobs }: { jobs: NonNullable<ProductPage["jobs"]> }) {
  return (
    <ul className={cn("grid gap-x-8 gap-y-10", jobs.length > 1 && "sm:grid-cols-2", jobs.length === 3 && "lg:grid-cols-3")}>
      {jobs.map((j) => (
        <li key={j.image.src} className={cn(jobs.length === 1 && "max-w-[860px]")}>
          <Photo img={j.image} sizes="(min-width: 640px) 45vw, 100vw" className="aspect-[4/3]" />
          <p className="mt-4 max-w-[46ch]">{j.caption}</p>
        </li>
      ))}
    </ul>
  );
}

type How = NonNullable<ProductPage["how"]>;

/** Three real steps. `look` changes with the page type. */
export function Steps({ how, look }: { how: How; look: "big" | "line" | "side" }) {
  if (how.six) {
    return (
      <>
        <h2 className={cn(H2, "mb-10 max-w-3xl")}>{how.title}</h2>
        <ol className="grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-3 lg:gap-x-9">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Photo img={{ src: s.img, alt: s.alt }} sizes="(min-width: 1024px) 30vw, 50vw" className="aspect-[4/3]" />
              <h3 className="mt-3 text-[clamp(1.1rem,2.2vw,1.5rem)]">
                {i + 1}. {s.title}
              </h3>
              <p className="mt-1.5 text-[1rem] leading-snug opacity-90">{s.text}</p>
            </li>
          ))}
        </ol>
        <Where how={how} />
      </>
    );
  }
  const steps = how.steps ?? [];
  if (look === "side") {
    return (
      <div className="grid gap-x-16 gap-y-8 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className={H2}>{how.title}</h2>
          <Where how={how} />
        </div>
        <ol>
          {steps.map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[2.4rem_1fr] gap-x-4 border-t-[3px] border-current py-5 last:border-b-[3px]">
              <span className="font-display text-[1.9rem] leading-none" aria-hidden>
                {i + 1}
              </span>
              <div>
                <h3 className="text-[1.45rem]">{t}</h3>
                <p className="mt-1.5 text-[1.08rem]">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    );
  }
  return (
    <>
      <h2 className={cn(H2, "mb-10 max-w-3xl")}>{how.title}</h2>
      <ol className={cn("grid gap-x-10 gap-y-9 md:grid-cols-3", look === "line" && "md:gap-x-0")}>
        {steps.map(([t, d], i) => (
          <li key={t} className={cn(look === "line" ? "border-t-[3px] border-current pt-5 md:pr-10" : "")}>
            {look === "big" && (
              <span className="mb-2 block font-display text-[4.6rem] leading-[0.85]" aria-hidden>
                {i + 1}
              </span>
            )}
            <h3 className="text-[1.55rem]">{t}</h3>
            <p className="mt-2 max-w-[38ch] text-[1.08rem]">{d}</p>
          </li>
        ))}
      </ol>
      <Where how={how} />
    </>
  );
}

function Where({ how }: { how: How }) {
  const text = how.where ?? how.note;
  if (!text) return null;
  return (
    <p className="mt-9 max-w-[62ch] text-[1.08rem]">
      {how.where && <b>Where it works: </b>}
      {text}
    </p>
  );
}

/** "When this, pick that." The question people get wrong, answered plainly. */
export function Choose({ choose, look = "table" }: { choose: NonNullable<ProductPage["choose"]>; look?: "table" | "stack" }) {
  const rows = (
    <dl className="self-start border-b-[3px] border-ink">
      {choose.rows.map(([when, pick]) => (
        <div key={when} className="grid grid-cols-[1fr_1fr] items-baseline gap-x-5 border-t-[3px] border-ink py-4 sm:gap-x-10">
          <dt className="text-[1.05rem] leading-snug">{when}</dt>
          <dd className="text-[1.12rem] font-bold leading-snug">
            <WithLinks text={pick} />
          </dd>
        </div>
      ))}
    </dl>
  );
  if (look === "stack" || !choose.body) {
    return (
      <>
        <h2 className={cn(H2, "mb-8 max-w-3xl")}>{choose.title}</h2>
        {rows}
        {choose.body && (
          <div className="mt-9 gap-x-14 text-[1.0625rem] leading-relaxed text-body md:columns-2">
            <Paragraphs text={choose.body} />
          </div>
        )}
      </>
    );
  }
  return (
    <div className="grid gap-x-16 gap-y-9 lg:grid-cols-[1fr_1.1fr]">
      <h2 className={cn(H2, "lg:col-span-2")}>{choose.title}</h2>
      {rows}
      <div className="text-[1.0625rem] leading-relaxed text-body">
        <Paragraphs text={choose.body} />
      </div>
    </div>
  );
}

/** The longer sections: heading on the left, words on the right, a rule above each. */
export function Reading({ sections }: { sections: ProductPage["sections"] }) {
  return (
    <div className="space-y-12">
      {sections.map((s) => (
        <div key={s.heading} className="grid gap-x-16 gap-y-5 border-t-[3px] border-ink pt-7 md:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-[clamp(1.65rem,2.7vw,2.2rem)]">{s.heading}</h2>
            {s.image && <Photo img={s.image} sizes="(min-width: 768px) 38vw, 100vw" className="mt-6 aspect-[4/3]" />}
          </div>
          <div className="max-w-[66ch] text-[1.0625rem] leading-relaxed text-body">
            <Paragraphs text={s.body} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Questions, answers open so nobody has to tap. */
export function Questions({ title, faqs }: { title: string; faqs: { q: string; a: string }[] }) {
  return (
    <>
      <h2 className={cn(H2, "mb-9 max-w-3xl")}>{title}</h2>
      <div className="grid gap-x-14 gap-y-8 md:grid-cols-2">
        {faqs.map((f) => (
          <div key={f.q} className="border-t border-ink/40 pt-4">
            <h3 className="text-[1.25rem] leading-tight tracking-[-0.01em]">{f.q}</h3>
            <p className="mt-2 text-body">
              <WithLinks text={f.a} />
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
