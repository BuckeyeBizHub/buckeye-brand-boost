"use client";
import { useEffect, useId, useState } from "react";
import NameArt from "./NameArt";
import { NAME_MAX, PLACEHOLDER_NAME, type ArtId } from "./name-art";
import { useTypedName } from "./useTypedName";

/** Photo, full view, and the closer crop phones get. */
const PICTURE: Record<ArtId, { src: string; w: number; h: number; view: string; phone: string; alt: string }> = {
  truck: { src: "a1", w: 1700, h: 730, view: "0 0 1402 730", phone: "360 130 700 560", alt: "A white work truck with your business name and phone number on the door" },
  door: { src: "glass", w: 1700, h: 730, view: "250 40 1200 690", phone: "370 40 960 690", alt: "A shop door with your business name, hours and phone number on the glass" },
  banner: { src: "banner", w: 1700, h: 730, view: "150 0 1400 730", phone: "340 40 1020 650", alt: "A banner on a chain-link fence with your business name and phone number" },
  tent: { src: "tent", w: 1700, h: 730, view: "150 0 1400 730", phone: "430 20 840 690", alt: "An event tent, back wall and table cover with your business name" },
  "yard-sign": { src: "yard", w: 1700, h: 730, view: "150 0 1400 730", phone: "360 40 980 650", alt: "A yard sign on a lawn with your business name and phone number" },
  print: { src: "card", w: 1700, h: 730, view: "150 0 1400 730", phone: "470 90 760 560", alt: "A stack of business cards with your business name and phone number" },
  form: { src: "form", w: 1200, h: 800, view: "0 0 1200 800", phone: "180 60 760 640", alt: "A three-part work order pad with your business name at the top" },
  shirt: { src: "shirt", w: 1700, h: 730, view: "150 0 1400 730", phone: "500 0 700 640", alt: "A black work shirt with your business name on the chest" },
  cover: { src: "cover", w: 1200, h: 800, view: "0 0 1200 800", phone: "0 0 1200 800", alt: "Two hands pulling a table cover with your business name over a folding table" },
  press: { src: "press", w: 1200, h: 800, view: "0 0 1200 800", phone: "0 0 1200 800", alt: "A hand pressing a service sticker with your business name onto a water heater" },
  yardHand: { src: "yardh", w: 1200, h: 800, view: "0 0 1200 800", phone: "0 0 1200 800", alt: "A person in work gloves pushing a yard sign with your business name into a lawn" },
  mesh: { src: "/assets/banner-mesh-product.jpg", w: 1200, h: 900, view: "0 0 1200 900", phone: "0 0 1200 900", alt: "A mesh banner with your business name and phone number, tied to a chain-link fence beside a ball field" },
  standup: { src: "/assets/banner-retractable.jpg", w: 1200, h: 900, view: "0 100 1200 800", phone: "180 100 1000 800", alt: "A retractable banner with your business name and phone number in an exhibit hall" },
  standups: { src: "/photos/1774656440646-dk0ofu2vvh.jpeg", w: 1600, h: 1067, view: "0 0 1600 1067", phone: "200 60 1200 1000", alt: "Two retractable banners with your business name and phone number in a glass lobby" },
  label: { src: "heater", w: 1700, h: 730, view: "150 0 1400 730", phone: "540 60 620 560", alt: "A service sticker with your business name on a water heater" },
};

/** "Try your business name" picture, the same drawing the home page uses. */
export default function TryName({ art, input = true, className = "", sample, tag }: { art: ArtId; input?: boolean; className?: string; /** Shown until a name is typed. */ sample?: string; tag?: string }) {
  const [name, setName] = useTypedName();
  const [phone, setPhone] = useState(false);
  const id = useId();
  const p = PICTURE[art];
  useEffect(() => {
    const m = matchMedia("(max-width: 700px)");
    const on = () => setPhone(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return (
    <div className={className}>
      <div className="tn">
        <svg viewBox={phone ? p.phone : p.view} preserveAspectRatio="xMidYMid slice" role="img" aria-label={p.alt}>
          <image href={p.src.startsWith("/") ? p.src : `/photos/diy/${p.src}.webp`} width={p.w} height={p.h} />
          <NameArt art={art} name={name} sample={sample} tag={tag} />
        </svg>
      </div>
      {input && (
        <div className="bg-ink text-white">
          <div className="mx-auto max-w-[1320px] px-5 py-4 lg:px-10">
          <label htmlFor={id} className="block text-[17px] font-bold">
            Try your business name
          </label>
          <input
            id={id}
            type="text"
            maxLength={NAME_MAX}
            autoComplete="off"
            placeholder={PLACEHOLDER_NAME}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 block w-full rounded border-0 bg-white px-4 py-3 text-[19px] font-semibold text-ink placeholder:text-[#7a828a] md:max-w-[560px]"
          />
          </div>
        </div>
      )}
    </div>
  );
}
