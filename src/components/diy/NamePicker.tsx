"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { CHOICES, type Choice, RIDES, type Ride } from "@/content/home";
import { useProductPick } from "@/components/quote/ProductPick";
import { responsive } from "@/lib/responsive-image";
import NameArt from "./NameArt";
import { NAME_MAX, PLACEHOLDER_NAME, SAMPLE_NOTE } from "./name-art";
import { useTypedName } from "./useTypedName";

const PHONE = "(max-width: 900px)";
const TOUR_MS = 1900;
type Id = Choice["id"];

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
  const [name, setName] = useTypedName();
  const [rideId, setRide] = useState<Ride["id"]>("truck");
  const ride = RIDES.find((r) => r.id === rideId)!;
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
            <small className="sn">{SAMPLE_NOTE}</small>
          </label>
        </div>
      </section>
      <div className="acc" id="hp" role="radiogroup" aria-labelledby="pq" ref={root}>
        {CHOICES.map((c) => {
          const active = on === c.id;
          // The first picture changes with the vehicle that's picked under it.
          const r = c.id === "truck" ? ride : undefined;
          const pic = r ?? c;
          const place = { "--cy": pic.cy / 730, "--fx": `${(r?.shift ?? 0) * 100}%` } as CSSProperties;
          return [
            <label key={c.id} className={active ? "tl7 on" : "tl7"} data-k={c.id} data-r={r?.id} style={place}>
              <input type="radio" name="hp" value={c.id} checked={active} onChange={() => pick(c.id)} />
              <svg viewBox={`0 0 ${pic.viewWidth ?? 1700} 730`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <image href={pic.img} width="1700" height="730" />
                <NameArt art={r ? r.id : c.id} name={name} />
              </svg>
              <b>{r && active ? <>{r.name}</> : c.tile}</b>
            </label>,
            <Details key={`${c.id}-details`} c={c} active={active} load={opened.includes(c.id)} name={name} ride={r} onRide={(id) => {
              stop();
              setRide(id);
              form?.setProduct("truck");
              form?.setVehicle(id);
            }} />,
          ];
        })}
      </div>
    </>
  );
}

function Details({ c, active, load, name, ride, onRide }: { c: Choice; active: boolean; load: boolean; name: string; ride?: Ride; onRide: (id: Ride["id"]) => void }) {
  const priced = !ride || ride.id === "truck";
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
        {ride && (
          <fieldset className="rd">
            <legend>What&apos;s it going on?</legend>
            {RIDES.map((r) => (
              <label key={r.id} className={r.id === ride.id ? "on" : undefined}>
                <input type="radio" name="ride" value={r.id} checked={r.id === ride.id} onChange={() => onRide(r.id)} />
                {r.name}
              </label>
            ))}
          </fieldset>
        )}
        <div className="dg">
          {photo &&
            (photo.art ? (
              <svg className="lv" viewBox={photo.viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label={photo.alt}>
                {load && <image href={photo.src} width={photo.width} height={photo.height} />}
                <NameArt art={photo.art} name={name} show={active} />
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
            {ride ? (
              RIDES.map((r) => (
                <div key={r.id} hidden={r.id !== ride.id}>
                  <h2>{r.title}</h2>
                  <p>{r.text}</p>
                </div>
              ))
            ) : (
              <h2>{c.title}</h2>
            )}
            {c.save && priced && (
              <dl className="sv">
                <div>
                  <dt>You put it on</dt>
                  <dd>{c.save.you}</dd>
                </div>
                <div>
                  <dt>We put it on</dt>
                  <dd>{c.save.us}</dd>
                </div>
                <p>{c.save.note} We install around Columbus.</p>
              </dl>
            )}
            {c.steps.length > 0 && (
              <ol>
                {c.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            )}
            {c.note && <p>{c.note}</p>}
            <p className="hk">{c.promise}</p>
            {(ride?.button ?? c.button) && (
              <div className="bs">
                <Go className="bt" href={(ride?.button ?? c.button)!.href}>
                  {(ride?.button ?? c.button)!.label}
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
