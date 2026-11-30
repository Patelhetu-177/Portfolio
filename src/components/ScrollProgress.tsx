"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-[3px] bg-zinc-900/[0.04] dark:bg-white/[0.06]"
    >
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-sky-500 via-sky-400 to-sky-300 will-change-transform"
        style={{ scaleX }}
      />
    </div>
  );
}
