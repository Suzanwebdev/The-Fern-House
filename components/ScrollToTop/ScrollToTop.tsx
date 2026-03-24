"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./ScrollToTop.module.css";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      className={`${styles.btn} ${visible ? styles.visible : ""}`}
      onClick={scrollUp}
      aria-label="Scroll to top"
    >
      <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden>
        <path
          fill="currentColor"
          d="M12 5.5 4 13.5l1.4 1.4L11 10.3V20h2V10.3l5.6 5.6L20 13.5 12 5.5z"
        />
      </svg>
    </button>
  );
}
