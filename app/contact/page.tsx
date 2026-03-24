import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm/ContactForm";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach The Fern House for appointments, partnership conversations, and volunteer onboarding in Teshie, Accra-Ghana.",
  openGraph: {
    title: "Contact | The Fern House",
    description:
      "Call, email, or send a message—our team routes inquiries within two business days.",
  },
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <section className={styles.intro} aria-label="Contact introduction">
        <div className="container">
          <ScrollReveal variant="fadeUp">
            <p className={styles.kicker}>Contact</p>
            <h1 className={styles.title}>Let&apos;s plan the right next step</h1>
            <p className={styles.lead}>
              Whether you need advocacy, want to volunteer, or are exploring
              partnership, we read every message with care. If you are unsafe,
              please contact local emergency services first.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.grid} aria-label="Contact methods and form">
        <div className="container">
          <div className={styles.layout}>
            <ScrollReveal variant="fadeRight">
              <aside className={styles.aside}>
                <h2 className={styles.h2}>Visit</h2>
                <p className={styles.p}>
                  142 River Birch Lane
                  <br />
                  Teshie, Accra-Ghana
                </p>
                <h2 className={styles.h2}>Call</h2>
                <p className={styles.p}>
                  <a className={styles.link} href="tel:+233531158811">
                    (053) 115-8811
                  </a>
                </p>
                <h2 className={styles.h2}>Email</h2>
                <p className={styles.p}>
                  <a
                    className={styles.link}
                    href="mailto:hello@thefernhouse.org"
                  >
                    hello@thefernhouse.org
                  </a>
                </p>
                <div className={styles.hours}>
                  <h2 className={styles.h2}>Hours</h2>
                  <p className={styles.p}>
                    Tuesday–Thursday, 10:00 a.m.–4:00 p.m.
                    <br />
                    Friday by appointment
                  </p>
                </div>
              </aside>
            </ScrollReveal>

            <ScrollReveal variant="fadeLeft">
              <div className={styles.formWrap}>
                <h2 className={styles.formTitle}>Send a message</h2>
                <p className={styles.formSub}>
                  Front-end validation only—connect this form to your email API
                  or CRM before launch.
                </p>
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className={styles.map} aria-label="Map">
        <div className="container">
          <ScrollReveal variant="fadeUp">
            <h2 className={styles.mapTitle}>Location</h2>
            <p className={styles.mapNote}>
              Map placeholder for Teshie, Accra—replace the embed src with your
              verified Google Maps iframe when available.
            </p>
            <div className={styles.mapFrame}>
              <iframe
                title="Map showing Teshie, Accra-Ghana"
                className={styles.iframe}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-0.14%2C5.55%2C-0.09%2C5.62&amp;layer=mapnik&amp;marker=5.5833%2C-0.1167"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
