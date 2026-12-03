"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BrandMark } from "@/components/ui/BrandMark";

export function BrandLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const seen = sessionStorage.getItem("verdea-loader-seen");
    if (!seen) {
      setVisible(true);
      sessionStorage.setItem("verdea-loader-seen", "true");
      const timer = setTimeout(() => setVisible(false), 1100);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] bg-forest flex flex-col items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center space-y-3"
          >
            <BrandMark variant="light" size="xl" />
            <p className="text-[11px] uppercase tracking-[0.28em] text-sage/90">
              Skin &amp; Nature
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
