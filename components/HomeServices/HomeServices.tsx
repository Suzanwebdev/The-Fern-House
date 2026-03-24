import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import styles from "./HomeServices.module.css";

const items = [
  {
    title: "Pregnancy advocacy",
    copy: "Medical referrals, options counseling, and practical planning with advocates who listen first.",
    href: "/services#pregnancy",
  },
  {
    title: "Material support",
    copy: "Diapers, clothing, nutrition assistance, and seasonal kits coordinated with dignity.",
    href: "/services#material",
  },
  {
    title: "Family stabilization",
    copy: "Budget coaching, housing navigation, and warm handoffs to trusted community partners.",
    href: "/services#stability",
  },
  {
    title: "Residential care",
    copy: "A small, calm home environment for children with consistent rhythms and trauma-informed care.",
    href: "/services#residential",
  },
];

export function HomeServices() {
  return (
    <section className={styles.section} aria-labelledby="home-services-title">
      <div className="container">
        <ScrollReveal variant="fadeUp">
          <SectionHeading
            eyebrow="What we do"
            title="Programs shaped around real needs"
            description="We combine clinical partnerships with everyday help—so families can breathe, decide, and move forward without feeling alone."
            align="split"
            titleId="home-services-title"
          />
        </ScrollReveal>

        <div className={styles.grid}>
          {items.map((item, i) => (
            <ScrollReveal key={item.title} variant="scale" delayMs={i * 120}>
              <article className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={styles.cardTitle}>
                    {item.title}
                  </h3>
                </div>
                <p className={styles.cardCopy}>{item.copy}</p>
                <Link href={item.href} className={styles.cardLink}>
                  Read more
                </Link>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
