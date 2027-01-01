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
  const [drawerOpen, setDrawerOpen] = useState(false);

  const primaryLinks = [
    { label: "Home", href: "/", icon: Home },
    { label: "All Services", href: "/services", icon: Briefcase },
    { label: "Projects", href: "/projects", icon: FolderKanban },
    { label: "About Us", href: "/about", icon: Users },
    { label: "Process", href: "/#process", icon: Layers },
    { label: "FAQ", href: "/#faq", icon: HelpCircle },
    { label: "Contact Us", href: "/contact", icon: Mail },
  ];

  return (
    <>
      {isPreview && (
        <div className="fixed bottom-4 right-4 z-[80] flex items-center gap-3 rounded-full border border-amber-400/40 bg-amber-500/20 px-4 py-2 text-xs font-medium text-amber-800 backdrop-blur-md shadow-lg">
          <span>Draft Preview Mode</span>
          <Link href="/admin/dashboard" className="underline">
            Back to Admin
          </Link>
        </div>
      )}

      {/* Top Navigation Bar with Sidebar Toggle Button */}
      <header className="sticky top-0 z-40 flex items-center justify-between bg-[#081226] text-white px-4 sm:px-6 lg:px-8 py-3 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={drawerOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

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
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={settings.header.ctaHref || "/contact"}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
          >
            <span>{settings.header.ctaLabel || "Let's Talk"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Collapsible Slide-In Sidebar Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              className="fixed inset-y-0 left-0 z-50 w-72 flex flex-col justify-between bg-[#081226] text-slate-200 border-r border-white/10 shadow-2xl"
            >
              <div className="p-4 space-y-6 overflow-y-auto">
                <div className="flex items-center justify-between px-2 py-1">
                  <Link href="/" onClick={() => setDrawerOpen(false)}>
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
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="space-y-1">
                  {primaryLinks.map((item) => {
                    const active =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href.replace("/#", "/"));
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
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
                </nav>
              </div>

              <div className="p-4 border-t border-white/10">
                <Link
                  href={settings.header.ctaHref || "/contact"}
                  onClick={() => setDrawerOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>{settings.header.ctaLabel || "Let's Talk"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
