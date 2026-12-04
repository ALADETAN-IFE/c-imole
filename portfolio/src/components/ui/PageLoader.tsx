"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";

const MIN_DISPLAY_MS = 3000;

export default function PageLoader() {
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMinTimeElapsed(true);
    }, MIN_DISPLAY_MS);

    const handleLoad = () => setPageLoaded(true);
    let readyTimer: ReturnType<typeof setTimeout> | undefined;

    if (document.readyState === "complete") {
      readyTimer = setTimeout(handleLoad, 0);
    } else {
      window.addEventListener("load", handleLoad, { once: true });
    }

    return () => {
      clearTimeout(timer);
      if (readyTimer) clearTimeout(readyTimer);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  const isVisible = !(minTimeElapsed && pageLoaded);

  useEffect(() => {
    document.body.style.overflow = isVisible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          aria-label="Loading portfolio"
          role="status"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-secondary px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.7, 0.35] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute h-24 w-24 rounded-full bg-primary/25 blur-md"
              />
              <Image
                src="/Figmora.png"
                alt="Priscilla Ijomah logo"
                width={64}
                height={64}
                priority
                className="relative h-16 w-16 object-contain"
              />
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <p className="text-base font-semibold tracking-wide text-white">
                Priscilla Ijomah
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                Product Designer
              </p>
            </div>

            <div className="h-1 w-48 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-primary"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
