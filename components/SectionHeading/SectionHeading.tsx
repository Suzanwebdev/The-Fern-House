import styles from "./SectionHeading.module.css";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "split";
  titleId?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  titleId,
}: Props) {
  return (
    <div
      className={`${styles.wrap} ${align === "split" ? styles.split : ""}`}
    >
      <div>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2 className={styles.title} id={titleId}>
          {title}
        </h2>
      </div>
      {description ? (
        <p className={styles.desc}>{description}</p>
      ) : null}
    </div>
  );
}
