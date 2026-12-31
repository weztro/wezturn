"use client";

import { useSite } from "@/context/SiteContext";

export default function TermsPage() {
  const { settings } = useSite();

  return (
    <div className="pt-32 pb-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-accent)]">
            Legal
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Terms & Conditions
          </h1>
        </div>
        <div
          className="wz-surface p-8 sm:p-10 space-y-4 leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:pt-4 [&_p]:text-sm sm:[&_p]:text-base [&_p]:opacity-80"
          dangerouslySetInnerHTML={{ __html: settings.legal.termsAndConditions }}
        />
      </div>
    </div>
  );
}
