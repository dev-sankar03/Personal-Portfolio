"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** A 0.2s fade between routes — short enough not to feel like waiting. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
