import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist at The Fern House.",
};

export default function NotFound() {
  return (
    <div className={styles.wrap}>
      <div className="container">
        <p className={styles.kicker}>404</p>
        <h1 className={styles.title}>This page drifted off the path</h1>
        <p className={styles.lead}>
          The link may be outdated, or the address might have a typo. Head back
          home and we will help you find what you need.
        </p>
        <div className={styles.actions}>
          <Link className={styles.primary} href="/">
            Return home
          </Link>
          <Link className={styles.secondary} href="/contact">
            Contact the team
          </Link>
        </div>
      </div>
    </div>
  );
}
