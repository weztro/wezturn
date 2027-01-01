"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_ANIMATION_CONFIG,
  DEFAULT_DARK_THEME,
  DEFAULT_FAQS,
  DEFAULT_LIGHT_THEME,
  DEFAULT_PROJECTS,
  DEFAULT_SECTIONS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TEAM,
  DEFAULT_TECHNOLOGIES,
  DEFAULT_TESTIMONIALS,
} from "@/constants/defaultData";
import { initAnalytics } from "@/lib/firebase/config";
import {
  getAnimationConfig,
  getFaqs,
  getProjects,
  getSectionsConfig,
  getServices,
  getSiteSettings,
  getTeamMembers,
  getTechnologies,
  getTestimonials,
  getThemeConfig,
  type PublishTarget,
} from "@/lib/firestore/cmsService";
import type {
  AnimationConfig,
  FaqItem,
  ProjectItem,
  SectionConfig,
  ServiceItem,
  SiteSettings,
  TeamMember,
  TechnologyItem,
  TestimonialItem,
  ThemeConfig,
} from "@/types/cms";

interface SiteContextValue {
  settings: SiteSettings;
  theme: ThemeConfig;
  animations: AnimationConfig;
  sections: SectionConfig[];
  services: ServiceItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  team: TeamMember[];
  technologies: TechnologyItem[];
  faqs: FaqItem[];
  loading: boolean;
  isPreview: boolean;
  userColorMode: "dark" | "light" | null;
  toggleUserColorMode: () => void;
  refreshSiteData: (target?: PublishTarget) => Promise<void>;
  applyThemeToDom: (t: ThemeConfig) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const RADIUS_MAP: Record<ThemeConfig["borderRadius"], string> = {
  none: "0px",
  sm: "0.375rem",
  md: "0.625rem",
  lg: "0.875rem",
  xl: "1.125rem",
  "2xl": "1.5rem",
};

const SHADOW_MAP: Record<ThemeConfig["shadowIntensity"], string> = {
  none: "none",
  subtle: "0 8px 24px -10px rgba(0, 0, 0, 0.25)",
  medium: "0 20px 50px -15px rgba(8, 11, 22, 0.55)",
  strong: "0 28px 70px -12px rgba(8, 11, 22, 0.78)",
};

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [theme, setTheme] = useState<ThemeConfig>(DEFAULT_LIGHT_THEME);
  const [animations, setAnimations] = useState<AnimationConfig>(
    DEFAULT_ANIMATION_CONFIG
  );
  const [sections, setSections] = useState<SectionConfig[]>(DEFAULT_SECTIONS);
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [testimonials, setTestimonials] =
    useState<TestimonialItem[]>(DEFAULT_TESTIMONIALS);
  const [team, setTeam] = useState<TeamMember[]>(DEFAULT_TEAM);
  const [technologies, setTechnologies] =
    useState<TechnologyItem[]>(DEFAULT_TECHNOLOGIES);
  const [faqs, setFaqs] = useState<FaqItem[]>(DEFAULT_FAQS);
  const [loading, setLoading] = useState(true);
  const [isPreview, setIsPreview] = useState(false);
  const [userColorMode, setUserColorMode] = useState<"dark" | "light" | null>(
    null
  );

  const applyThemeToDom = useCallback(
    (t: ThemeConfig, overrideMode?: "dark" | "light" | null) => {
      if (typeof document === "undefined") return;
      const effectiveTheme =
        t.mode === "dark" ? { ...t, ...DEFAULT_LIGHT_THEME } : t;

      const root = document.documentElement;
      root.style.setProperty("--wz-primary", effectiveTheme.primaryColor);
      root.style.setProperty("--wz-secondary", effectiveTheme.secondaryColor);
      root.style.setProperty("--wz-accent", effectiveTheme.accentColor);
      root.style.setProperty("--wz-bg", effectiveTheme.backgroundColor);
      root.style.setProperty("--wz-surface", effectiveTheme.surfaceColor);
      root.style.setProperty("--wz-text", effectiveTheme.textColor);
      root.style.setProperty("--wz-muted", effectiveTheme.mutedTextColor);
      root.style.setProperty("--wz-border", effectiveTheme.borderColor);
      root.style.setProperty("--wz-grad-from", effectiveTheme.gradientFrom);
      root.style.setProperty("--wz-grad-via", effectiveTheme.gradientVia);
      root.style.setProperty("--wz-grad-to", effectiveTheme.gradientTo);
      root.style.setProperty("--wz-btn-bg", effectiveTheme.buttonBg);
      root.style.setProperty("--wz-btn-text", effectiveTheme.buttonText);
      root.style.setProperty("--wz-card-bg", effectiveTheme.cardBg);
      root.style.setProperty(
        "--wz-radius",
        RADIUS_MAP[effectiveTheme.borderRadius] || "1.125rem"
      );
      root.style.setProperty(
        "--wz-shadow",
        SHADOW_MAP[effectiveTheme.shadowIntensity] || SHADOW_MAP.medium
      );
      root.style.setProperty(
        "--wz-font-body",
        "var(--font-inter), system-ui, sans-serif"
      );
      root.style.setProperty(
        "--wz-font-heading",
        "var(--font-space-grotesk), system-ui, sans-serif"
      );
      root.style.setProperty(
        "--wz-font-size",
        `${effectiveTheme.baseFontSize || 16}px`
      );
      root.dataset.themeMode = "light";
    },
    []
  );

  const refreshSiteData = useCallback(
    async (explicitTarget?: PublishTarget) => {
      const target: PublishTarget =
        explicitTarget ??
        (typeof window !== "undefined" &&
        new URLSearchParams(window.location.search).get("preview") === "true"
          ? "draft"
          : "published");
      setIsPreview(target === "draft");

      try {
        const [
          sData,
          tData,
          aData,
          secData,
          srvData,
          projData,
          testData,
          teamData,
          techData,
          faqData,
        ] = await Promise.all([
          getSiteSettings(target),
          getThemeConfig(target),
          getAnimationConfig(target),
          getSectionsConfig(target),
          getServices(true),
          getProjects(true),
          getTestimonials(true),
          getTeamMembers(true),
          getTechnologies(true),
          getFaqs(true),
        ]);

        setSettings(sData);
        setTheme(tData);
        setAnimations(aData);
        setSections(secData);
        setServices(srvData);
        setProjects(projData);
        setTestimonials(testData);
        setTeam(teamData);
        setTechnologies(techData);
        setFaqs(faqData);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    initAnalytics();
    refreshSiteData();
  }, [refreshSiteData]);

  useEffect(() => {
    applyThemeToDom(theme, userColorMode);
  }, [theme, userColorMode, applyThemeToDom]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (!animations.smoothScroll || !animations.enabled) {
      document.documentElement.classList.add("no-smooth-scroll");
    } else {
      document.documentElement.classList.remove("no-smooth-scroll");
    }
  }, [animations.smoothScroll, animations.enabled]);

  const toggleUserColorMode = useCallback(() => {
    setUserColorMode((prev) => {
      const currentEffective =
        prev ?? (theme.mode === "light" ? "light" : "dark");
      const next = currentEffective === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        localStorage.setItem("wezturn_color_mode", next);
      }
      return next;
    });
  }, [theme.mode]);

  const value = useMemo<SiteContextValue>(
    () => ({
      settings,
      theme,
      animations,
      sections,
      services,
      projects,
      testimonials,
      team,
      technologies,
      faqs,
      loading,
      isPreview,
      userColorMode,
      toggleUserColorMode,
      refreshSiteData,
      applyThemeToDom,
    }),
    [
      settings,
      theme,
      animations,
      sections,
      services,
      projects,
      testimonials,
      team,
      technologies,
      faqs,
      loading,
      isPreview,
      userColorMode,
      toggleUserColorMode,
      refreshSiteData,
      applyThemeToDom,
    ]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside SiteProvider");
  }
  return ctx;
}
