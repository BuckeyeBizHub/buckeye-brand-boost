"use client";
import { useEffect } from "react";
import { useLocation } from "@/lib/compat/router";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // A link with a #section (like "Kit or installed?" to /diy-decal-kits#pick)
    // lands on that section instead of the top.
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, left: 0 });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
