"use client";
import Link from "next/link";
import { quoteHref, VEHICLES, vehicleSource } from "@/content/quote";
import { useProductPick } from "./ProductPick";

/** Stands in for the form on the home page while the live site still uses the form on /contact. */
export default function QuoteLink({ fallback }: { fallback: string }) {
  const pick = useProductPick();
  return (
    <div id="qf">
      {pick?.vehicle && (
        <p className="pkd">
          <b>{VEHICLES[pick.vehicle].name} decals</b>
          <span>This goes with your request.</span>
        </p>
      )}
      <p id="qm">Price back within 24 hours. Nothing prints until you approve the proof.</p>
      <Link className="bt" href={pick ? quoteHref(pick.product, pick.vehicle ? vehicleSource(pick.vehicle) : undefined) : fallback}>
        Get a price
      </Link>
    </div>
  );
}
