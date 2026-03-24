"use client";

import { useId, useState } from "react";
import styles from "./FaqAccordion.module.css";

type Item = {
  question: string;
  answer: string;
};

type Props = {
  items: Item[];
};

export function FaqAccordion({ items }: Props) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={styles.root}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const headerId = `${baseId}-h-${index}`;
        const panelId = `${baseId}-p-${index}`;

        return (
          <div
            key={item.question}
            className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
          >
            <h3 className={styles.questionWrap}>
              <button
                type="button"
                id={headerId}
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  setOpenIndex((prev) => (prev === index ? null : index));
                }}
              >
                <span className={styles.question}>{item.question}</span>
                <span className={styles.chevron} aria-hidden>
                  <svg viewBox="0 0 24 24" className={styles.chevronSvg}>
                    <path fill="currentColor" d="M7 10l5 5 5-5H7z" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className={styles.panel}
              data-open={isOpen ? "true" : "false"}
            >
              <div className={styles.panelInner}>
                <p className={styles.answer}>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
