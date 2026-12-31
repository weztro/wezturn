"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useSite } from "@/context/SiteContext";

export function HeroTickerBar() {
  const { settings, animations } = useSite();
  const prefersReduced = useReducedMotion();

  const ticker = settings.ticker;
  if (!ticker?.enabled || !ticker.messages || ticker.messages.length === 0) {
    return null;
  }

  const stream = [...ticker.messages, ...ticker.messages];

  return (
    <div
      className="relative overflow-hidden border-y py-3.5"
      style={{
        borderColor: "var(--wz-border)",
        backgroundColor: "var(--wz-surface)",
      }}
    >
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.div
          className="flex w-max items-center gap-8 px-4"
          animate={
            animations.enabled && !prefersReduced
              ? { x: ["0%", "-50%"] }
              : undefined
          }
          transition={{
            duration: ticker.speed || 28,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {stream.map((msg, idx) => (
            <div
              key={`${msg}-${idx}`}
              className="flex items-center gap-3 shrink-0"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--wz-primary)] shrink-0" />
              <span className="text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap">
                {msg}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
