import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "paper" | "cream" | "ink" | "white";

const toneClass: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  cream: "bg-cream text-ink",
  white: "bg-white text-ink",
  ink: "on-ink",
};

export function Section({
  tone = "paper",
  id,
  className,
  children,
  bordered,
  flush,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: ReactNode;
  bordered?: boolean;
  /** No space on top, for a section that continues the header. */
  flush?: boolean;
}) {
  return (
    <section id={id} className={cn(toneClass[tone], bordered && "border-t-[3px] border-ink", className)}>
      <div className={cn("mx-auto w-full max-w-[1320px] px-5 lg:px-10", flush ? "pb-16 md:pb-24" : "py-14 md:py-20")}>{children}</div>
    </section>
  );
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1320px] px-5 lg:px-10", className)}>{children}</div>;
}

type BtnVariant = "primary" | "ink" | "outline" | "light" | "ghost-light";

const btnClass: Record<BtnVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-deep",
  ink: "bg-ink text-paper hover:bg-ink-2",
  outline: "text-ink shadow-[inset_0_0_0_2px_currentColor] hover:bg-ink hover:text-white",
  light: "bg-white text-ink hover:bg-paper",
  "ghost-light": "text-white shadow-[inset_0_0_0_2px_currentColor] hover:bg-white hover:text-ink",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: BtnVariant;
  className?: string;
  external?: boolean;
}) {
  const cls = cn(
    "inline-flex min-h-[52px] items-center justify-center gap-2 rounded px-[22px] py-3 text-center text-[1.05rem] font-bold transition-colors",
    btnClass[variant],
    className,
  );
  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("sms:")) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Turns [words](/page) in page copy into links. Our own pages are relative; https is for official rules only. */
function withLinks(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\((?:\/|https:\/\/)[^)\s]*\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)$/);
    if (!m) return part;
    if (m[2].startsWith("https:")) {
      return (
        <a key={i} href={m[2]} target="_blank" rel="noopener" className="font-semibold text-current underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
          {m[1]}
        </a>
      );
    }
    return (
      <Link key={i} href={m[2]} className="font-semibold text-current underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
        {m[1]}
      </Link>
    );
  });
}

/** One line of copy with its [words](/page) turned into links. */
export function WithLinks({ text }: { text: string }) {
  return <>{withLinks(text)}</>;
}

export function Paragraphs({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className={cn("mb-4 last:mb-0", className)}>
            {withLinks(p)}
          </p>
        ))}
    </>
  );
}

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const PHONE_DISPLAY = "(614) 561-3358";
export const PHONE_HREF = "tel:+16145613358";
export const EMAIL = "david@buckeyebizhub.com";
