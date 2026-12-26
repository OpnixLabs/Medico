"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { type RefObject, useEffect, useId, useState } from "react";

interface Point {
  x: number;
  y: number;
}

interface PathGeometry {
  d: string;
  width: number;
  height: number;
  tailStartY: number;
  tailEndY: number;
  badgeFractions: number[];
}

interface ProcessTimelinePathProps {
  containerRef: RefObject<HTMLDivElement | null>;
  rowRefs: RefObject<(HTMLDivElement | null)[]>;
  badgeRefs: RefObject<(HTMLSpanElement | null)[]>;
  onActiveChange: (activeCount: number) => void;
}

function fmt(n: number): string {
  return n.toFixed(1);
}

/**
 * Builds one continuous path through every badge center, routing horizontal
 * segments strictly through the vertical midpoint of the whitespace gap
 * between alternating rows so the stroke never crosses an image.
 */
function buildConnectorGeometry(
  points: Point[],
  gapMids: number[],
  width: number,
  height: number,
): PathGeometry | null {
  if (points.length < 2 || width === 0 || height === 0) return null;

  const last = points[points.length - 1];
  const tailStartY = last.y;
  const tailEndY = Math.min(height, last.y + 84);

  const segments: string[] = [`M ${fmt(points[0].x)} ${fmt(points[0].y)}`];
  const cumulativeAtBadge: number[] = [0];
  let totalLength = 0;

  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const dx = next.x - curr.x;

    if (Math.abs(dx) <= 4) {
      // Mobile single-column layout: straight vertical line
      segments.push(`L ${fmt(next.x)} ${fmt(next.y)}`);
      totalLength += Math.abs(next.y - curr.y);
      cumulativeAtBadge.push(totalLength);
      continue;
    }

    const yMid = gapMids[i] ?? (curr.y + next.y) / 2;
    const dir = dx > 0 ? 1 : -1;
    const r = Math.max(
      0,
      Math.min(
        24,
        Math.abs(dx) / 2,
        Math.abs(yMid - curr.y) / 2,
        Math.abs(next.y - yMid) / 2,
      ),
    );

    const verticalDown1 = Math.max(0, yMid - r - curr.y);
    const horizontalSpan = Math.max(0, Math.abs(dx) - 2 * r);
    const verticalDown2 = Math.max(0, next.y - (yMid + r));
    const arcLen = (Math.PI / 2) * r;

    segments.push(`L ${fmt(curr.x)} ${fmt(yMid - r)}`);
    segments.push(
      `Q ${fmt(curr.x)} ${fmt(yMid)} ${fmt(curr.x + dir * r)} ${fmt(yMid)}`,
    );
    segments.push(`L ${fmt(next.x - dir * r)} ${fmt(yMid)}`);
    segments.push(
      `Q ${fmt(next.x)} ${fmt(yMid)} ${fmt(next.x)} ${fmt(yMid + r)}`,
    );
    segments.push(`L ${fmt(next.x)} ${fmt(next.y)}`);

    totalLength +=
      verticalDown1 + arcLen + horizontalSpan + arcLen + verticalDown2;
    cumulativeAtBadge.push(totalLength);
  }

  // Soft trailing tail below the final badge
  if (tailEndY > last.y) {
    segments.push(`L ${fmt(last.x)} ${fmt(tailEndY)}`);
    totalLength += tailEndY - last.y;
  }

  const badgeFractions = cumulativeAtBadge.map((len) =>
    totalLength > 0 ? len / totalLength : 0,
  );

  return {
    d: segments.join(" "),
    width,
    height,
    tailStartY,
    tailEndY,
    badgeFractions,
  };
}

export function ProcessTimelinePath({
  containerRef,
  rowRefs,
  badgeRefs,
  onActiveChange,
}: ProcessTimelinePathProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackGradientId = useId();
  const activeGradientId = useId();
  const [geometry, setGeometry] = useState<PathGeometry | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function measure() {
      const root = containerRef.current;
      if (!root) return;
      const rootRect = root.getBoundingClientRect();

      const badges = badgeRefs.current.filter(
        (el): el is HTMLSpanElement => el !== null,
      );
      const rows = rowRefs.current.filter(
        (el): el is HTMLDivElement => el !== null,
      );

      if (badges.length < 2 || rows.length < 2) return;

      const points: Point[] = badges.map((badge) => {
        const rect = badge.getBoundingClientRect();
        return {
          x: rect.left - rootRect.left + rect.width / 2,
          y: rect.top - rootRect.top + rect.height / 2,
        };
      });

      const gapMids: number[] = [];
      for (let i = 0; i < rows.length - 1; i++) {
        const currBottom =
          rows[i].getBoundingClientRect().bottom - rootRect.top;
        const nextTop = rows[i + 1].getBoundingClientRect().top - rootRect.top;
        gapMids.push((currBottom + nextTop) / 2);
      }

      const nextGeometry = buildConnectorGeometry(
        points,
        gapMids,
        rootRect.width,
        rootRect.height,
      );

      if (nextGeometry) {
        setGeometry((prev) =>
          prev &&
          prev.d === nextGeometry.d &&
          prev.width === nextGeometry.width &&
          prev.height === nextGeometry.height
            ? prev
            : nextGeometry,
        );
      }
    }

    measure();
    const rafId = requestAnimationFrame(measure);

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    for (const row of rowRefs.current) {
      if (row) observer.observe(row);
    }

    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [containerRef, rowRefs, badgeRefs]);

  useEffect(() => {
    if (prefersReducedMotion && geometry) {
      onActiveChange(geometry.badgeFractions.length);
    }
  }, [prefersReducedMotion, geometry, onActiveChange]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (!geometry || prefersReducedMotion) return;
    let count = 1;
    for (let i = 1; i < geometry.badgeFractions.length; i++) {
      // Activate slightly as the line touches the top edge of the badge
      if (latest >= geometry.badgeFractions[i] - 0.02) {
        count = i + 1;
      }
    }
    onActiveChange(count);
  });

  if (!geometry) return null;

  const fadeStart = geometry.tailStartY + 12;

  return (
    <svg
      aria-hidden="true"
      width={geometry.width}
      height={geometry.height}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      className="pointer-events-none absolute inset-0 z-0 overflow-visible"
    >
      <defs>
        <linearGradient
          id={trackGradientId}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1={fadeStart}
          x2="0"
          y2={geometry.tailEndY}
        >
          <stop offset="0%" stopColor="var(--border)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--border)" stopOpacity="0" />
        </linearGradient>

        <linearGradient
          id={activeGradientId}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1={fadeStart}
          x2="0"
          y2={geometry.tailEndY}
        >
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Static muted track */}
      <path
        d={geometry.d}
        fill="none"
        stroke={`url(#${trackGradientId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Scroll-drawn emerald path */}
      <motion.path
        d={geometry.d}
        fill="none"
        stroke={`url(#${activeGradientId})`}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          pathLength: prefersReducedMotion ? 1 : smoothProgress,
        }}
      />
    </svg>
  );
}
