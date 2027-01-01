"use client";

import React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useSite } from "@/context/SiteContext";

interface PuzzlePieceConfig {
  id: string;
  letter: string;
  // Target slot offset from center of the WEZTURN row (in px)
  targetX: number;
  targetY: number;
  // Scattered starting offsets (in vw/vh-like px)
  startX: number;
  startY: number;
  startRotate: number;
  // Jigsaw tab directions
  tabRight?: boolean;
  blankLeft?: boolean;
  accent?: boolean;
}

const PIECES: PuzzlePieceConfig[] = [
  {
    id: "p-w",
    letter: "W",
    targetX: -270,
    targetY: 0,
    startX: -460,
    startY: -260,
    startRotate: -34,
    tabRight: true,
    accent: true,
  },
  {
    id: "p-e",
    letter: "E",
    targetX: -180,
    targetY: 0,
    startX: 380,
    startY: -220,
    startRotate: 28,
    blankLeft: true,
    tabRight: true,
  },
  {
    id: "p-z",
    letter: "Z",
    targetX: -90,
    targetY: 0,
    startX: -390,
    startY: 160,
    startRotate: -22,
    blankLeft: true,
    tabRight: true,
    accent: true,
  },
  {
    id: "p-t",
    letter: "T",
    targetX: 0,
    targetY: 0,
    startX: 290,
    startY: 220,
    startRotate: 36,
    blankLeft: true,
    tabRight: true,
  },
  {
    id: "p-u",
    letter: "U",
    targetX: 90,
    targetY: 0,
    startX: -260,
    startY: -140,
    startRotate: 24,
    blankLeft: true,
    tabRight: true,
  },
  {
    id: "p-r",
    letter: "R",
    targetX: 180,
    targetY: 0,
    startX: 430,
    startY: 90,
    startRotate: -30,
    blankLeft: true,
    tabRight: true,
    accent: true,
  },
  {
    id: "p-n",
    letter: "N",
    targetX: 270,
    targetY: 0,
    startX: -150,
    startY: 270,
    startRotate: 19,
    blankLeft: true,
  },
];

function PuzzlePiece({
  piece,
  progress,
}: {
  piece: PuzzlePieceConfig;
  progress: MotionValue<number>;
}) {
  // Scatter from 0.10 -> snap into WEZTURN by 0.92
  const x = useTransform(progress, [0.08, 0.92], [piece.startX, piece.targetX]);
  const y = useTransform(progress, [0.08, 0.92], [piece.startY, piece.targetY]);
  const rotate = useTransform(
    progress,
    [0.08, 0.92],
    [piece.startRotate, 0]
  );

  // Build SVG jigsaw path (88x82 viewBox)
  const path = [
    "M 10 8",
    "H 80",
    piece.tabRight
      ? "V 31 C 92 31, 92 51, 80 51 V 74"
      : "V 74",
    "H 10",
    piece.blankLeft
      ? "V 51 C 22 51, 22 31, 10 31 V 8"
      : "V 8",
    "Z",
  ].join(" ");

  return (
    <motion.div
      style={{ x, y, rotate }}
      className="absolute flex items-center justify-center"
    >
      <div className="relative flex items-center justify-center w-[96px] h-[84px]">
        <svg viewBox="0 0 98 82" className="w-full h-full overflow-visible">
          <path
            d={path}
            fill={piece.accent ? "rgba(37, 99, 235, 0.24)" : "rgba(15, 23, 42, 0.11)"}
            stroke={piece.accent ? "rgba(37, 99, 235, 0.55)" : "rgba(15, 23, 42, 0.28)"}
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
        {piece.letter && (
          <span
            className="absolute text-3xl font-extrabold tracking-tight select-none"
            style={{
              fontFamily: "var(--wz-font-heading)",
              color: piece.accent ? "#1D4ED8" : "#0F172A",
            }}
          >
            {piece.letter}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function ScrollPuzzleBackground() {
  const { animations } = useSite();
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    restDelta: 0.001,
  });

  // Ramps up visibility as pieces approach the Puzzle section, then hides completely after crossing it
  const containerOpacity = useTransform(
    smoothProgress,
    [0.06, 0.18, 0.55, 0.78, 0.84],
    [0, 0.22, 0.55, 0.9, 0]
  );

  if (!animations.enabled || prefersReduced) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity: containerOpacity }}
      className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden"
    >
      <div className="relative flex items-center justify-center scale-[0.52] sm:scale-[0.75] lg:scale-95">
        {PIECES.map((piece) => (
          <PuzzlePiece key={piece.id} piece={piece} progress={smoothProgress} />
        ))}
      </div>
    </motion.div>
  );
}
