"use client";
import { useState } from "react";
import { QUOTES_CALLING_AROUND, QUOTE_BAD, QUOTE_COLUMNS, QUOTE_LABELS, QUOTE_SAME_SHEET, QUOTE_VERDICT } from "@/content/diy-kits";

/** "Same truck. Five different quotes." An example table, not real quotes. */
export default function QuoteCompare() {
  const [mode, setMode] = useState<"you" | "me">("you");
  const me = mode === "me";
  return (
    <>
      <div className="ch sw" id="cq" role="radiogroup" aria-label="Compare quotes">
        <label>
          <input type="radio" name="cq" value="you" checked={!me} onChange={() => setMode("you")} />
          <span>If you call around</span>
        </label>
        <label>
          <input type="radio" name="cq" value="me" checked={me} onChange={() => setMode("me")} />
          <span>If I shop it</span>
        </label>
      </div>
      <table>
        <thead>
          <tr>
            <th>
              <span className="sr-only">Quote</span>
            </th>
            {QUOTE_COLUMNS.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody id="bt">
          {QUOTES_CALLING_AROUND.map((row, i) => (
            <tr key={i}>
              <td>Quote {i + 1}</td>
              {row.map((cell, j) => (
                <td key={j} data-l={QUOTE_LABELS[j]} className={!me && QUOTE_BAD.test(cell) ? "no" : undefined}>
                  {me ? QUOTE_SAME_SHEET[j] : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="vd" id="vd" aria-live="polite">
        {QUOTE_VERDICT[mode]}
      </p>
    </>
  );
}
