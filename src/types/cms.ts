export type ThemeMode = "dark" | "light" | "custom";

export interface ThemeConfig {
  mode: ThemeMode;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  mutedTextColor: string;
  borderColor: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  buttonBg: string;
  buttonText: string;
  cardBg: string;
  borderRadius: "none" | "sm" | "md" | "lg" | "xl" | "2xl";
  shadowIntensity: "none" | "subtle" | "medium" | "strong";
  fontFamily: string;
  headingFontFamily: string;
  baseFontSize: number;
  globalSpacing: "compact" | "comfortable" | "spacious";
}

export type AnimationType =
  | "fade"
  | "slide"
  | "scale"
  | "rotate"
  | "stagger"
  | "blur"
  | "textReveal"
  | "parallax";

export interface AnimationConfig {
  enabled: boolean;
  smoothScroll: boolean;
  customCursor: boolean;
  parallax: boolean;
  pageTransitions: boolean;
  scrollReveal: boolean;
  defaultType: AnimationType;
  duration: number;
  delay: number;
  easing: "easeOut" | "easeInOut" | "spring" | "linear";
  triggerPosition: number; // 0.1 to 0.5 viewport amount
  staggerInterval: number;
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  visible: boolean;
}

export interface SocialLinkItem {
  id: string;
  platform: string;
  url: string;
  visible: boolean;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  suffix: string;
  isPlaceholder?: boolean;
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PageSeoConfig {
  title: string;
  description: string;
  keywords: string;
  ogImage?: string;
  canonicalUrl?: string;
  robots?: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  logoUrl: string;
  faviconUrl: string;
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  trust: {
    headline: string;
    description: string;
    stats: StatItem[];
  };
  about: {
    headline: string;
    intro: string;
    vision: string;
    mission: string;
    journey: string;
    values: { id: string; title: string; description: string }[];
  };
  whyChoose: {
    headline: string;
    subtitle: string;
    items: WhyChooseItem[];
  };
  process: {
    headline: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  finalCta: {
    headline: string;
    description: string;
    primaryButtonLabel: string;
    secondaryButtonLabel: string;
  };
  header: {
    showThemeToggle: boolean;
    ctaLabel: string;
    ctaHref: string;
    navLinks: NavLinkItem[];
  };
  ticker?: {
    enabled: boolean;
    speed: number;
    messages: string[];
  };
  footer: {
    description: string;
    copyrightText: string;
    showServices: boolean;
    showNavigation: boolean;
  };
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    location: string;
    businessHours: string;
    formEnabled: boolean;
  };
  socialLinks: SocialLinkItem[];
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    canonicalBase: string;
    robots: string;
    pages: Record<string, PageSeoConfig>;
  };
  legal: {
    privacyPolicy: string;
    termsAndConditions: string;
  };
  maintenanceMode: boolean;
}

export interface SectionConfig {
  id: string;
  key:
    | "hero"
    | "trust"
    | "services"
    | "projects"
    | "whyChoose"
    | "process"
    | "technologies"
    | "testimonials"
    | "faq"
    | "finalCta";
  label: string;
  title: string;
  subtitle: string;
  description: string;
  visible: boolean;
  order: number;
  background: string;
  textColor: string;
  padding: "sm" | "md" | "lg" | "xl";
  layout: "default" | "centered" | "split" | "grid";
  animationType: AnimationType;
  animationDuration: number;
  animationDelay: number;
  scrollTrigger: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  features: string[];
  technologies: string[];
  ctaLabel: string;
  gradient: string;
  order: number;
  published: boolean;
}

export type ProjectCategory =
  | "Websites"
  | "Web Applications"
  | "Mobile Applications"
  | "E-commerce"
  | "Custom Software";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  fullDescription: string;
  coverImage: string;
  gallery: string[];
  technologies: string[];
  projectUrl: string;
  projectType: string;
  clientName?: string;
  completionDate: string;
  featured: boolean;
  published: boolean;
  order: number;
  highlights?: string[];
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  designation: string;
  company: string;
  profileImage: string;
  feedback: string;
  rating: number;
  published: boolean;
  order: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin?: string;
  github?: string;
  order: number;
  published: boolean;
}

export type TechCategory =
  | "Frontend"
  | "Backend"
  | "Mobile"
  | "Database"
  | "Cloud & Deployment"
  | "Design";

export interface TechnologyItem {
  id: string;
  name: string;
  category: TechCategory;
  icon: string;
  color: string;
  order: number;
  published: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  published: boolean;
}

export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Discussion"
  | "Proposal Sent"
  | "In Progress"
  | "Completed"
  | "Rejected";

export interface EnquiryItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  serviceRequired: string;
  budgetRange: string;
  projectDescription: string;
  preferredContactMethod: "Email" | "Phone" | "WhatsApp";
  status: EnquiryStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  path: string;
  type: "image" | "video" | "other";
  size: number;
  folder: string;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  module: string;
  details: string;
  adminEmail: string;
  timestamp: string;
}

export interface VisitorRecord {
  id: string;
  path: string;
  referrer: string;
  device: "Desktop" | "Tablet" | "Mobile";
  sessionId: string;
  timestamp: string;
}

export interface CmsSnapshot {
  settings: SiteSettings;
  theme: ThemeConfig;
  animations: AnimationConfig;
  sections: SectionConfig[];
  publishedAt?: string;
  updatedAt?: string;
  version?: number;
}
