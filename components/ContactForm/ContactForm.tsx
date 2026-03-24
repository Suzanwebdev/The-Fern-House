"use client";

import { useMemo, useState } from "react";
import styles from "./ContactForm.module.css";

type FormState = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
};

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  topic: "general",
  message: "",
};

function validate(state: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!state.name.trim()) errors.name = "Please enter your name.";
  if (!state.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!state.message.trim()) errors.message = "Please enter a short message.";
  if (state.message.trim().length < 12) {
    errors.message = "A little more detail helps us route your request.";
  }
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const topicOptions = useMemo(
    () => [
      { value: "general", label: "General inquiry" },
      { value: "pregnancy", label: "Pregnancy services" },
      { value: "donate", label: "Giving or partnerships" },
      { value: "volunteer", label: "Volunteering" },
    ],
    [],
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  const onChange =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
    };

  if (submitted) {
    return (
      <div className={styles.success} role="status">
        <h2 className={styles.successTitle}>Thank you</h2>
        <p className={styles.successText}>
          Your message is ready to send. This front-end demo does not deliver
          email—wire this form to your provider when you deploy.
        </p>
        <button
          type="button"
          className={styles.reset}
          onClick={() => {
            setSubmitted(false);
            setValues(initial);
            setErrors({});
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Full name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={onChange("name")}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name ? (
            <p id="contact-name-error" className={styles.error}>
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email ? (
            <p id="contact-email-error" className={styles.error}>
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="contact-phone">Phone (optional)</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={onChange("phone")}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-topic">Topic</label>
          <select
            id="contact-topic"
            name="topic"
            value={values.topic}
            onChange={onChange("topic")}
          >
            {topicOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">How can we help?</label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          value={values.message}
          onChange={onChange("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
        />
        {errors.message ? (
          <p id="contact-message-error" className={styles.error}>
            {errors.message}
          </p>
        ) : null}
      </div>

      <button type="submit" className={styles.submit}>
        Submit inquiry
      </button>
    </form>
  );
}
