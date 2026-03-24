import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how The Fern House formed, what we believe about dignity-first care, and how we partner with clinics and volunteers.",
  openGraph: {
    title: "About | The Fern House",
    description:
      "A steady presence for fragile seasons—our story, values, and community partnerships.",
  },
};

const values = [
  {
    title: "Dignity before doctrine",
    copy: "We lead with listening. Families deserve clarity without pressure, and care that never trades shame for urgency.",
  },
  {
    title: "Stability is a strategy",
    copy: "Predictable rhythms, transparent communication, and follow-through create safety—especially for children.",
  },
  {
    title: "Partnership over performance",
    copy: "We grow with clinics, congregations, and neighbors who share the long work of building trust across zip codes.",
  },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.heroBand} aria-label="About introduction">
        <div className="container">
          <ScrollReveal variant="fadeUp">
            <p className={styles.kicker}>Our story</p>
            <h1 className={styles.heroTitle}>
              Built from neighbors who refused to look away
            </h1>
            <p className={styles.heroLead}>
              The Fern House started around a kitchen table: advocates, nurses,
              and foster parents asking a simpler question—what would it look like
              if families received help that felt humane, organized, and
              non-performative?
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="about-story-title">
        <div className="container">
          <div className={styles.split}>
            <ScrollReveal variant="fadeRight">
              <div className={styles.storyFigure}>
                <Image
                  src="https://picsum.photos/seed/fern-team/900/760"
                  alt="Advocates reviewing resource packets at a conference table"
                  width={900}
                  height={760}
                  sizes="(max-width: 900px) 100vw, 48vw"
                  className={styles.storyImage}
                />
                <div className={styles.storyCaption}>
                  Weekly case review keeps referrals coordinated across clinics
                  and community partners.
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fadeLeft">
              <h2 className={styles.h2} id="about-story-title">
                A bridge between paperwork and people
              </h2>
              <p className={styles.p}>
                Early on, we noticed families juggling appointments, housing
                calls, and childcare swaps without a single place to coordinate
                it all. We built a small advocacy team that could sit in waiting
                rooms, translate jargon, and follow up after the first visit.
              </p>
              <p className={styles.p}>
                The residential program emerged when we realized some children
                needed more than a weekend respite— they needed a home with
                predictable meals, tutors who understood trauma, and caregivers
                who could stay calm when emotions ran hot.
              </p>
              <Link href="/services" className={styles.inlineLink}>
                View programs
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className={styles.values} aria-labelledby="about-values-title">
        <div className="container">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              eyebrow="Values"
              title="Principles we protect in every season"
              titleId="about-values-title"
            />
          </ScrollReveal>
          <div className={styles.valueGrid}>
            {values.map((v, i) => (
              <ScrollReveal key={v.title} variant="fadeUp" delayMs={i * 110}>
                <article className={styles.valueCard}>
                  <h3 className={styles.valueTitle}>{v.title}</h3>
                  <p className={styles.valueCopy}>{v.copy}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-label="Next steps">
        <div className="container">
          <ScrollReveal variant="scale">
            <div className={styles.ctaPanel}>
              <div>
                <h2 className={styles.ctaTitle}>Visit the house</h2>
                <p className={styles.ctaCopy}>
                  Tours are small, scheduled, and respectful of resident privacy.
                  If you are exploring partnership, we will walk the property
                  and share how teams plug in.
                </p>
              </div>
              <Link className={styles.ctaBtn} href="/contact">
                Schedule a conversation
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
