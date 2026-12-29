"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { QuoteProduct, Vehicle } from "@/content/quote";

interface Pick {
  product: QuoteProduct;
  setProduct: (p: QuoteProduct) => void;
  /** Set once somebody picks a vehicle. It only counts while the product is "truck". */
  vehicle: Vehicle | null;
  setVehicle: (v: Vehicle) => void;
}
const Ctx = createContext<Pick | null>(null);

/** Lets the picture or vehicle someone taps on the home page set the choice in the quote form below it. */
export function ProductPickProvider({ children }: { children: ReactNode }) {
  const [product, setProduct] = useState<QuoteProduct>("truck");
  const [picked, setVehicle] = useState<Vehicle | null>(null);
  const vehicle = product === "truck" ? picked : null;
  return <Ctx.Provider value={{ product, setProduct, vehicle, setVehicle }}>{children}</Ctx.Provider>;
}

export const useProductPick = () => useContext(Ctx);
