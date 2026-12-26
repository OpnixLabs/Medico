"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentType } from "react";
import {
  BandageSvg,
  BlisterPackSvg,
  CapsuleSvg,
  CrossAccentSvg,
  DropperBottleSvg,
  HeartPulseSvg,
  MedicineBottleSvg,
  MortarCupSvg,
  RoundTabletSvg,
  RxPadSvg,
  ThermometerSvg,
} from "./MedicalSvgs";

interface BloomItem {
  id: string;
  Icon: ComponentType<{ className?: string }>;
  sizeClass: string;
  x: string;
  y: string;
  rotate: number;
  opacity: number;
  delay: number;
  duration: number;
  floatDistance: number;
  floatDuration: number;
}

/**
 * All items originate at (left: 50%, top: 65vh) behind the center phone
 * and bloom radially outward like petals:
 * - Large hero illustrations travel to the outer left/right/upper arc.
 * - Small subtle accents fill the inner ring at low opacity behind the text.
 */
const BLOOM_ITEMS: BloomItem[] = [
  // Outer arc — Left (large, crisp)
  {
    id: "capsule-outer-left",
    Icon: CapsuleSvg,
    sizeClass: "size-16 xl:size-20",
    x: "-38vw",
    y: "-54vh",
    rotate: -10,
    opacity: 0.82,
    delay: 0.08,
    duration: 1.05,
    floatDistance: 8,
    floatDuration: 5.4,
  },
  {
    id: "bottle-outer-left",
    Icon: MedicineBottleSvg,
    sizeClass: "w-20 xl:w-24",
    x: "-44vw",
    y: "-32vh",
    rotate: -7,
    opacity: 0.82,
    delay: 0.14,
    duration: 1.15,
    floatDistance: 7,
    floatDuration: 6.2,
  },
  {
    id: "bandage-outer-left",
    Icon: BandageSvg,
    sizeClass: "w-20 xl:w-24",
    x: "-41vw",
    y: "-8vh",
    rotate: 8,
    opacity: 0.72,
    delay: 0.2,
    duration: 1.1,
    floatDistance: 6,
    floatDuration: 5.7,
  },
  {
    id: "blister-outer-left",
    Icon: BlisterPackSvg,
    sizeClass: "w-16 xl:w-20",
    x: "-36vw",
    y: "11vh",
    rotate: 12,
    opacity: 0.76,
    delay: 0.26,
    duration: 1.0,
    floatDistance: 7,
    floatDuration: 5.9,
  },

  // Outer arc — Right (large, crisp)
  {
    id: "dropper-outer-right",
    Icon: DropperBottleSvg,
    sizeClass: "w-16 xl:w-20",
    x: "38vw",
    y: "-54vh",
    rotate: 8,
    opacity: 0.82,
    delay: 0.1,
    duration: 1.08,
    floatDistance: 8,
    floatDuration: 5.7,
  },
  {
    id: "rxpad-outer-right",
    Icon: RxPadSvg,
    sizeClass: "w-20 xl:w-24",
    x: "44vw",
    y: "-30vh",
    rotate: 7,
    opacity: 0.82,
    delay: 0.16,
    duration: 1.16,
    floatDistance: 7,
    floatDuration: 6.4,
  },
  {
    id: "mortar-outer-right",
    Icon: MortarCupSvg,
    sizeClass: "w-16 xl:w-20",
    x: "41vw",
    y: "-6vh",
    rotate: -6,
    opacity: 0.72,
    delay: 0.22,
    duration: 1.1,
    floatDistance: 6,
    floatDuration: 5.6,
  },
  {
    id: "thermometer-outer-right",
    Icon: ThermometerSvg,
    sizeClass: "w-24 xl:w-28",
    x: "37vw",
    y: "12vh",
    rotate: -8,
    opacity: 0.76,
    delay: 0.28,
    duration: 1.02,
    floatDistance: 7,
    floatDuration: 5.5,
  },

  // Upper outer crown (balanced overhead petals framing the headline)
  {
    id: "tablet-crown-left",
    Icon: RoundTabletSvg,
    sizeClass: "size-9 xl:size-11",
    x: "-24vw",
    y: "-57vh",
    rotate: 14,
    opacity: 0.48,
    delay: 0.18,
    duration: 1.1,
    floatDistance: 5,
    floatDuration: 4.9,
  },
  {
    id: "bandage-crown-right",
    Icon: BandageSvg,
    sizeClass: "w-14 xl:w-16",
    x: "25vw",
    y: "-56vh",
    rotate: -14,
    opacity: 0.45,
    delay: 0.2,
    duration: 1.12,
    floatDistance: 5,
    floatDuration: 5.1,
  },
  {
    id: "cross-crown-center-left",
    Icon: CrossAccentSvg,
    sizeClass: "size-4",
    x: "-12vw",
    y: "-59vh",
    rotate: 12,
    opacity: 0.34,
    delay: 0.24,
    duration: 1.0,
    floatDistance: 4,
    floatDuration: 4.5,
  },
  {
    id: "cross-crown-center-right",
    Icon: CrossAccentSvg,
    sizeClass: "size-4",
    x: "12vw",
    y: "-58vh",
    rotate: -12,
    opacity: 0.34,
    delay: 0.26,
    duration: 1.0,
    floatDistance: 4,
    floatDuration: 4.6,
  },

  // Inner soft ring (small, low opacity behind text/phone edges)
  {
    id: "heart-inner-left",
    Icon: HeartPulseSvg,
    sizeClass: "w-11 xl:w-12",
    x: "-30vw",
    y: "-24vh",
    rotate: -10,
    opacity: 0.42,
    delay: 0.28,
    duration: 1.05,
    floatDistance: 5,
    floatDuration: 5.2,
  },
  {
    id: "capsule-inner-left",
    Icon: CapsuleSvg,
    sizeClass: "size-10 xl:size-11",
    x: "-27vw",
    y: "-2vh",
    rotate: 36,
    opacity: 0.38,
    delay: 0.32,
    duration: 0.98,
    floatDistance: 5,
    floatDuration: 5.0,
  },
  {
    id: "tablet-inner-right",
    Icon: RoundTabletSvg,
    sizeClass: "size-10 xl:size-11",
    x: "30vw",
    y: "-20vh",
    rotate: -12,
    opacity: 0.42,
    delay: 0.3,
    duration: 1.05,
    floatDistance: 5,
    floatDuration: 5.3,
  },
  {
    id: "heart-inner-right",
    Icon: HeartPulseSvg,
    sizeClass: "w-10 xl:w-12",
    x: "27vw",
    y: "4vh",
    rotate: 12,
    opacity: 0.38,
    delay: 0.34,
    duration: 0.98,
    floatDistance: 5,
    floatDuration: 4.9,
  },
  {
    id: "cross-inner-left-top",
    Icon: CrossAccentSvg,
    sizeClass: "size-4",
    x: "-22vw",
    y: "-40vh",
    rotate: 15,
    opacity: 0.26,
    delay: 0.3,
    duration: 0.95,
    floatDistance: 4,
    floatDuration: 4.4,
  },
  {
    id: "cross-inner-right-top",
    Icon: CrossAccentSvg,
    sizeClass: "size-4",
    x: "22vw",
    y: "-38vh",
    rotate: -15,
    opacity: 0.26,
    delay: 0.32,
    duration: 0.95,
    floatDistance: 4,
    floatDuration: 4.7,
  },
  {
    id: "cross-inner-left-low",
    Icon: CrossAccentSvg,
    sizeClass: "size-3.5",
    x: "-33vw",
    y: "-42vh",
    rotate: -10,
    opacity: 0.36,
    delay: 0.22,
    duration: 1.0,
    floatDistance: 4,
    floatDuration: 4.8,
  },
  {
    id: "cross-inner-right-low",
    Icon: CrossAccentSvg,
    sizeClass: "size-3.5",
    x: "33vw",
    y: "-42vh",
    rotate: 10,
    opacity: 0.36,
    delay: 0.24,
    duration: 1.0,
    floatDistance: 4,
    floatDuration: 4.6,
  },
];

export function HeroMedicalIllustrations() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 inset-x-0 z-0 hidden h-[calc(100dvh-6.5rem)] overflow-hidden text-primary lg:block"
    >
      {BLOOM_ITEMS.map((item) => {
        const { Icon } = item;

        return (
          <motion.div
            key={item.id}
            initial={
              reducedMotion
                ? {
                    x: item.x,
                    y: item.y,
                    scale: 1,
                    rotate: item.rotate,
                    opacity: item.opacity,
                  }
                : {
                    x: "0vw",
                    y: "0vh",
                    scale: 0.25,
                    rotate: 0,
                    opacity: 0,
                  }
            }
            animate={{
              x: item.x,
              y: item.y,
              scale: 1,
              rotate: item.rotate,
              opacity: item.opacity,
            }}
            transition={{
              duration: reducedMotion ? 0 : item.duration,
              delay: reducedMotion ? 0 : item.delay,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute top-[65vh] left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
          >
            <motion.div
              animate={
                reducedMotion ? undefined : { y: [0, -item.floatDistance, 0] }
              }
              transition={{
                duration: item.floatDuration,
                delay: item.delay + item.duration * 0.6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <Icon className={item.sizeClass} />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
