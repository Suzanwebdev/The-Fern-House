"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSupportModal } from "@/contexts/SupportModalContext";
import styles from "./Hero.module.css";

const VIDEO_SRC =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
const POSTER =
  "https://picsum.photos/seed/fernhouse-hero/1920/1080";

export function Hero() {
  const { openSupportModal } = useSupportModal();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setOffset(y * 0.12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={styles.media}>
        <div
          className={styles.videoShell}
          style={{
            transform: `translate3d(0, ${offset}px, 0)`,
          }}
        >
          <video
            className={styles.video}
            autoPlay
            muted
            loop
            playsInline
            poster={POSTER}
            aria-hidden
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        </div>
        <div className={styles.scrim} aria-hidden />
        <div className={styles.grain} aria-hidden />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.kicker}>TESHIE, ACCRA-GHANA</div>
        <h1 className={styles.title}>
          Care that meets families
          <span className={styles.titleBreak}> where life feels heavy.</span>
        </h1>
        <p className={styles.sub}>
          The Fern House provides confidential pregnancy support, practical
          resources, and a nurturing home for children—built with steadiness,
          dignity, and a community that shows up.
        </p>
        <div className={styles.actions}>
          <Link href="/services" className={styles.primary}>
            Explore programs
          </Link>
          <button
            type="button"
            className={styles.secondary}
            onClick={openSupportModal}
          >
            Partner with us
          </button>
        </div>
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Walk-in hours</span>
            <span className={styles.metaValue}>Tue–Thu, 10–4</span>
          </div>
          <div className={styles.metaRule} aria-hidden />
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Crisis line</span>
            <a className={styles.metaLink} href="tel:+233531158811">
              (053) 115-8811
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
