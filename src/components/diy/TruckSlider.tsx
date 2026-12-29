"use client";
import { useEffect, useRef, useState } from "react";
import { PLACEHOLDER_NAME as SLIDER_PLACEHOLDER } from "./name-art";
import { useTypedName } from "./useTypedName";
import { SLIDER_FRAMES, SLIDER_START, SLIDER_STEPS } from "@/content/diy-kits";

const LAST = SLIDER_STEPS.length - 1;

/**
 * Kit page: staged photos of a decal going on a truck door. It steps through
 * once, then the visitor drags the slider (finger, mouse or arrow keys). With
 * reduced motion on it shows the finished truck. The name box only changes the
 * picture: it is not in a form, and nothing typed is saved, sent or put in the
 * web address.
 */
export default function TruckSlider() {
  const [step, setStep] = useState(LAST);
  const [label, setLabel] = useState("Drag to put it on");
  const [name, setName] = useTypedName();
  const [phone, setPhone] = useState(false);
  const nameRef = useRef<SVGTextElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const touched = useRef(false);

  const stop = () => {
    touched.current = true;
    clearInterval(timer.current);
  };

  // Narrow screens crop in on the door, like the design.
  useEffect(() => {
    const mq = matchMedia("(max-width: 900px)");
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Fit the name to the door, now and again once the font is in.
  useEffect(() => {
    let alive = true;
    const fit = () => {
      const n = nameRef.current;
      if (!alive || !n) return;
      n.setAttribute("font-size", "44");
      const w = n.getBBox().width;
      n.setAttribute("font-size", String(Math.min(58, (44 * 405) / (w || 1))));
    };
    fit();
    document.fonts.ready.then(fit);
    return () => {
      alive = false;
    };
  }, [name]);

  // Play once.
  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => {
      if (!alive || touched.current) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setLabel(SLIDER_STEPS[LAST]);
        return;
      }
      let i = 0;
      setStep(0);
      setLabel(SLIDER_STEPS[0]);
      timer.current = setInterval(() => {
        i += 1;
        setStep(i);
        setLabel(i >= LAST ? "Your turn. Drag to put it on." : SLIDER_STEPS[i]);
        if (i >= LAST) clearInterval(timer.current);
      }, 1500);
    });
    return () => {
      alive = false;
      clearInterval(timer.current);
    };
  }, []);

  const go = (i: number) => {
    stop();
    setStep(i);
    setLabel(SLIDER_STEPS[i]);
  };

  return (
    <>
      <div className="tk">
        <svg
          id="sc"
          viewBox={phone ? "330 0 780 730" : "0 0 1700 730"}
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="A white work truck in front of a red wall. A decal is taped to the door, peeled, pressed flat with a squeegee, and the clear tape is pulled away."
        >
          <image href={SLIDER_START} width="1700" height="730" />
          {SLIDER_FRAMES.map((src, k) => (
            <image key={src} className={k === step ? "fr on" : "fr"} href={src} width="1700" height="730" />
          ))}
          <g id="art" className={step === LAST ? "on" : undefined}>
            <text ref={nameRef} x="701" y="418" textAnchor="middle" fontSize="40">
              {name.trim() || SLIDER_PLACEHOLDER}
            </text>
            <text x="701" y="463" textAnchor="middle" fontSize="44">
              614-555-0134
            </text>
          </g>
        </svg>
      </div>
      <div className="cb">
        <div className="w">
          <label>
            Try your business name
            <input
              type="text"
              id="nm"
              maxLength={26}
              autoComplete="off"
              placeholder={SLIDER_PLACEHOLDER}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                go(LAST);
              }}
            />
          </label>
          <label>
            <span id="sl">{label}</span>
            <input
              type="range"
              id="rg"
              min={0}
              max={LAST}
              step={1}
              value={step}
              aria-label="Put the decal on, step by step"
              aria-valuetext={SLIDER_STEPS[step]}
              onPointerDown={stop}
              onKeyDown={stop}
              onChange={(e) => go(Number(e.target.value))}
            />
          </label>
        </div>
      </div>
    </>
  );
}
