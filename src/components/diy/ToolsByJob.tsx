"use client";
import { useState } from "react";
import { TOOL_DRAWINGS } from "@/content/diy-art";
import { TOOL_JOBS, type ToolJob } from "@/content/diy-kits";

/** "The tools change with the job." Four jobs, one tool list showing at a time. */
export default function ToolsByJob() {
  const [job, setJob] = useState<ToolJob>("truck");
  return (
    <section className="bx">
      <div className="w">
        <h2>The tools change with the job.</h2>
        <p className="le">Pick yours. This is what I&apos;d pack.</p>
        <div className="ch" role="radiogroup" aria-label="Pick a job">
          {TOOL_JOBS.map((j) => (
            <label key={j.id}>
              <input type="radio" name="job" value={j.id} checked={job === j.id} onChange={() => setJob(j.id)} />
              <span>{j.label}</span>
            </label>
          ))}
        </div>
        {TOOL_JOBS.map((j) => (
          <div key={j.id} className="pn" data-j={j.id} hidden={job !== j.id}>
            <ul className="tl">
              {j.tools.map((t) => {
                const art = TOOL_DRAWINGS[t.art];
                return (
                  <li key={t.art}>
                    <svg viewBox={art.viewBox} aria-hidden="true" dangerouslySetInnerHTML={{ __html: art.inner }} />
                    <b>{t.name}</b>
                    <span>{t.note}</span>
                  </li>
                );
              })}
            </ul>
            <p className="yb">
              <b>You bring:</b> {j.bring}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
