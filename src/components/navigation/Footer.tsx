"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { WezturnLogo } from "@/components/ui/WezturnLogo";

export function Footer() {
  const { settings, services } = useSite();
  const visibleNav = settings.header.navLinks.filter((l) => l.visible);
  const visibleSocials = settings.socialLinks.filter((s) => s.visible);

  return (
    <footer
      className="border-t pt-16 pb-10"
      style={{
        borderColor: "var(--wz-border)",
        backgroundColor: "color-mix(in srgb, var(--wz-surface) 45%, var(--wz-bg))",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              {settings.logoUrl ? (
                <img
                  src={settings.logoUrl}
                  alt={settings.companyName}
                  className="h-9 w-auto rounded-lg object-contain"
                />
              ) : (
                <WezturnLogo darkSurface={false} />
              )}
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: "var(--wz-muted)" }}>
              {settings.footer.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {visibleSocials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors hover:border-[var(--wz-primary)] hover:text-[var(--wz-accent)]"
                  style={{ borderColor: "var(--wz-border)" }}
                >
                  {soc.platform}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          {settings.footer.showNavigation && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm" style={{ color: "var(--wz-muted)" }}>
                {visibleNav.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-[var(--wz-text)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Services */}
          {settings.footer.showServices && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-sm" style={{ color: "var(--wz-muted)" }}>
                {services.slice(0, 6).map((srv) => (
                  <li key={srv.id}>
                    <Link
                      href={`/services/${srv.slug}`}
                      className="transition-colors hover:text-[var(--wz-text)]"
                    >
                      {srv.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm" style={{ color: "var(--wz-muted)" }}>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-[var(--wz-accent)]" />
                <a
                  href={`mailto:${settings.contact.email}`}
                  className="hover:text-[var(--wz-text)] break-all"
                >
                  {settings.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[var(--wz-accent)]" />
                <a
                  href={`tel:${settings.contact.phone}`}
                  className="hover:text-[var(--wz-text)]"
                >
                  {settings.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[var(--wz-accent)]" />
                <span>{settings.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col gap-4 border-t pt-8 text-xs sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--wz-border)", color: "var(--wz-muted)" }}
        >
          <p suppressHydrationWarning>{settings.footer.copyrightText}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[var(--wz-text)]">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[var(--wz-text)]"
            >
              Terms & Conditions
            </Link>
            <Link href="/admin/login" className="hover:text-[var(--wz-text)]">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
