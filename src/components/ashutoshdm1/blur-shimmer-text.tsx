"use client";

import type { Transition, Variants } from "motion/react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { cn } from "@/lib/utils";

type MotionElement =
  | typeof motion.p
  | typeof motion.span
  | typeof motion.code
  | typeof motion.h1
  | typeof motion.h2
  | typeof motion.h3;

export type BlurShimmerTextProps = {
  /** Element to render as.
   * @defaultValue motion.p */
  as?: MotionElement;
  /** Additional class names. */
  className?: string;
  /** Seconds each text is visible before switching.
   * @defaultValue 2 */
  interval?: number;
  /** Blur radius in pixels at the peak of the shimmer effect.
   * @defaultValue 6 */
  blur?: number;
  /** Motion transition for the blur sweep. */
  transition?: Transition;
  /** Motion variants for each character. Overrides the blur prop. */
  variants?: Variants;
  /** List of phrases to loop through. */
  texts: string[];
};

export function BlurShimmerText({
  as = motion.p,
  className,
  interval = 2,
  blur = 6,
  transition = { duration: 0.5 },
  variants,
  texts,
}: BlurShimmerTextProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const Component = as as typeof motion.p;

  const resolvedVariants: Variants = variants ?? {
    initial: { filter: `blur(${blur}px)`, opacity: 0 },
    animate: { filter: "blur(0px)", opacity: 1 },
    exit: { filter: `blur(${blur}px)`, opacity: 0 },
  };

  React.useEffect(() => {
    if (!texts || texts.length === 0) return;

    const timeout = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length);
    }, interval * 1000);

    return () => clearInterval(timeout);
  }, [texts, interval]);

  if (!texts || texts.length === 0) return null;

  const duration = (transition.duration as number) || 0.6;

  return (
    <div className={cn("inline-grid overflow-hidden", className)}>
      <AnimatePresence mode="wait">
        <Component
          key={currentIndex}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={resolvedVariants}
          transition={transition}
          className="col-start-1 row-start-1"
        >
          {texts[currentIndex].split("").map((char, index) => (
            <motion.span
              // biome-ignore lint/suspicious/noArrayIndexKey: characters in a static phrase may repeat
              key={`${currentIndex}-${index}-${char}`}
              initial={{ filter: `blur(${blur}px)`, opacity: 0 }}
              animate={{ filter: "blur(0px)", opacity: 1 }}
              exit={{ filter: `blur(${blur}px)`, opacity: 0 }}
              transition={{
                duration: duration * 0.8,
                delay: (index * duration) / texts[currentIndex].length,
              }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </Component>
      </AnimatePresence>
    </div>
  );
}

export default BlurShimmerText;
