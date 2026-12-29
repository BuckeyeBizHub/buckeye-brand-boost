"use client";
// Client component: rendered by app/error.tsx, and the retry button needs a click handler.
import { ButtonLink, Container, EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/components/site/ui";

export default function ServerError() {
  return (
    <section>
      <Container className="py-16 md:py-24">
        <h1 className="max-w-3xl text-[clamp(2.5rem,5.6vw,4.5rem)]">Something went wrong.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-body">
          Something broke on our end. Try again in a minute. Still not working? Call or email.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-brand px-6 py-3 text-[0.975rem] font-semibold text-white transition-colors hover:bg-brand-deep"
          >
            Try again
          </button>
          <ButtonLink href="/" variant="outline">
            Back to the homepage
          </ButtonLink>
        </div>

        <div className="mt-14 max-w-2xl border-t-[3px] border-ink pt-6">
          <h2 className="text-[1.6rem]">Need help now?</h2>
          <p className="mt-2 text-body">Reach out and you&apos;ll hear back within 24 hours.</p>
          <div className="mt-4 flex flex-col gap-3 text-[0.975rem] sm:flex-row sm:gap-6">
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 font-semibold text-ink hover:text-brand">
              {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 break-all font-semibold text-ink hover:text-brand">
              {EMAIL}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
