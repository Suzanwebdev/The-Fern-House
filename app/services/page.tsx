import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion/FaqAccordion";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore pregnancy advocacy, material support, family stabilization, and residential care at The Fern House.",
  openGraph: {
    title: "Services | The Fern House",
    description:
      "Programs that pair clinical partnerships with everyday help—built for dignity and follow-through.",
  },
};

const faqItems = [
  {
    question: "Do I need insurance to receive pregnancy advocacy?",
    answer:
      "No. Our first appointments focus on questions, options, and next steps. If you need clinical care, we help coordinate referrals and explain what to expect—without billing you at the front desk.",
  },
  {
    question: "How quickly can material support arrive?",
    answer:
      "Many essentials are available on-site during open hours. For larger requests, we schedule pickup windows so families can plan childcare and transportation.",
  },
  {
    question: "Who qualifies for residential care?",
    answer:
      "Placement happens through county partners and licensed agencies. We maintain a small census to preserve calm routines and individualized attention.",
  },
  {
    question: "Can faith communities volunteer without proselytizing?",
    answer:
      "Yes. We welcome teams who respect house guidelines: show up on time, follow trauma-informed coaching, and treat every resident as the expert on their own story.",
  },
];

const serviceBlocks = [
  {
    id: "pregnancy",
    title: "Pregnancy advocacy",
    lede:
      "Options counseling, ultrasound coordination, and medical referrals with advocates who stay beside you after the appointment ends.",
    bullets: [
      "Licensed clinic partnerships with shared release forms",
      "Safety planning for volatile relationships",
      "Transportation stipends when funding allows",
    ],
    image: "https://picsum.photos/seed/fern-svc-preg/1100/720",
    alt: "A private counseling room with comfortable seating and soft daylight",
    align: "left" as const,
  },
  {
    id: "material",
    title: "Material support",
    lede:
      "Diapers, maternity wear, infant clothing, and nutrition staples—organized like a boutique, not a surplus line.",
    bullets: [
      "Quarterly size-forwarding reminders via SMS",
      "Seasonal kits for weather shifts and school start",
      "Partner pantry credits at neighborhood grocers",
    ],
    image: "https://picsum.photos/seed/fern-svc-material/1100/720",
    alt: "Shelves of neatly labeled baby supplies in a warm-toned storeroom",
    align: "right" as const,
  },
  {
    id: "stability",
    title: "Family stabilization",
    lede:
      "Budget coaching, landlord letter support, and benefits navigation with clear milestones—so progress feels measurable, not chaotic.",
    bullets: [
      "Weekly office hours with a housing navigator",
      "Document prep workshops with childcare onsite",
      "Warm introductions to legal aid when needed",
    ],
    image: "https://picsum.photos/seed/fern-svc-stability/1100/720",
    alt: "A facilitator working through paperwork alongside a parent at a wide desk",
    align: "left" as const,
  },
  {
    id: "residential",
    title: "Residential care",
    lede:
      "A small home setting with predictable schedules, on-site education liaisons, and therapists who collaborate with caregivers weekly.",
    bullets: [
      "Trauma-informed routines with sensory-friendly spaces",
      "Sibling grouping when placements allow",
      "Gradual transition planning with trusted adults",
    ],
    image: "https://picsum.photos/seed/fern-svc-home/1100/720",
    alt: "A shared dining table set for breakfast with morning light across the room",
    align: "right" as const,
  },
];

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <section className={styles.intro} aria-label="Services introduction">
        <div className="container">
          <ScrollReveal variant="fadeUp">
            <p className={styles.kicker}>Programs</p>
            <h1 className={styles.title}>Services that stay human at scale</h1>
            <p className={styles.lead}>
              Each program is designed to overlap: advocacy informs what we
              stock on shelves, and residential staff share insights that keep
              material support dignified—not generic.
            </p>
            <div className={styles.jump}>
              <span className={styles.jumpLabel}>Jump to</span>
              <ul className={styles.jumpList}>
                {serviceBlocks.map((b) => (
                  <li key={b.id}>
                    <a className={styles.jumpLink} href={`#${b.id}`}>
                      {b.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {serviceBlocks.map((block) => {
        const isRight = block.align === "right";
        return (
          <section
            key={block.id}
            id={block.id}
            className={styles.block}
            aria-labelledby={`${block.id}-title`}
          >
            <div className="container">
              <div
                className={`${styles.blockGrid} ${isRight ? styles.blockGridReverse : ""}`}
              >
                <ScrollReveal variant={isRight ? "fadeLeft" : "fadeRight"}>
                  <div className={styles.media}>
                    <Image
                      src={block.image}
                      alt={block.alt}
                      width={1100}
                      height={720}
                      sizes="(max-width: 900px) 100vw, 50vw"
                      className={styles.mediaImage}
                    />
                  </div>
                </ScrollReveal>
                <ScrollReveal variant={isRight ? "fadeRight" : "fadeLeft"}>
                  <div className={styles.copy}>
                    <h2 className={styles.blockTitle} id={`${block.id}-title`}>
                      {block.title}
                    </h2>
                    <p className={styles.blockLede}>{block.lede}</p>
                    <ul className={styles.bullets}>
                      {block.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <Link href="/contact" className={styles.blockCta}>
                      Talk with our team
                    </Link>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>
        );
      })}

      <section className={styles.faq} aria-labelledby="faq-title">
        <div className="container">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions families ask early"
              description="Transparency reduces anxiety. If you do not see your situation, reach out— we route requests quickly."
              align="split"
              titleId="faq-title"
            />
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delayMs={120}>
            <FaqAccordion items={faqItems} />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
