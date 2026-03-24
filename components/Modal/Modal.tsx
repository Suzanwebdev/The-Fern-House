"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useIsClient } from "@/hooks/useIsClient";
import styles from "./Modal.module.css";

type Props = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export function Modal({ open, title, onClose, children }: Props) {
  const isClient = useIsClient();
  const [shouldRender, setShouldRender] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const titleId = useId();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (open) {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      // Mount first, then animate in on the next frame so CSS transitions run reliably.
      // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional open sequencing
      setShouldRender(true);
      const id = requestAnimationFrame(() => setAnimateIn(true));
      return () => {
        cancelAnimationFrame(id);
      };
    }

    setAnimateIn(false);
    closeTimer.current = setTimeout(() => {
      setShouldRender(false);
    }, 340);

    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!isClient || !shouldRender) return null;

  return createPortal(
    <div
      className={`${styles.root} ${animateIn ? styles.show : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        className={styles.overlay}
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div className={`${styles.panel} ${animateIn ? styles.panelOpen : ""}`}>
        <div className={styles.head}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close"
          >
            <span aria-hidden className={styles.closeBar} />
            <span aria-hidden className={styles.closeBar2} />
          </button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>,
    document.body,
  );
}
