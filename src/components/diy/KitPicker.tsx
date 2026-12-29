"use client";
import Link from "next/link";
import { useState } from "react";
import { PICK_QUESTIONS, pickAnswer, type PickPlace, type PickSurface, type PickWhat } from "@/content/diy-kits";

type Q = keyof typeof PICK_QUESTIONS;

/** "Kit or installed?" Three questions, 12 straight answers. Nothing is sent anywhere. */
export default function KitPicker() {
  const [v, setV] = useState<{ what: PickWhat; surf: PickSurface; loc: PickPlace }>({ what: "door", surf: "flat", loc: "cbus" });
  const a = pickAnswer(v.what, v.surf, v.loc);
  return (
    <div className="pg">
      <form id="pf" onSubmit={(e) => e.preventDefault()}>
        {(Object.keys(PICK_QUESTIONS) as Q[]).map((q) => (
          <fieldset key={q}>
            <legend>{PICK_QUESTIONS[q].legend}</legend>
            <div className="ch">
              {PICK_QUESTIONS[q].options.map(([value, label]) => (
                <label key={value}>
                  <input
                    type="radio"
                    name={q}
                    value={value}
                    checked={v[q] === value}
                    onChange={() => setV((old) => ({ ...old, [q]: value }))}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </form>
      <div className="an" id="an" aria-live="polite">
        <h3>{a.title}</h3>
        <p>{a.text}</p>
        <div className="bs">
          {a.buttons.map((b) => (
            <Link key={b.label} className={b.outline ? "bt o" : "bt"} href={b.href}>
              {b.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
