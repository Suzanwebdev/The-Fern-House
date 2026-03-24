"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Modal } from "@/components/Modal/Modal";
import styles from "./SupportModalContext.module.css";

type SupportModalContextValue = {
  openSupportModal: () => void;
};

const SupportModalContext = createContext<SupportModalContextValue | null>(
  null,
);

export function SupportModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openSupportModal = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ openSupportModal }),
    [openSupportModal],
  );

  return (
    <SupportModalContext.Provider value={value}>
      {children}
      <Modal open={open} title="Partner with The Fern House" onClose={close}>
        <p className={styles.lead}>
          Monthly partners help us keep counseling rooms stocked, meals
          consistent, and beds ready for children who need a calm, steady home.
        </p>
        <ul className={styles.list}>
          <li>Recurring giving with clear impact reporting</li>
          <li>In-kind drives coordinated with your team</li>
          <li>Volunteer days for facilities and events</li>
        </ul>
        <p className={styles.note}>
          This demo site does not process payments. Replace this panel with your
          preferred donation platform link.
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={close}>
            Close
          </button>
          <Link className={styles.secondary} href="/contact">
            Talk to our team
          </Link>
        </div>
      </Modal>
    </SupportModalContext.Provider>
  );
}

export function useSupportModal(): SupportModalContextValue {
  const ctx = useContext(SupportModalContext);
  if (!ctx) {
    throw new Error("useSupportModal must be used within SupportModalProvider");
  }
  return ctx;
}
