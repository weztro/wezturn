"use client";

import {
  AppWindow,
  Atom,
  Box,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  Globe,
  HardDrive,
  Layers,
  MessageSquare,
  Palette,
  PenTool,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Tablet,
  Target,
  Terminal,
  Triangle,
  Wind,
  Workflow,
  Wrench,
  type LucideProps,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Globe,
  AppWindow,
  Smartphone,
  ShoppingBag,
  Palette,
  Code2,
  Workflow,
  Wrench,
  Sparkles,
  Target,
  Layers,
  MessageSquare,
  ShieldCheck,
  Cpu,
  Atom,
  FileCode2,
  Wind,
  Server,
  Terminal,
  Tablet,
  Database,
  HardDrive,
  Flame,
  Triangle,
  PenTool,
  Box,
};

export function DynamicIcon({
  name,
  ...props
}: LucideProps & { name: string }) {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent {...props} />;
}
