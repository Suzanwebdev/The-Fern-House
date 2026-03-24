import Link from "next/link";
import styles from "./Footer.module.css";

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={styles.icon}>
      <path
        fill="currentColor"
        d="M13.5 22v-8.3h2.8l.4-3.3h-3.2V8.6c0-.9.3-1.6 1.7-1.6h1.8V4.1c-.3 0-1.5-.1-2.8-.1-2.8 0-4.7 1.7-4.7 4.8v2.7H7v3.3h2.8V22h3.7z"
      />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={styles.icon}>
      <path
        fill="currentColor"
        d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm5.25-3.25a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"
      />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={styles.icon}>
      <path
        fill="currentColor"
        d="M6.5 6.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm-1.75 3.25h3.5V21h-3.5V9.75zm6.25 0h3.35v1.55h.05c.47-.9 1.6-1.85 3.3-1.85 3.53 0 4.18 2.32 4.18 5.34V21h-3.5v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.97V21h-3.5V9.75z"
      />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.col}>
          <p className={styles.lead}>The Fern House</p>
          <p className={styles.blurb}>
            A nonprofit pregnancy resource center and children&apos;s home built
            around dignity, practical support, and steady community care.
          </p>
        </div>
        <div className={styles.col}>
          <p className={styles.heading}>Explore</p>
          <ul className={styles.links}>
            <li>
              <Link href="/about">Our story</Link>
            </li>
            <li>
              <Link href="/services">Programs</Link>
            </li>
            <li>
              <Link href="/contact">Visit or call</Link>
            </li>
          </ul>
        </div>
        <div className={styles.col}>
          <p className={styles.heading}>Contact</p>
          <ul className={styles.contact}>
            <li>The Fern House</li>
            <li>Teshie, Accra-Ghana</li>
            <li>
              <a href="tel:+233531158811">(053) 115-8811</a>
            </li>
            <li>
              <a href="mailto:hello@thefernhouse.org">
                hello@thefernhouse.org
              </a>
            </li>
          </ul>
        </div>
        <div className={styles.col}>
          <p className={styles.heading}>Connect</p>
          <div className={styles.social}>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Fern House on Facebook"
              className={styles.socialLink}
            >
              <IconFacebook />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Fern House on Instagram"
              className={styles.socialLink}
            >
              <IconInstagram />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Fern House on LinkedIn"
              className={styles.socialLink}
            >
              <IconLinkedIn />
            </a>
          </div>
        </div>
      </div>
      <div className={styles.rule} />
      <div className={`container ${styles.bottom}`}>
        <p className={styles.copy}>
          {year} The Fern House. All rights reserved.
        </p>
        <p className={styles.meta}>EIN 12-3456789 (placeholder)</p>
      </div>
    </footer>
  );
}
