"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Options = {
  end: number;
  durationMs?: number;
  startWhenVisible: boolean;
  isVisible: boolean;
};

function easeOutCubic(t: number): number {
  const u = 1 - t;
  return 1 - u * u * u;
}

export function useCountUp({
  end,
  durationMs = 2000,
  startWhenVisible,
  isVisible,
}: Options): number {
  const reducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);
  const started = useRef(false);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    if (!startWhenVisible || !isVisible) return;
    if (reducedMotion) return;
    if (started.current) return;
    started.current = true;

    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = easeOutCubic(t);
      setValue(Math.round(eased * end));
      if (t < 1) {
        frame.current = requestAnimationFrame(tick);
      }
    };

    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current != null) cancelAnimationFrame(frame.current);
    };
  }, [durationMs, end, isVisible, reducedMotion, startWhenVisible]);

  if (!isVisible) return 0;
  if (reducedMotion) return end;
  return value;
}
