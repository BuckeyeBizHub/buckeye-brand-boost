import { GOOGLE_RATING } from "@/content/reviews";
import { cn } from "@/lib/utils";

const STAR = "M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z";

/**
 * Star badge that opens our Google reviews. It shows the stars and never a
 * count. The words follow the real rating, so they can't say 5 when it isn't.
 */
export function GoogleRating({ className }: { className?: string }) {
  const { rating, url } = GOOGLE_RATING;
  const words = rating === 5 ? "5 stars on Google" : `${rating.toFixed(1)} stars on Google`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${words}. Read our reviews on Google. Opens in a new tab.`}
      className={cn(
        "group inline-grid justify-items-start gap-1.5 rounded border-[3px] border-ink bg-white px-5 pb-3.5 pt-3 !text-ink no-underline focus-visible:outline-offset-4",
        className,
      )}
    >
      <span className="flex gap-0.5" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <svg key={i} viewBox="0 0 24 24" className="h-7 w-7">
            <path d={STAR} fill={i < Math.round(rating) ? "#f5b301" : "#d5dadd"} />
          </svg>
        ))}
      </span>
      <span className="text-[1.3rem] font-extrabold leading-tight tracking-[-0.01em]">{words}</span>
      <span className="text-[1rem] font-semibold leading-tight underline decoration-[#c8102e] decoration-2 underline-offset-4 group-hover:text-[#c8102e]">Read our reviews</span>
    </a>
  );
}
