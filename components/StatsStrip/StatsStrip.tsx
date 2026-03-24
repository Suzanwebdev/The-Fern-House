"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useCountUp } from "@/hooks/useCountUp";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./StatsStrip.module.css";

const stats = [
  { label: "Families served annually", value: 1280, suffix: "+" },
  { label: "Advocate hours (volunteer)", value: 4200, suffix: "" },
  { label: "Children in residential care", value: 18, suffix: "" },
  { label: "Partner clinics", value: 12, suffix: "" },
];

function StatItem({
  label,
  value,
  suffix,
  visible,
}: {
  label: string;
  value: number;
  suffix: string;
  visible: boolean;
}) {
  const count = useCountUp({
    end: value,
    durationMs: 2000,
    startWhenVisible: true,
    isVisible: visible,
  });
  return (
    <div className={styles.stat}>
      <p className={styles.number} aria-live="polite">
        {count}
        {suffix}
      </p>
      <p className={styles.label}>{label}</p>
    </div>
  );
}

export function StatsStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(false);
  const visible = reducedMotion || inView;

  useEffect(() => {
    if (reducedMotion) return;
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Impact">
      <div className="container">
        <ScrollReveal variant="blur">
          <div className={styles.panel}>
            <div className={styles.intro}>
              <p className={styles.kicker}>Impact</p>
              <h2 className={styles.title}>Numbers that track people, not optics</h2>
              <p className={styles.sub}>
                These figures shift seasonally, but the posture stays the same:
                fewer families navigating crisis alone.
              </p>
            </div>
            <div className={styles.grid}>
              {stats.map((s) => (
                <StatItem
                  key={s.label}
                  label={s.label}
                  value={s.value}
                  suffix={s.suffix}
                  visible={visible}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
