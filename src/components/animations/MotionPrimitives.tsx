"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import { useSite } from "@/context/SiteContext";
import type { AnimationType } from "@/types/cms";
import { cn } from "@/lib/utils";

export function ScrollProgressBar() {
  const { animations } = useSite();
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (!animations.enabled || prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left wz-gradient-bg pointer-events-none"
      style={{ scaleX }}
    />
  );
}

export function CustomCursor() {
  const { animations } = useSite();
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [enabledDevice, setEnabledDevice] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    setEnabledDevice(finePointer);
    if (!finePointer || !animations.enabled || !animations.customCursor || prefersReduced) {
      return;
    }

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select")
      );
      setHoveringInteractive(isInteractive);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [animations.enabled, animations.customCursor, prefersReduced]);

  if (!enabledDevice || !animations.enabled || !animations.customCursor || prefersReduced) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[70] hidden lg:block rounded-full border mix-blend-screen"
      animate={{
        x: pos.x - (hoveringInteractive ? 20 : 12),
        y: pos.y - (hoveringInteractive ? 20 : 12),
        width: hoveringInteractive ? 40 : 24,
        height: hoveringInteractive ? 40 : 24,
        borderColor: hoveringInteractive ? "var(--wz-accent)" : "var(--wz-primary)",
        backgroundColor: hoveringInteractive
          ? "color-mix(in srgb, var(--wz-accent) 16%, transparent)"
          : "transparent",
      }}
      transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.35 }}
    />
  );
}

interface AnimatedRevealProps {
  children: React.ReactNode;
  type?: AnimationType;
  duration?: number;
  delay?: number;
  scrollTrigger?: boolean;
  className?: string;
}

export function AnimatedReveal({
  children,
  type,
  duration,
  delay,
  scrollTrigger = true,
  className,
}: AnimatedRevealProps) {
  const { animations } = useSite();
  const prefersReduced = useReducedMotion();

  if (!animations.enabled || !animations.scrollReveal || prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const resolvedType = type ?? animations.defaultType;
  const resolvedDuration = duration ?? animations.duration;
  const resolvedDelay = delay ?? animations.delay;

  const getInitial = () => {
    switch (resolvedType) {
      case "fade":
        return { opacity: 0 };
      case "scale":
        return { opacity: 0, scale: 0.94 };
      case "rotate":
        return { opacity: 0, rotateX: 8, y: 24 };
      case "blur":
        return { opacity: 0, filter: "blur(10px)", y: 18 };
      case "textReveal":
      case "slide":
      case "stagger":
      case "parallax":
      default:
        return { opacity: 0, y: 28 };
    }
  };

  const getTarget = () => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    filter: "blur(0px)",
  });

  const transition =
    animations.easing === "spring"
      ? { type: "spring" as const, stiffness: 120, damping: 20, delay: resolvedDelay }
      : {
          duration: resolvedDuration,
          delay: resolvedDelay,
          ease:
            animations.easing === "linear"
              ? ("linear" as const)
              : animations.easing === "easeInOut"
                ? ("easeInOut" as const)
                : ("easeOut" as const),
        };

  if (!scrollTrigger) {
    return (
      <motion.div
        initial={getInitial()}
        animate={getTarget()}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={getInitial()}
      whileInView={getTarget()}
      viewport={{ once: true, amount: animations.triggerPosition || 0.15 }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({
  text,
  className,
  as: Tag = "h1",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
}) {
  const { animations } = useSite();
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  if (!animations.enabled || prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: Math.max(0.03, animations.staggerInterval * 0.65),
        delayChildren: delay,
      },
    },
  };

  const child: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: Math.min(0.6, animations.duration), ease: "easeOut" },
    },
  };

  const MotionTag = motion[Tag];

  return (
    <MotionTag
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={cn("inline-flex flex-wrap gap-x-[0.28em]", className)}
    >
      {words.map((word, idx) => (
        <motion.span key={`${word}-${idx}`} variants={child} className="inline-block">
          {word}
        </motion.span>
      ))}
    </MotionTag>
  );
}

export function MagneticButton({
  children,
  className,
  onClick,
  type = "button",
  disabled,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}) {
  const { animations } = useSite();
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!animations.enabled || prefersReduced || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setOffset({ x, y });
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

export function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const numericMatch = value.match(/^(\d+)(.*)$/);
  const [displayNum, setDisplayNum] = useState(0);
  const { animations } = useSite();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!inView || !numericMatch) return;
    const target = parseInt(numericMatch[1], 10);
    if (!animations.enabled || prefersReduced || target === 0) {
      setDisplayNum(target);
      return;
    }
    let frame = 0;
    const totalFrames = 32;
    const timer = setInterval(() => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setDisplayNum(Math.round(target * progress));
      if (frame >= totalFrames) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, [inView, value, animations.enabled, prefersReduced]);

  if (!numericMatch) {
    return (
      <span ref={ref}>
        {value}
        {suffix}
      </span>
    );
  }

  return (
    <span ref={ref}>
      {displayNum}
      {numericMatch[2]}
      {suffix}
    </span>
  );
}
