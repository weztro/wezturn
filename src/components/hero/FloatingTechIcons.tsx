"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useSite } from "@/context/SiteContext";

interface TechBubble {
  id: string;
  name: string;
  posClass: string;
  driftX: number[];
  driftY: number[];
  duration: number;
  delay: number;
  color: string;
  icon: React.ReactNode;
}

const TECH_BUBBLES: TechBubble[] = [
  {
    id: "nextjs",
    name: "Next.js",
    posClass: "top-[16%] left-[5%] lg:left-[9%]",
    driftX: [0, 14, -8, 0],
    driftY: [0, -16, 10, 0],
    duration: 9,
    delay: 0,
    color: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.65 15.1-6.1-7.85v5.95H9.3V7.5h1.38l5.88 7.56V7.5h1.25v9.6Z" />
      </svg>
    ),
  },
  {
    id: "github",
    name: "GitHub",
    posClass: "top-[18%] right-[6%] lg:right-[10%]",
    driftX: [0, -16, 10, 0],
    driftY: [0, 14, -12, 0],
    duration: 10.5,
    delay: 0.4,
    color: "#E2E8F0",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    id: "react",
    name: "React",
    posClass: "top-[46%] left-[3%] lg:left-[6%]",
    driftX: [0, 12, -10, 0],
    driftY: [0, 16, -10, 0],
    duration: 11,
    delay: 0.8,
    color: "#30D5E8",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-current fill-none" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2.1" className="fill-current stroke-none" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: "typescript",
    name: "TypeScript",
    posClass: "bottom-[18%] left-[7%] lg:left-[13%]",
    driftX: [0, -14, 12, 0],
    driftY: [0, -14, 12, 0],
    duration: 9.8,
    delay: 0.2,
    color: "#4169FF",
    icon: (
      <span className="font-mono text-lg font-extrabold tracking-tighter">TS</span>
    ),
  },
  {
    id: "firebase",
    name: "Firebase",
    posClass: "top-[48%] right-[3%] lg:right-[6%]",
    driftX: [0, -12, 10, 0],
    driftY: [0, -18, 8, 0],
    duration: 10.2,
    delay: 0.6,
    color: "#FB923C",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current">
        <path d="M4.5 18.2 7.2 3.8c.1-.6.9-.8 1.2-.2l2.6 4.9 3.6-3.7c.4-.4 1.1-.2 1.2.4l3.7 13-7.5 4.2c-.3.2-.7.2-1 0L4.5 18.2Z" />
      </svg>
    ),
  },
  {
    id: "tailwind",
    name: "Tailwind",
    posClass: "bottom-[18%] right-[7%] lg:right-[13%]",
    driftX: [0, 15, -10, 0],
    driftY: [0, 12, -16, 0],
    duration: 11.4,
    delay: 1,
    color: "#38BDF8",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.46 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.46 12 7 12Z" />
      </svg>
    ),
  },
  {
    id: "nodejs",
    name: "Node.js",
    posClass: "top-[12%] left-[24%] xl:left-[26%]",
    driftX: [0, 10, -12, 0],
    driftY: [0, 12, -10, 0],
    duration: 12,
    delay: 0.3,
    color: "#22C55E",
    icon: (
      <span className="font-mono text-base font-extrabold tracking-tight">JS</span>
    ),
  },
  {
    id: "figma",
    name: "Figma",
    posClass: "top-[12%] right-[24%] xl:right-[26%]",
    driftX: [0, -10, 12, 0],
    driftY: [0, -12, 10, 0],
    duration: 11.6,
    delay: 0.7,
    color: "#A855F7",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current">
        <path d="M8.5 2a3.5 3.5 0 0 0 0 7H12V2H8.5Zm0 7a3.5 3.5 0 0 0 0 7H12V9H8.5Zm0 7a3.5 3.5 0 1 0 3.5 3.5V16H8.5ZM12 2v7h3.5a3.5 3.5 0 1 0 0-7H12Zm3.5 7a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
      </svg>
    ),
  },
];

export function FloatingTechIcons({
  mouseOffset,
}: {
  mouseOffset: { x: number; y: number };
}) {
  const { animations } = useSite();
  const prefersReduced = useReducedMotion();
  const canAnimate = animations.enabled && !prefersReduced;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-10 pointer-events-none overflow-hidden hidden md:block"
    >
      {TECH_BUBBLES.map((item, idx) => {
        const parallaxFactor = idx % 2 === 0 ? 0.45 : -0.45;
        return (
          <motion.div
            key={item.id}
            className={`absolute ${item.posClass} pointer-events-auto`}
            animate={{
              x: mouseOffset.x * parallaxFactor,
              y: mouseOffset.y * parallaxFactor,
            }}
            transition={{ type: "spring", stiffness: 70, damping: 18 }}
          >
            <motion.div
              animate={
                canAnimate
                  ? {
                      x: item.driftX,
                      y: item.driftY,
                      rotate: [-2, 2.5, -1.5, -2],
                    }
                  : undefined
              }
              transition={
                canAnimate
                  ? {
                      duration: item.duration,
                      delay: item.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : undefined
              }
              whileHover={{ scale: 1.2, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex h-[68px] w-[68px] items-center justify-center rounded-2xl border backdrop-blur-md shadow-xl cursor-pointer transition-shadow hover:shadow-blue-500/30"
              style={{
                borderColor: "var(--wz-border)",
                backgroundColor:
                  "color-mix(in srgb, var(--wz-surface) 82%, transparent)",
                color: item.color,
              }}
            >
              {item.icon}
              <span
                className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                style={{
                  borderColor: "var(--wz-border)",
                  backgroundColor: "var(--wz-surface)",
                  color: "var(--wz-text)",
                }}
              >
                {item.name}
              </span>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
