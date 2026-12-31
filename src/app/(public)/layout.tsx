"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { ScrollProgressBar } from "@/components/animations/MotionPrimitives";
import { useSite } from "@/context/SiteContext";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { settings, isPreview } = useSite();

  if (settings.maintenanceMode && !isPreview) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 text-center">
        <div className="wz-surface max-w-lg p-10 space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB] text-white font-bold text-xl">
            W
          </div>
          <h1 className="text-3xl font-bold">{settings.companyName}</h1>
          <p style={{ color: "var(--wz-muted)" }}>
            We are currently performing scheduled upgrades. Please check back
            shortly or reach us at{" "}
            <a
              href={`mailto:${settings.contact.email}`}
              className="text-[var(--wz-primary)] underline"
            >
              {settings.contact.email}
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col">
      <ScrollProgressBar />
      <Navbar />

      {/* Main Content offset for fixed left sidebar on desktop */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Top Blue Announcement Strip (matching OneHostMarket top bar) */}
        <div className="bg-[#1D4ED8] text-white px-4 py-2 text-center text-xs sm:text-sm font-medium flex flex-wrap items-center justify-center gap-3">
          <span>{settings.tagline}</span>
          <Link
            href="/contact"
            className="rounded-full bg-white text-[#0F172A] px-3 py-0.5 text-[11px] font-bold hover:bg-blue-50 transition-colors"
          >
            Start a Project
          </Link>
        </div>

        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
