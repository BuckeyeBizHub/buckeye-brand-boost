import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { OrderFlow } from "./OrderFlow";
import { ButtonLink, Container, PHONE_DISPLAY, PHONE_HREF } from "./ui";

export function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((c, i) => (
          <li key={c.name} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
            {c.href ? (
              <Link href={c.href} className="hover:text-ink">
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function HowItWorks({ title = "How ordering works" }: { title?: string }) {
  return (
    <section className="on-ink">
      <Container className="py-16 md:py-24">
        <h2 className="mb-12 max-w-2xl text-[clamp(2rem,4.2vw,3.25rem)]">{title}</h2>
        <OrderFlow />
      </Container>
    </section>
  );
}

/** Closing call to action. */
export function CtaBand({
  title = "Tell us what you need.",
  body = "We'll have a price back to you within 24 hours. You approve a proof before anything prints.",
  href = "/contact",
}: {
  title?: string;
  body?: string;
  href?: string;
}) {
  return (
    <section className="border-t border-border bg-cream">
      <Container className="grid grid-cols-1 gap-8 py-16 md:grid-cols-[1.4fr_1fr] md:items-end md:py-24">
        <div>
          <h2 className="text-[clamp(2.25rem,5vw,3.75rem)]">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-body">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
          <ButtonLink href={href}>Get a price</ButtonLink>
          <ButtonLink href={PHONE_HREF} variant="outline">
            {PHONE_DISPLAY}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
