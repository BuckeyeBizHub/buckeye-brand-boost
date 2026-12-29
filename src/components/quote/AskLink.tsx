"use client";
import type { ReactNode } from "react";
import type { QuoteProduct, Vehicle } from "@/content/quote";
import { useProductPick } from "./ProductPick";

/** A link down to the home page's quote form that sets what it's about on the way. */
export default function AskLink({ href, ask, children }: { href: string; ask?: { product: QuoteProduct; vehicle?: Vehicle }; children: ReactNode }) {
  const pick = useProductPick();
  return (
    <a
      href={href}
      onClick={() => {
        if (!ask) return;
        pick?.setProduct(ask.product);
        if (ask.vehicle) pick?.setVehicle(ask.vehicle);
      }}
    >
      {children}
    </a>
  );
}
