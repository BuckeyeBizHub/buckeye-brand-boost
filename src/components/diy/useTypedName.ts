"use client";
import { useSyncExternalStore } from "react";

// One business name for the whole visit: type it on the home page and it is
// still there on the kits and product pages. It lives in this tab's memory
// only. It is never saved or sent.
let typed = "";
const listeners = new Set<() => void>();

export function setTypedName(v: string) {
  typed = v;
  listeners.forEach((l) => l());
}

export function useTypedName(): [string, (v: string) => void] {
  const name = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => typed,
    () => "",
  );
  return [name, setTypedName];
}
