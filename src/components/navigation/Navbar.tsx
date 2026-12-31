"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  FolderKanban,
  HelpCircle,
  Home,
  Layers,
  Mail,
  Menu,
  Users,
  X,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { WezturnLogo } from "@/components/ui/WezturnLogo";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { settings, isPreview } = useSite();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryLinks = [
    { label: "Home", href: "/", icon: Home },
    { label: "Projects", href: "/projects", icon: FolderKanban },
    { label: "About Us", href: "/about", icon: Users },
    { label: "Process", href: "/#process", icon: Layers },
    { label: "FAQ", href: "/#faq", icon: HelpCircle },
    { label: "Contact Us", href: "/contact", icon: Mail },
  ];

  const SidebarContent = ({ onNavigate }: { onNavigate?: () => void }) => (
    <div className="flex h-full flex-col justify-between bg-[#081226] text-slate-200 border-r border-white/10">
      <div className="p-4 space-y-6 overflow-y-auto">
        {/* Brand Header */}
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center px-2 py-1"
        >
          {settings.logoUrl ? (
            <img
              src={settings.logoUrl}
              alt={settings.companyName}
              className="h-9 w-auto rounded-lg object-contain"
            />
          ) : (
            <WezturnLogo darkSurface />
          )}
        </Link>

        {/* Home & Core */}
        <div className="space-y-1">
          {primaryLinks.slice(0, 1).map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Services Group */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Services
          </p>
          <Link
            href="/services"
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname.startsWith("/services")
                ? "bg-[#2563EB] text-white"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            )}
          >
            <Briefcase className="h-4 w-4 shrink-0 text-slate-400" />
            <span>All Services</span>
          </Link>
        </div>

        {/* Company & Help */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Explore
          </p>
          {primaryLinks.slice(1).map((item) => {
            const active =
              item.href !== "/" && pathname.startsWith(item.href.replace("/#", "/"));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#2563EB] text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0 text-slate-400" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="p-4 border-t border-white/10 space-y-2.5">
        <Link
          href={settings.header.ctaHref || "/contact"}
          onClick={onNavigate}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] py-2.5 text-sm font-semibold text-white transition-colors"
        >
          <span>{settings.header.ctaLabel || "Start a Project"}</span>
        </Link>

        <Link
          href="/admin/login"
          onClick={onNavigate}
          className="block w-full text-center rounded-lg border border-white/15 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
        >
          Admin Login
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {isPreview && (
        <div className="fixed bottom-4 right-4 z-[80] flex items-center gap-3 rounded-full border border-amber-400/40 bg-amber-500/20 px-4 py-2 text-xs font-medium text-amber-200 backdrop-blur-md shadow-lg">
          <span>Draft Preview Mode</span>
          <Link href="/admin/dashboard" className="underline hover:text-white">
            Back to Admin
          </Link>
        </div>
      )}

      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:block lg:w-64">
        <SidebarContent />
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between bg-[#081226] text-white px-4 py-3 border-b border-white/10">
        <Link href="/" className="flex items-center">
          {settings.logoUrl ? (
            <img
              src={settings.logoUrl}
              alt={settings.companyName}
              className="h-8 w-auto object-contain"
            />
          ) : (
            <WezturnLogo darkSurface />
          )}
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="p-2 rounded-lg border border-white/15"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 w-72 lg:hidden"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="absolute top-4 right-4 z-10 p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
