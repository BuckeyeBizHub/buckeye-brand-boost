"use client";
import { useState } from "react";
import { TOOL_JOBS, type ToolJob } from "@/content/diy-kits";
import { responsive, SIZES } from "@/lib/responsive-image";

/** "What comes in the box": four jobs, one kit photo and tool list showing at a time. */
export default function BoxPicker() {
  const [job, setJob] = useState<ToolJob>("truck");
  return (
    <section className="sec mat">
      <div className="w hl">
        <h2>What comes in the box</h2>
        <div className="ch" id="jb" role="radiogroup" aria-label="Pick a job">
          {TOOL_JOBS.map((j) => (
            <label key={j.id}>
              <input type="radio" name="job" value={j.id} checked={job === j.id} onChange={() => setJob(j.id)} />
              <span>{j.label}</span>
            </label>
          ))}
        </div>
      </div>
      {TOOL_JOBS.map((j) => (
        <div key={j.id} className="pn" data-j={j.id} hidden={job !== j.id}>
          <img src={j.img} {...responsive(j.img, SIZES.full)} alt={j.alt} loading="lazy" decoding="async" className="fl8" />
          <div className="w">
            <ul className="tl">
              {j.tools.map(([name, note]) => (
                <li key={name}>
                  <b>{name}</b>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <p className="yb">
              <b>You bring:</b> {j.bring}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
