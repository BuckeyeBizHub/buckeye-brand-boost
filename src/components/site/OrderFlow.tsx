// "How ordering works": quote, proof, print, deliver. Shown only on /services
// and /contact.
const STEPS = [
  { title: "Quote", text: "Tell us the job. You get an exact price within 24 hours." },
  { title: "Proof", text: "You approve the proof before anything prints. Changes? You get a new proof." },
  { title: "Print", text: "Made exactly to the proof you approved." },
  { title: "Deliver", text: "Shipped anywhere in the US, ready to hang, hand out or put on. We install decals around Columbus only." },
];

export function OrderFlow() {
  return (
    <ol className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {STEPS.map((s, i) => (
        <li key={s.title} className="border-t-[3px] border-white pt-5">
          <span className="font-display text-[3rem] leading-none text-[hsl(var(--red-bright))]" aria-hidden>
            {i + 1}
          </span>
          <h3 className="mt-3 text-[1.55rem]">{s.title}</h3>
          <p className="mt-2 text-white/85">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
