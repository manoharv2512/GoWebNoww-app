import type { MouseEvent } from "react";

const MAGNET = 0.18; // how strongly the button leans toward the cursor

export function useCursorFollow() {
  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--tx", `${(x - r.width / 2) * MAGNET}px`);
    el.style.setProperty("--ty", `${(y - r.height / 2) * MAGNET}px`);
  };

  const onMouseLeave = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
  };

  return { onMouseMove, onMouseLeave };
}