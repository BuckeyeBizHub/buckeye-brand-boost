"use client";
import { useEffect, useRef } from "react";
import { artFontsReady, drawName, type ArtId } from "./name-art";

/** The typed name on a picture. Goes inside an <svg>. `show` is false while the picture is hidden. */
export default function NameArt({ art, name, show = true, sample, tag }: { art: ArtId; name: string; show?: boolean; sample?: string; tag?: string }) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    let alive = true;
    const draw = () => {
      if (alive && show && ref.current) drawName(ref.current, art, name, sample, tag);
    };
    draw();
    artFontsReady().then(draw);
    return () => {
      alive = false;
    };
  }, [art, name, show, sample, tag]);
  return <g ref={ref} className="nx" data-art={art} />;
}
