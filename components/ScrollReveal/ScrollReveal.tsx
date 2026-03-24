"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./ScrollReveal.module.css";

export type RevealVariant =
  | "fadeUp"
  | "fadeLeft"
  | "fadeRight"
  | "scale"
  | "blur";

type Props = {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
};

export function ScrollReveal({
  children,
  variant = "fadeUp",
  delayMs = 0,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const visible = reducedMotion || revealed;

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const variantClass = styles[variant] ?? styles.fadeUp;

  return (
    <div
      ref={ref}
      className={`${styles.root} ${variantClass} ${visible ? styles.visible : ""} ${className}`}
      style={
        reducedMotion
          ? undefined
          : { transitionDelay: `${delayMs}ms` }
      }
    >
      {children}
    </div>
  );
}
