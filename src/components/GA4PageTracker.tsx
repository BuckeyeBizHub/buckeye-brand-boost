"use client";
import { useEffect } from "react";
import { useLocation } from "@/lib/compat/router";

const GA4_ID = "G-WY6SCF05ZZ";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Sends a GA4 `page_view` for the first page and every route change.
 * The gtag snippet in src/app/layout.tsx sets `send_page_view: false`
 * so we control page views from here (avoids double-counting). It must run
 * before React, or the first page of the visit is lost.
 */
const GA4PageTracker = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;

    const page_path = pathname + search;
    const page_location = window.location.href;
    const page_title = document.title;

    window.gtag("event", "page_view", {
      page_path,
      page_location,
      page_title,
      send_to: GA4_ID,
    });
  }, [pathname, search]);

  return null;
};

export default GA4PageTracker;
