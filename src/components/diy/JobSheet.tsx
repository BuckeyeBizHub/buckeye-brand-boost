"use client";
import Link from "next/link";
import { useState } from "react";
import { JOB_MAX, JOB_MIN, JOB_QUESTIONS, jobHref, jobLines, jobPicture, type Job } from "@/content/diy-kits";

type Q = keyof typeof JOB_QUESTIONS;
const ORDER: (Q | "n")[] = ["v", "n", "c", "o", "w"];

/**
 * "Write up your job": the visitor's answers become the job sheet every bidder
 * gets. "Shop this job for me" carries the answers to /contact in the one value
 * the quote form reads ("source"). Nothing is sent until they submit that form.
 */
export default function JobSheet() {
  const [j, setJ] = useState<Job>({ v: "van", n: 1, c: "full", o: "no", w: "flex" });
  const pic = jobPicture(j);
  const set = (q: Q, value: string) => setJ((old) => ({ ...old, [q]: value }) as Job);
  const bump = (d: number) => setJ((old) => ({ ...old, n: Math.max(JOB_MIN, Math.min(JOB_MAX, old.n + d)) }));
  return (
    <div className="pg">
      <form id="jf" onSubmit={(e) => e.preventDefault()}>
        {ORDER.map((q) =>
          q === "n" ? (
            <fieldset key="n">
              <legend id="qa">How many?</legend>
              <div className="qt" role="group" aria-labelledby="qa">
                <button type="button" aria-label="One fewer" onClick={() => bump(-1)}>
                  &minus;
                </button>
                <output id="qn" aria-live="polite">
                  {j.n}
                </output>
                <button type="button" aria-label="One more" onClick={() => bump(1)}>
                  +
                </button>
              </div>
            </fieldset>
          ) : (
            <fieldset key={q}>
              <legend>{JOB_QUESTIONS[q].legend}</legend>
              <div className="ch">
                {JOB_QUESTIONS[q].options.map(([value, label]) => (
                  <label key={value}>
                    <input type="radio" name={q} value={value} checked={j[q] === value} onChange={() => set(q, value)} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ),
        )}
      </form>
      <div className="js">
        <h3>Job sheet for all bidders</h3>
        <img src={pic.src} alt={pic.alt} decoding="async" />
        <dl id="jl">
          {jobLines(j).map(([dt, dd]) => (
            <div key={dt}>
              <dt>{dt}</dt>
              <dd>{dd}</dd>
            </div>
          ))}
        </dl>
        <div className="bs">
          <Link className="bt" href={jobHref(j)}>
            Shop this job for me
          </Link>
        </div>
      </div>
    </div>
  );
}
