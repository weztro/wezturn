"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useSite } from "@/context/SiteContext";

interface FinalPiece {
  id: string;
  letter: string;
  word: string;
  meaning: string;
  startX: number;
  startY: number;
  startRotate: number;
  tabRight?: boolean;
  blankLeft?: boolean;
}

const LETTERS: FinalPiece[] = [
  {
    id: "fp-w",
    letter: "W",
    word: "Web & Cloud",
    meaning: "Modern websites and scalable cloud platforms.",
    startX: -120,
    startY: -70,
    startRotate: -18,
    tabRight: true,
  },
  {
    id: "fp-e",
    letter: "E",
    word: "Excellence",
    meaning: "Crafted with clean code, speed, and precision.",
    startX: -70,
    startY: 60,
    startRotate: 14,
    blankLeft: true,
    tabRight: true,
  },
  {
    id: "fp-z",
    letter: "Z",
    word: "Zero Limits",
    meaning: "Scalable solutions with no growth boundaries.",
    startX: -30,
    startY: -80,
    startRotate: -12,
    blankLeft: true,
    tabRight: true,
  },
  {
    id: "fp-t",
    letter: "T",
    word: "Technology",
    meaning: "Proven stacks tailored to your business goals.",
    startX: 0,
    startY: 75,
    startRotate: 16,
    blankLeft: true,
    tabRight: true,
  },
  {
    id: "fp-u",
    letter: "U",
    word: "User-Centric",
    meaning: "Human-focused UI/UX design in every detail.",
    startX: 40,
    startY: -65,
    startRotate: -14,
    blankLeft: true,
    tabRight: true,
  },
  {
    id: "fp-r",
    letter: "R",
    word: "Reliability",
    meaning: "Secure, tested systems you can depend on.",
    startX: 85,
    startY: 65,
    startRotate: 15,
    blankLeft: true,
    tabRight: true,
  },
  {
    id: "fp-n",
    letter: "N",
    word: "Next-Gen",
    meaning: "Future-ready software and smart automation.",
    startX: 130,
    startY: -60,
    startRotate: -16,
    blankLeft: true,
  },
];

function AssembledPiece({
  piece,
  index,
  progress,
  canAnimate,
  isActive,
  onHover,
}: {
  piece: FinalPiece;
  index: number;
  progress: MotionValue<number>;
  canAnimate: boolean;
  isActive: boolean;
  onHover: (id: string | null) => void;
}) {
  const x = useTransform(progress, [0, 1], [piece.startX, 0]);
  const y = useTransform(progress, [0, 1], [piece.startY, 0]);
  const rotate = useTransform(progress, [0, 1], [piece.startRotate, 0]);

  // Strictly alternating Blue / Navy order across W-E-Z-T-U-R-N
  const isBlue = index % 2 === 0;

  const path = [
    "M 8 6",
    "H 76",
    piece.tabRight ? "V 29 C 88 29, 88 49, 76 49 V 72" : "V 72",
    "H 8",
    piece.blankLeft ? "V 49 C 20 49, 20 29, 8 29 V 6" : "V 6",
    "Z",
  ].join(" ");

  return (
    <motion.div
      style={canAnimate ? { x, y, rotate } : undefined}
      onMouseEnter={() => onHover(piece.id)}
      onMouseLeave={() => onHover(null)}
      className="relative flex items-center justify-center w-14 h-12 sm:w-20 sm:h-16 md:w-24 md:h-20 -ml-2 first:ml-0 cursor-pointer"
    >
      <div
        className={`relative flex items-center justify-center w-full h-full transition-all duration-300 ${
          isActive
            ? "scale-[1.05] drop-shadow-[0_8px_18px_rgba(37,99,235,0.45)] z-10"
            : "drop-shadow-sm"
        }`}
      >
        <svg viewBox="0 0 92 78" className="w-full h-full overflow-visible">
          <path
            d={path}
            fill={isBlue ? "#1D4ED8" : "#0F172A"}
            stroke={isBlue ? "#60A5FA" : "#334155"}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className="absolute text-xl sm:text-3xl md:text-4xl font-extrabold text-white select-none"
          style={{ fontFamily: "var(--wz-font-heading)" }}
        >
          {piece.letter}
        </span>
      </div>
    </motion.div>
  );
}

export function PuzzleShowcaseSection() {
  const { animations } = useSite();
  const prefersReduced = useReducedMotion();
  const canAnimate = animations.enabled && !prefersReduced;
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 95%", "center 55%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  });

  const messageOpacity = useTransform(smooth, [0.65, 1], [0, 1]);
  const messageY = useTransform(smooth, [0.65, 1], [16, 0]);

  const activePiece = LETTERS.find((l) => l.id === activeId) ?? null;

  return (
    <section
      ref={sectionRef}
      id="wezturn-puzzle"
      className="relative py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-3">
          <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-[var(--wz-primary)] font-semibold">
            WHAT WEZTURN STANDS FOR
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            Every Piece Matters. Built Together With Precision.
          </h2>
        </div>

        {/* 100% Visibility Assembled WEZTURN Puzzle (Alternating Blue / Navy) */}
        <div className="flex items-center justify-center py-3">
          {LETTERS.map((piece, idx) => (
            <AssembledPiece
              key={piece.id}
              piece={piece}
              index={idx}
              progress={smooth}
              canAnimate={canAnimate}
              isActive={activeId === piece.id}
              onHover={setActiveId}
            />
          ))}
        </div>

        {/* Clean Single Spotlight Meaning Line (no cramped boxes) */}
        <div className="min-h-[56px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {activePiece ? (
              <motion.div
                key={activePiece.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-1"
              >
                <p className="text-base sm:text-lg font-bold text-[var(--wz-primary)]">
                  {activePiece.letter} — {activePiece.word}
                </p>
                <p className="text-sm sm:text-base" style={{ color: "var(--wz-muted)" }}>
                  {activePiece.meaning}
                </p>
              </motion.div>
            ) : (
              <motion.p
                key="default-msg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="text-sm sm:text-base max-w-xl mx-auto"
                style={{ color: "var(--wz-muted)" }}
              >
                Hover over any piece of <strong className="text-[var(--wz-text)]">WEZTURN</strong> to see how we craft digital products end to end.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <motion.div
          style={
            canAnimate
              ? { opacity: messageOpacity, y: messageY }
              : { opacity: 1, y: 0 }
          }
          className="pt-1"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--wz-primary)] hover:bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors"
          >
            <span>Let&apos;s Build Your Next Piece</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
