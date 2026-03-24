import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./HomeAbout.module.css";

export function HomeAbout() {
  return (
    <section className={styles.section} aria-labelledby="home-about-title">
      <div className="container">
        <div className={styles.layout}>
          <ScrollReveal variant="fadeRight" className={styles.visual}>
            <div className={styles.frame}>
              <Image
                src="https://picsum.photos/seed/fern-about/900/1100"
                alt="A sunlit common room with soft seating where families meet with advocates"
                width={900}
                height={1100}
                sizes="(max-width: 900px) 100vw, 46vw"
                className={styles.image}
                priority={false}
              />
              <div className={styles.plaque} aria-hidden>
                <span className={styles.plaqueK}>Est. 2008</span>
                <span className={styles.plaqueV}>Community-led</span>
              </div>
            </div>
          </ScrollReveal>

          <div className={styles.copy}>
            <ScrollReveal variant="fadeLeft">
              <p className={styles.eyebrow}>About us</p>
              <h2 className={styles.title} id="home-about-title">
                A steady presence for fragile seasons
              </h2>
              <p className={styles.lead}>
                The Fern House began as a volunteer-led response to families
                falling through the cracks—too often asked to choose between
                shelter, diapers, and honest guidance. Today we pair licensed
                referrals with on-site advocacy and a small residential program
                for children who need safety and rhythm.
              </p>
              <p className={styles.body}>
                We are not here to perform urgency. We are here to build trust,
                move at a humane pace, and keep showing up after the first
                conversation ends.
              </p>
              <Link href="/about" className={styles.link}>
                Read our story
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
