"use client";
import { useEffect, useRef } from "react";
import { artFontsReady, drawName, type ArtId } from "./name-art";

/** The typed name on a picture. Goes inside an <svg>. `show` is false while the picture is hidden. */
export default function NameArt({ art, name, show = true }: { art: ArtId; name: string; show?: boolean }) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    let alive = true;
    const draw = () => {
      if (alive && show && ref.current) drawName(ref.current, art, name);
    };
    draw();
    artFontsReady().then(draw);
    return () => {
      alive = false;
    };
  }, [art, name, show]);
  return <g ref={ref} className="nx" data-art={art} />;
}
