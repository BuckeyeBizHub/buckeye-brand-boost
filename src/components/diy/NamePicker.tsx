"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { CHOICES, NAME_MAX, NAME_SPOTS, PLACEHOLDER_NAME, type Choice, type NameSpotId } from "@/content/home";
import { useProductPick } from "@/components/quote/ProductPick";
import { responsive } from "@/lib/responsive-image";
import NameArt from "./NameArt";

const PHONE = "(max-width: 900px)";
const TOUR_MS = 1900;
type Id = Choice["id"];

const spotFor = (id: Id): NameSpotId | null => (id in NAME_SPOTS ? (id as NameSpotId) : null);

function Go({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return href.startsWith("#") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/**
 * Home page: "What do you need your name on?" One name box, eight pictures.
 * The picked picture opens and shows the typed name, and its details sit right
 * after it in the page, so phones open them under the tapped picture. On wide
 * screens the pictures open one after another once, until the visitor touches
 * anything. With reduced motion on, nothing moves by itself.
 */
export default function NamePicker() {
  const [on, setOn] = useState<Id>("truck");
  const [opened, setOpened] = useState<Id[]>(["truck"]);
  const [name, setName] = useState("");
  const form = useProductPick();
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const keepTop = useRef<number | null>(null);

  const show = useCallback((id: Id) => {
    setOn(id);
    setOpened((o) => (o.includes(id) ? o : [...o, id]));
  }, []);
  const stop = useCallback(() => clearInterval(timer.current), []);

  const pick = (id: Id) => {
    stop();
    if (matchMedia(PHONE).matches) {
      keepTop.current = root.current?.querySelector(`[data-k="${id}"]`)?.getBoundingClientRect().top ?? null;
    }
    show(id);
    form?.setProduct(id);
  };

  // On phones, keep the tapped picture where the finger is.
  useLayoutEffect(() => {
    const was = keepTop.current;
    keepTop.current = null;
    if (was === null) return;
    const now = root.current?.querySelector(`[data-k="${on}"]`)?.getBoundingClientRect().top ?? was;
    window.scrollBy({ top: now - Math.min(was, window.innerHeight * 0.18), behavior: "instant" });
  }, [on]);

  // Show each picture once, on wide screens only.
  useEffect(() => {
    if (matchMedia(PHONE).matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const order: Id[] = [...CHOICES.slice(1).map((c) => c.id), CHOICES[0].id];
    let i = 0;
    timer.current = setInterval(() => {
      show(order[i]);
      i += 1;
      if (i >= order.length) stop();
    }, TOUR_MS);
    const events = ["pointerdown", "keydown", "focusin", "scroll"] as const;
    events.forEach((e) => addEventListener(e, stop, { passive: true }));
    return () => {
      stop();
      events.forEach((e) => removeEventListener(e, stop));
    };
  }, [show, stop]);

  return (
    <>
      <section className="pk">
        <div className="w">
          <h2 id="pq">What do you need your name on?</h2>
          <label>
            Try your business name
            <input
              type="text"
              id="hn"
              maxLength={NAME_MAX}
              autoComplete="off"
              placeholder={PLACEHOLDER_NAME}
              value={name}
              onChange={(e) => {
                stop();
                setName(e.target.value);
              }}
            />
          </label>
        </div>
      </section>
      <div className="acc" id="hp" role="radiogroup" aria-labelledby="pq" ref={root}>
        {CHOICES.map((c) => {
          const active = on === c.id;
          const spot = spotFor(c.id);
          const cy = spot ? NAME_SPOTS[spot].cy : 300;
          return [
            <label key={c.id} className={active ? "tl7 on" : "tl7"} data-k={c.id} style={{ "--cy": cy / 730 } as CSSProperties}>
              <input type="radio" name="hp" value={c.id} checked={active} onChange={() => pick(c.id)} />
              <svg viewBox={`0 0 ${c.viewWidth ?? 1700} 730`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <image href={c.img} width="1700" height="730" />
                {spot && <NameArt spot={spot} name={name} />}
              </svg>
              <b>{c.tile}</b>
            </label>,
            <Details key={`${c.id}-details`} c={c} active={active} load={opened.includes(c.id)} name={name} />,
          ];
        })}
      </div>
    </>
  );
}

function Details({ c, active, load, name }: { c: Choice; active: boolean; load: boolean; name: string }) {
  const { photo } = c;
  const others = (
    <ul className="al">
      {c.others.map((o) => (
        <li key={o.name}>
          <Go href={o.href}>
            <b>{o.name}</b>
            <span>{o.text}</span>
            <em>{o.price}</em>
          </Go>
        </li>
      ))}
    </ul>
  );
  return (
    <section className={photo ? "hpn" : "hpn np"} data-p7={c.id} hidden={!active}>
      <div className="w">
        <div className="dg">
          {photo &&
            (photo.name ? (
              <svg className="lv" viewBox={photo.viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label={photo.alt}>
                {load && <image href={photo.src} width={photo.width} height={photo.height} />}
                <NameArt spot={photo.name} name={name} show={active} />
              </svg>
            ) : (
              <img
                src={photo.src}
                {...responsive(photo.src, "(min-width: 901px) 50vw, 100vw")}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
              />
            ))}
          <div>
            <h2>{c.title}</h2>
            {c.steps.length > 0 && (
              <ol>
                {c.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            )}
            {c.note && <p>{c.note}</p>}
            <p className="hk">{c.promise}</p>
            {c.button && (
              <div className="bs">
                <Go className="bt" href={c.button.href}>
                  {c.button.label}
                </Go>
              </div>
            )}
          </div>
          {!photo && others}
        </div>
        {photo && others}
      </div>
    </section>
  );
}
