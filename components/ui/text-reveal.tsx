"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";

const revealEase = [0.16, 1, 0.3, 1] as const;

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type TextRevealProps = {
  children: string;
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  lineStagger?: number;
  margin?: `${number}px ${number}px ${number}% ${number}px` | string;
};

export function TextReveal({
  children,
  className,
  delay = 0,
  duration = 1.6,
  immediate = false,
  lineStagger = 0.1,
  margin = "0px 0px -10% 0px",
}: TextRevealProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [lineIndexes, setLineIndexes] = useState<number[]>([]);
  const [isMeasured, setIsMeasured] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(rootRef, {
    once: true,
    margin,
  });
  const words = children.trim().split(/\s+/);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let isCancelled = false;

    const measureLines = () => {
      if (isCancelled) return;

      const tops: number[] = [];
      const nextLineIndexes = wordRefs.current.map((word) => {
        if (!word) return 0;

        const top = Math.round(word.offsetTop);
        let lineIndex = tops.findIndex((lineTop) => Math.abs(lineTop - top) <= 1);

        if (lineIndex === -1) {
          lineIndex = tops.length;
          tops.push(top);
        }

        return lineIndex;
      });

      setLineIndexes((current) => {
        if (
          current.length === nextLineIndexes.length &&
          current.every((lineIndex, index) => lineIndex === nextLineIndexes[index])
        ) {
          return current;
        }

        return nextLineIndexes;
      });
      setIsMeasured(true);
    };

    measureLines();

    const resizeObserver = new ResizeObserver(measureLines);
    resizeObserver.observe(root);
    void document.fonts?.ready.then(measureLines);

    return () => {
      isCancelled = true;
      resizeObserver.disconnect();
    };
  }, [children]);

  const shouldReveal = prefersReducedMotion || (isMeasured && (immediate || isInView));

  return (
    <span ref={rootRef} className={cn("relative inline-block max-w-full", className)}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span
              ref={(node) => {
                wordRefs.current[index] = node;
              }}
              className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
            >
              <motion.span
                className="inline-block"
                initial={false}
                animate={
                  shouldReveal
                    ? { clipPath: "inset(0% -5% -25% 0%)", opacity: 1, y: "0%" }
                    : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0, y: "105%" }
                }
                transition={{
                  delay: prefersReducedMotion ? 0 : delay + (lineIndexes[index] ?? 0) * lineStagger,
                  duration: prefersReducedMotion ? 0 : duration,
                  ease: revealEase,
                }}
              >
                {word}
              </motion.span>
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}

