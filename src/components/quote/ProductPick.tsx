"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { QuoteProduct } from "@/content/quote";

interface Pick {
  product: QuoteProduct;
  setProduct: (p: QuoteProduct) => void;
}
const Ctx = createContext<Pick | null>(null);

/** Lets the picture someone taps on the home page set the choice in the quote form below it. */
export function ProductPickProvider({ children }: { children: ReactNode }) {
  const [product, setProduct] = useState<QuoteProduct>("truck");
  return <Ctx.Provider value={{ product, setProduct }}>{children}</Ctx.Provider>;
}

export const useProductPick = () => useContext(Ctx);
