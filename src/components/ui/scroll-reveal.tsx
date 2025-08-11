"use client";

import { motion, useInView, useAnimation, Variants, useReducedMotion } from "framer-motion";
import { useRef, useEffect, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
  once?: boolean;
}

export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.5,
  y = 75,
  className,
  once = true,
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once });
  const mainControls = useAnimation();

  useEffect(() => {
    if (reduceMotion) return;
    if (isInView) {
      mainControls.start("visible");
    } else if (!once) {
      mainControls.start("hidden");
    }
  }, [isInView, mainControls, once, reduceMotion]);

  const variants: Variants = reduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : { hidden: { opacity: 0, y }, visible: { opacity: 1, y: 0 } };

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div
        variants={variants}
        initial="hidden"
        animate={reduceMotion ? undefined : mainControls}
        transition={reduceMotion ? undefined : { duration, delay, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </div>
  );
}
