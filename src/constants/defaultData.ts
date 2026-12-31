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

export const DEFAULT_DARK_THEME: ThemeConfig = {
  mode: "dark",
  primaryColor: "#3B82F6",
  secondaryColor: "#60A5FA",
  accentColor: "#93C5FD",
  backgroundColor: "#162033",
  surfaceColor: "#1E2B45",
  textColor: "#FFFFFF",
  mutedTextColor: "#E2E8F0",
  borderColor: "rgba(148, 163, 184, 0.3)",
  gradientFrom: "#60A5FA",
  gradientVia: "#3B82F6",
  gradientTo: "#93C5FD",
  buttonBg: "#2563EB",
  buttonText: "#FFFFFF",
  cardBg: "#22304A",
  borderRadius: "xl",
  shadowIntensity: "subtle",
  fontFamily: "var(--font-inter), system-ui, sans-serif",
  headingFontFamily: "var(--font-inter), system-ui, sans-serif",
  baseFontSize: 16,
  globalSpacing: "comfortable",
};

export const DEFAULT_LIGHT_THEME: ThemeConfig = {
  ...DEFAULT_DARK_THEME,
  mode: "light",
  primaryColor: "#2563EB",
  secondaryColor: "#3B82F6",
  accentColor: "#60A5FA",
  backgroundColor: "#F4F7FB",
  surfaceColor: "#FFFFFF",
  textColor: "#0F172A",
  mutedTextColor: "#475569",
  borderColor: "#E2E8F0",
  gradientFrom: "#1D4ED8",
  gradientVia: "#2563EB",
  gradientTo: "#60A5FA",
  buttonBg: "#2563EB",
  buttonText: "#FFFFFF",
  cardBg: "#FFFFFF",
};

export const DEFAULT_ANIMATION_CONFIG: AnimationConfig = {
  enabled: true,
  smoothScroll: true,
  customCursor: true,
  parallax: true,
  pageTransitions: true,
  scrollReveal: true,
  defaultType: "slide",
  duration: 0.65,
  delay: 0.05,
  easing: "easeOut",
  triggerPosition: 0.18,
  staggerInterval: 0.08,
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: "WEZTURN",
  tagline: "Transforming business ideas into powerful digital experiences.",
  logoUrl: "",
  faviconUrl: "",
  hero: {
    badge: "Digital Product & Engineering Studio",
    headline: "Turning Ideas Into Digital Experiences.",
    subheadline:
      "We design and develop powerful websites, applications, and digital solutions that help businesses move forward.",
    primaryCtaLabel: "Start a Project",
    primaryCtaHref: "/contact",
    secondaryCtaLabel: "Explore Our Work",
    secondaryCtaHref: "/projects",
  },
  trust: {
    headline: "Your Vision. Our Technology. One Powerful Result.",
    description:
      "Wezturn is a collective of dedicated software engineers, UI/UX designers, and product strategists partnering with businesses, startups, entrepreneurs, and individuals to craft resilient digital products.",
    stats: [
      {
        id: "stat-projects",
        label: "Projects Completed",
        value: "—",
        suffix: "",
        isPlaceholder: true,
      },
      {
        id: "stat-clients",
        label: "Happy Clients",
        value: "—",
        suffix: "",
        isPlaceholder: true,
      },
      {
        id: "stat-tech",
        label: "Technologies",
        value: "20+",
        suffix: "",
        isPlaceholder: true,
      },
      {
        id: "stat-years",
        label: "Years of Experience",
        value: "—",
        suffix: "",
        isPlaceholder: true,
      },
    ],
  },
  about: {
    headline: "A Creative Technology Team Built for Modern Business.",
    intro:
      "Wezturn is a software development company formed by a multidisciplinary team of developers and designers. We combine clean engineering with thoughtful design to ship websites, web apps, mobile apps, e-commerce platforms, and custom software.",
    vision:
      "To become the most trusted technology partner for ambitious businesses seeking digital products that stand out and scale effortlessly.",
    mission:
      "To transform complex business challenges into intuitive, high-performing software through transparent collaboration, modern architecture, and craftsmanship.",
    journey:
      "Born from a shared passion for building software that matters, Wezturn brings together specialists across frontend, backend, mobile, cloud, and product design under one agile roof.",
    values: [
      {
        id: "val-1",
        title: "Craftsmanship First",
        description:
          "Every line of code and every pixel is intentional, maintainable, and built for real-world performance.",
      },
      {
        id: "val-2",
        title: "Radical Transparency",
        description:
          "Clear timelines, honest estimates, and direct communication with the engineers building your product.",
      },
      {
        id: "val-3",
        title: "Business Alignment",
        description:
          "We focus on measurable outcomes—conversion, speed, reliability, and long-term maintainability.",
      },
      {
        id: "val-4",
        title: "Continuous Evolution",
        description:
          "We adopt proven modern technologies and stay beside you well beyond launch day.",
      },
    ],
  },
  whyChoose: {
    headline: "Why Businesses Choose Wezturn.",
    subtitle:
      "We bridge the gap between agency-grade design and rock-solid engineering.",
    items: [
      {
        id: "why-1",
        title: "Creative & Modern Design",
        description:
          "Bespoke interfaces crafted around your brand identity—never generic cookie-cutter templates.",
        icon: "Sparkles",
      },
      {
        id: "why-2",
        title: "Business-Focused Development",
        description:
          "Every feature is engineered to solve real operational bottlenecks or accelerate revenue.",
        icon: "Target",
      },
      {
        id: "why-3",
        title: "Responsive Experiences",
        description:
          "Fluid, accessible experiences calibrated across desktop, tablet, and mobile viewports.",
        icon: "Smartphone",
      },
      {
        id: "why-4",
        title: "Scalable Architecture",
        description:
          "Modular codebases and cloud-native databases ready to grow alongside your user base.",
        icon: "Layers",
      },
      {
        id: "why-5",
        title: "Transparent Communication",
        description:
          "Direct collaboration, regular milestone demos, and zero hidden surprises.",
        icon: "MessageSquare",
      },
      {
        id: "why-6",
        title: "Dedicated Support",
        description:
          "Ongoing monitoring, security updates, and iterative improvements after launch.",
        icon: "ShieldCheck",
      },
      {
        id: "why-7",
        title: "Customized Solutions",
        description:
          "Tailored workflows, integrations, and automation built specifically for how your team works.",
        icon: "Cpu",
      },
    ],
  },
  process: {
    headline: "Our Development Process",
    subtitle:
      "A structured, transparent workflow from initial discovery to long-term evolution.",
    steps: [
      {
        id: "proc-1",
        number: "01",
        title: "Discover",
        description: "Understand the business, goals, and requirements.",
      },
      {
        id: "proc-2",
        number: "02",
        title: "Strategize",
        description: "Plan the technology, structure, and user experience.",
      },
      {
        id: "proc-3",
        number: "03",
        title: "Design",
        description: "Create modern and intuitive interfaces.",
      },
      {
        id: "proc-4",
        number: "04",
        title: "Develop",
        description: "Build the complete solution.",
      },
      {
        id: "proc-5",
        number: "05",
        title: "Test",
        description: "Perform functionality, responsiveness, and quality testing.",
      },
      {
        id: "proc-6",
        number: "06",
        title: "Launch",
        description: "Deploy and deliver the final product.",
      },
      {
        id: "proc-7",
        number: "07",
        title: "Support",
        description: "Maintain and improve the solution.",
      },
    ],
  },
  finalCta: {
    headline: "Have an Idea? Let's Make It Happen.",
    description:
      "Your next big idea deserves the right technology. Let's build something extraordinary together.",
    primaryButtonLabel: "Start Your Project",
    secondaryButtonLabel: "Contact Us",
  },
  header: {
    showThemeToggle: true,
    ctaLabel: "Let's Talk",
    ctaHref: "/contact",
    navLinks: [
      { id: "nav-home", label: "Home", href: "/", visible: true },
      { id: "nav-about", label: "About", href: "/about", visible: true },
      { id: "nav-services", label: "Services", href: "/services", visible: true },
      { id: "nav-projects", label: "Projects", href: "/projects", visible: true },
      { id: "nav-process", label: "Process", href: "/#process", visible: true },
      { id: "nav-contact", label: "Contact", href: "/contact", visible: true },
    ],
  },
  ticker: {
    enabled: true,
    speed: 28,
    messages: [
      "Custom Website Development",
      "Full-Stack Web Applications",
      "iOS & Android Mobile Apps",
      "High-Converting E-commerce Stores",
      "Modern UI/UX Product Design",
      "Business Process Automation",
      "Dedicated Maintenance & Support",
    ],
  },
  footer: {
    description:
      "A creative software engineering team transforming business ideas into high-impact websites, apps, and custom digital products.",
    copyrightText: `© ${new Date().getFullYear()} WEZTURN. All rights reserved.`,
    showServices: true,
    showNavigation: true,
  },
  contact: {
    email: "hello@wezturn.com",
    phone: "+1 (555) 000-0000",
    whatsapp: "+15550000000",
    location: "Remote Worldwide · Digital Studio",
    businessHours: "Mon – Fri, 9:00 AM – 6:30 PM",
    formEnabled: true,
  },
  socialLinks: [
    { id: "soc-1", platform: "GitHub", url: "https://github.com", visible: true },
    { id: "soc-2", platform: "LinkedIn", url: "https://linkedin.com", visible: true },
    { id: "soc-3", platform: "X / Twitter", url: "https://x.com", visible: true },
    { id: "soc-4", platform: "Instagram", url: "https://instagram.com", visible: true },
  ],
  seo: {
    defaultTitle: "WEZTURN — Creative Digital Agency & Software Engineering Studio",
    defaultDescription:
      "Wezturn designs and develops powerful websites, web applications, mobile apps, e-commerce platforms, and custom software solutions.",
    keywords:
      "WEZTURN, digital agency, web development, mobile app development, custom software, UI/UX design, Next.js",
    ogTitle: "WEZTURN — Turning Ideas Into Digital Experiences",
    ogDescription:
      "Websites, web applications, mobile apps, e-commerce, and custom software crafted for ambitious businesses.",
    ogImage: "",
    canonicalBase: "https://wezturn.com",
    robots: "index, follow",
    pages: {
      home: {
        title: "WEZTURN — Turning Ideas Into Digital Experiences",
        description:
          "Premium digital agency building websites, web apps, mobile apps, e-commerce platforms, and custom software.",
        keywords: "digital agency, web development, software studio, wezturn",
      },
      about: {
        title: "About WEZTURN — Our Vision, Mission & Team",
        description:
          "Meet the software engineers and designers behind Wezturn.",
        keywords: "about wezturn, software team, digital agency",
      },
      services: {
        title: "Services — WEZTURN Digital Agency",
        description:
          "Website development, web applications, mobile apps, e-commerce, UI/UX design, and custom software.",
        keywords: "web development services, mobile app development, ui ux design",
      },
      projects: {
        title: "Projects & Portfolio — WEZTURN",
        description:
          "Explore selected websites, web applications, and custom software built by Wezturn.",
        keywords: "wezturn portfolio, software case studies, web projects",
      },
      contact: {
        title: "Contact & Start a Project — WEZTURN",
        description:
          "Tell us about your project and get a tailored proposal from the Wezturn team.",
        keywords: "contact wezturn, hire developers, project enquiry",
      },
    },
  },
  legal: {
    privacyPolicy: `<h2>1. Information We Collect</h2><p>When you submit a project enquiry or contact request on WEZTURN, we collect the details you provide such as your name, email address, phone number, business name, and project description.</p><h2>2. How We Use Information</h2><p>We use this information solely to respond to your enquiry, prepare project proposals, and communicate with you regarding our services. We never sell your personal data.</p><h2>3. Data Security & Storage</h2><p>Enquiry records are stored securely using Google Firebase infrastructure with strict access controls limited to authorized WEZTURN administrators.</p><h2>4. Contact</h2><p>If you wish to update or delete your information, please reach out to us via our Contact page.</p>`,
    termsAndConditions: `<h2>1. Acceptance of Terms</h2><p>By accessing the WEZTURN website, you agree to comply with these Terms and Conditions.</p><h2>2. Intellectual Property</h2><p>All brand assets, original designs, and content published on this website belong to WEZTURN unless otherwise stated.</p><h2>3. Project Engagements</h2><p>All software development, design, and maintenance engagements are governed by separate written statements of work and service agreements.</p><h2>4. Limitation of Liability</h2><p>WEZTURN provides this website on an "as-is" basis and makes no warranties regarding uninterrupted availability.</p>`,
  },
  maintenanceMode: false,
};

export const DEFAULT_SECTIONS: SectionConfig[] = [
  {
    id: "sec-hero",
    key: "hero",
    label: "Hero Section",
    title: "Turning Ideas Into Digital Experiences.",
    subtitle: "Digital Product & Engineering Studio",
    description:
      "We design and develop powerful websites, applications, and digital solutions that help businesses move forward.",
    visible: true,
    order: 0,
    background: "transparent",
    textColor: "",
    padding: "xl",
    layout: "default",
    animationType: "textReveal",
    animationDuration: 0.7,
    animationDelay: 0,
    scrollTrigger: false,
  },
  {
    id: "sec-trust",
    key: "trust",
    label: "Trust & Intro",
    title: "Your Vision. Our Technology. One Powerful Result.",
    subtitle: "Who We Are",
    description:
      "Partnering with startups, growing businesses, and entrepreneurs to build scalable digital products.",
    visible: true,
    order: 1,
    background: "transparent",
    textColor: "",
    padding: "lg",
    layout: "split",
    animationType: "slide",
    animationDuration: 0.65,
    animationDelay: 0.05,
    scrollTrigger: true,
  },
  {
    id: "sec-services",
    key: "services",
    label: "Services",
    title: "Capabilities Engineered for Growth.",
    subtitle: "What We Do",
    description:
      "End-to-end design, engineering, and automation services tailored to modern businesses.",
    visible: true,
    order: 2,
    background: "transparent",
    textColor: "",
    padding: "lg",
    layout: "grid",
    animationType: "stagger",
    animationDuration: 0.6,
    animationDelay: 0.05,
    scrollTrigger: true,
  },
  {
    id: "sec-projects",
    key: "projects",
    label: "Featured Projects",
    title: "Selected Work. Real Impact.",
    subtitle: "Portfolio",
    description:
      "Explore how we help organizations launch, scale, and modernize their digital presence.",
    visible: true,
    order: 3,
    background: "transparent",
    textColor: "",
    padding: "lg",
    layout: "grid",
    animationType: "scale",
    animationDuration: 0.65,
    animationDelay: 0.05,
    scrollTrigger: true,
  },
  {
    id: "sec-why",
    key: "whyChoose",
    label: "Why Choose Wezturn",
    title: "Why Businesses Choose Wezturn.",
    subtitle: "The Wezturn Advantage",
    description:
      "Built around transparency, clean architecture, and measurable business outcomes.",
    visible: true,
    order: 4,
    background: "transparent",
    textColor: "",
    padding: "lg",
    layout: "grid",
    animationType: "stagger",
    animationDuration: 0.6,
    animationDelay: 0.05,
    scrollTrigger: true,
  },
  {
    id: "sec-process",
    key: "process",
    label: "Development Process",
    title: "Our Development Process",
    subtitle: "How We Work",
    description:
      "Seven clear stages from discovery to ongoing support.",
    visible: true,
    order: 5,
    background: "transparent",
    textColor: "",
    padding: "lg",
    layout: "default",
    animationType: "slide",
    animationDuration: 0.65,
    animationDelay: 0.05,
    scrollTrigger: true,
  },
  {
    id: "sec-tech",
    key: "technologies",
    label: "Technologies",
    title: "Modern Stack. Proven Reliability.",
    subtitle: "Technology Ecosystem",
    description:
      "We choose battle-tested frameworks and cloud infrastructure suited to your product.",
    visible: true,
    order: 6,
    background: "transparent",
    textColor: "",
    padding: "lg",
    layout: "grid",
    animationType: "fade",
    animationDuration: 0.55,
    animationDelay: 0.05,
    scrollTrigger: true,
  },
  {
    id: "sec-testimonials",
    key: "testimonials",
    label: "Testimonials",
    title: "What Our Clients Say.",
    subtitle: "Client Feedback",
    description:
      "Verified perspectives from teams and founders we have partnered with.",
    visible: true,
    order: 7,
    background: "transparent",
    textColor: "",
    padding: "lg",
    layout: "centered",
    animationType: "blur",
    animationDuration: 0.65,
    animationDelay: 0.05,
    scrollTrigger: true,
  },
  {
    id: "sec-faq",
    key: "faq",
    label: "FAQ",
    title: "Frequently Asked Questions",
    subtitle: "Clarity Before You Start",
    description:
      "Answers to common questions about our workflow, timelines, and support.",
    visible: true,
    order: 8,
    background: "transparent",
    textColor: "",
    padding: "lg",
    layout: "centered",
    animationType: "slide",
    animationDuration: 0.6,
    animationDelay: 0.05,
    scrollTrigger: true,
  },
  {
    id: "sec-cta",
    key: "finalCta",
    label: "Final CTA",
    title: "Have an Idea? Let's Make It Happen.",
    subtitle: "Start Building",
    description:
      "Your next big idea deserves the right technology. Let's build something extraordinary together.",
    visible: true,
    order: 9,
    background: "transparent",
    textColor: "",
    padding: "xl",
    layout: "centered",
    animationType: "scale",
    animationDuration: 0.7,
    animationDelay: 0.05,
    scrollTrigger: true,
  },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    slug: "website-development",
    title: "Website Development",
    shortDescription:
      "High-converting, fast, and SEO-ready websites tailored to elevate your brand presence.",
    fullDescription:
      "We craft bespoke marketing websites, corporate portals, and interactive brand experiences engineered for speed, accessibility, and search visibility.",
    icon: "Globe",
    features: [
      "Responsive across all devices",
      "SEO & Core Web Vitals optimized",
      "CMS integration for easy edits",
      "Custom motion & micro-interactions",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    ctaLabel: "Build Your Website",
    gradient: "from-[#4169FF]/20 to-[#30D5E8]/10",
    order: 0,
    published: true,
  },
  {
    id: "srv-2",
    slug: "web-application-development",
    title: "Web Application Development",
    shortDescription:
      "Scalable SaaS platforms, dashboards, and interactive web applications built for performance.",
    fullDescription:
      "From MVP to enterprise-grade SaaS platforms, we architect full-stack web applications with real-time data, secure authentication, and intuitive workflows.",
    icon: "AppWindow",
    features: [
      "Real-time cloud synchronization",
      "Role-based access & security",
      "API & third-party integrations",
      "Modular, maintainable codebase",
    ],
    technologies: ["React", "Next.js", "Node.js", "Firebase", "PostgreSQL"],
    ctaLabel: "Launch a Web App",
    gradient: "from-[#7957FF]/20 to-[#4169FF]/10",
    order: 1,
    published: true,
  },
  {
    id: "srv-3",
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    shortDescription:
      "Native-feel iOS and Android applications designed for smooth user engagement.",
    fullDescription:
      "We build cross-platform and native mobile experiences with offline resilience, push notifications, and fluid 60fps interfaces.",
    icon: "Smartphone",
    features: [
      "iOS & Android unified delivery",
      "Push notifications & deep links",
      "Offline-first data sync",
      "App Store & Play Store deployment",
    ],
    technologies: ["React Native", "Flutter", "Firebase", "TypeScript"],
    ctaLabel: "Create a Mobile App",
    gradient: "from-[#30D5E8]/20 to-[#4169FF]/10",
    order: 2,
    published: true,
  },
  {
    id: "srv-4",
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortDescription:
      "Conversion-focused online stores with seamless checkout, inventory, and payment flows.",
    fullDescription:
      "Custom storefronts and headless commerce architectures built to maximize conversion rates, simplify catalog management, and scale during peak traffic.",
    icon: "ShoppingBag",
    features: [
      "Secure payment gateway integration",
      "Inventory & order management",
      "Fast product filtering & search",
      "Analytics & conversion tracking",
    ],
    technologies: ["Next.js", "Stripe", "Shopify", "Firebase"],
    ctaLabel: "Start Selling Online",
    gradient: "from-[#4169FF]/20 to-[#7957FF]/10",
    order: 3,
    published: true,
  },
  {
    id: "srv-5",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription:
      "Human-centered product design, wireframes, design systems, and interactive prototypes.",
    fullDescription:
      "We translate complex user journeys into clean, memorable interfaces backed by scalable design systems and interactive prototypes.",
    icon: "Palette",
    features: [
      "User research & wireframing",
      "Interactive Figma prototypes",
      "Reusable component design systems",
      "Accessibility-first typography & contrast",
    ],
    technologies: ["Figma", "Design Systems", "Motion Prototyping"],
    ctaLabel: "Design Your Product",
    gradient: "from-[#7957FF]/20 to-[#30D5E8]/10",
    order: 4,
    published: true,
  },
  {
    id: "srv-6",
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortDescription:
      "Tailored software platforms engineered around your exact business logic and operations.",
    fullDescription:
      "When off-the-shelf tools fall short, we design and build custom internal tools, CRMs, ERPs, and data pipelines that fit your organization.",
    icon: "Code2",
    features: [
      "Bespoke architecture & data modeling",
      "Legacy system modernization",
      "Automated reporting & exports",
      "Long-term technical ownership",
    ],
    technologies: ["TypeScript", "Node.js", "Python", "Cloud Run"],
    ctaLabel: "Discuss Custom Software",
    gradient: "from-[#30D5E8]/20 to-[#7957FF]/10",
    order: 5,
    published: true,
  },
  {
    id: "srv-7",
    slug: "business-automation",
    title: "Business Automation",
    shortDescription:
      "Streamline repetitive workflows, connect tools, and eliminate manual bottlenecks.",
    fullDescription:
      "We integrate your CRM, billing, notifications, and internal databases with reliable automated pipelines that save hours every week.",
    icon: "Workflow",
    features: [
      "Webhook & API orchestration",
      "Automated invoicing & notifications",
      "Scheduled data sync & reporting",
      "Error monitoring & retry logic",
    ],
    technologies: ["Node.js", "Cloud Functions", "REST/GraphQL", "Webhooks"],
    ctaLabel: "Automate Workflows",
    gradient: "from-[#4169FF]/20 to-[#30D5E8]/10",
    order: 6,
    published: true,
  },
  {
    id: "srv-8",
    slug: "website-maintenance",
    title: "Website Maintenance",
    shortDescription:
      "Proactive updates, performance monitoring, backups, and ongoing feature enhancements.",
    fullDescription:
      "Keep your digital products fast, secure, and up-to-date with dedicated SLA support, dependency upgrades, and continuous optimization.",
    icon: "Wrench",
    features: [
      "Security patches & dependency updates",
      "Uptime & performance monitoring",
      "Content & feature iterations",
      "Priority technical support",
    ],
    technologies: ["Vercel", "Firebase", "Cloudflare", "CI/CD"],
    ctaLabel: "Get Ongoing Support",
    gradient: "from-[#7957FF]/20 to-[#4169FF]/10",
    order: 7,
    published: true,
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    slug: "wezturn-commerce-blueprint",
    title: "Unified Commerce & Inventory Platform",
    category: "E-commerce",
    description:
      "Modular headless storefront and real-time inventory dashboard concept engineered for high-velocity retail brands.",
    fullDescription:
      "Designed and architected a full-stack commerce experience featuring instant product filtering, dynamic cart state, Stripe checkout readiness, and an administrative order management console.",
    coverImage: "",
    gallery: [],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "Stripe"],
    projectUrl: "",
    projectType: "Showcase Blueprint",
    clientName: "Wezturn Lab",
    completionDate: "2026",
    featured: true,
    published: true,
    order: 0,
    highlights: [
      "Sub-second page transitions with App Router",
      "Real-time inventory synchronization",
      "Mobile-first checkout UX",
    ],
  },
  {
    id: "proj-2",
    slug: "saas-analytics-workspace",
    title: "Cloud Operations & Analytics Workspace",
    category: "Web Applications",
    description:
      "Interactive SaaS control plane with role-based access, live telemetry charts, and automated workflow triggers.",
    fullDescription:
      "A clean, keyboard-friendly operations dashboard built to unify team metrics, customer enquiries, and deployment pipelines in one responsive interface.",
    coverImage: "",
    gallery: [],
    technologies: ["React", "Next.js", "Firestore", "Framer Motion"],
    projectUrl: "",
    projectType: "Showcase Blueprint",
    clientName: "Wezturn Lab",
    completionDate: "2026",
    featured: true,
    published: true,
    order: 1,
    highlights: [
      "Granular role-based permissions",
      "Accessible dark/light theme system",
      "CSV export and audit logging",
    ],
  },
  {
    id: "proj-3",
    slug: "field-service-mobile-companion",
    title: "Cross-Platform Field Service App",
    category: "Mobile Applications",
    description:
      "Offline-capable mobile companion for scheduling, status updates, and instant client sign-offs.",
    fullDescription:
      "Built for distributed teams who need reliable task tracking, media uploads, and real-time sync even in low-connectivity environments.",
    coverImage: "",
    gallery: [],
    technologies: ["React Native", "TypeScript", "Firebase Auth", "Cloud Storage"],
    projectUrl: "",
    projectType: "Showcase Blueprint",
    clientName: "Wezturn Lab",
    completionDate: "2026",
    featured: true,
    published: true,
    order: 2,
    highlights: [
      "Offline queue with automatic conflict resolution",
      "Instant photo & signature capture",
      "Push notification alerts",
    ],
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [];

export const DEFAULT_TEAM: TeamMember[] = [
  {
    id: "team-1",
    name: "Wezturn Engineering Collective",
    role: "Full-Stack & Product Architecture",
    bio: "Our core team of frontend, backend, mobile, and UI/UX specialists collaborating to deliver production-grade software. Add individual team member profiles from the Admin Panel.",
    avatar: "",
    order: 0,
    published: true,
  },
];

export const DEFAULT_TECHNOLOGIES: TechnologyItem[] = [
  { id: "tech-1", name: "Next.js", category: "Frontend", icon: "Layers", color: "#FFFFFF", order: 0, published: true },
  { id: "tech-2", name: "React", category: "Frontend", icon: "Atom", color: "#30D5E8", order: 1, published: true },
  { id: "tech-3", name: "TypeScript", category: "Frontend", icon: "FileCode2", color: "#4169FF", order: 2, published: true },
  { id: "tech-4", name: "Tailwind CSS", category: "Frontend", icon: "Wind", color: "#38BDF8", order: 3, published: true },
  { id: "tech-5", name: "Node.js", category: "Backend", icon: "Server", color: "#22C55E", order: 4, published: true },
  { id: "tech-6", name: "Python", category: "Backend", icon: "Terminal", color: "#FACC15", order: 5, published: true },
  { id: "tech-7", name: "React Native", category: "Mobile", icon: "Smartphone", color: "#30D5E8", order: 6, published: true },
  { id: "tech-8", name: "Flutter", category: "Mobile", icon: "Tablet", color: "#4169FF", order: 7, published: true },
  { id: "tech-9", name: "Cloud Firestore", category: "Database", icon: "Database", color: "#F59E0B", order: 8, published: true },
  { id: "tech-10", name: "PostgreSQL", category: "Database", icon: "HardDrive", color: "#60A5FA", order: 9, published: true },
  { id: "tech-11", name: "Firebase", category: "Cloud & Deployment", icon: "Flame", color: "#FB923C", order: 10, published: true },
  { id: "tech-12", name: "Vercel", category: "Cloud & Deployment", icon: "Triangle", color: "#FFFFFF", order: 11, published: true },
  { id: "tech-13", name: "Figma", category: "Design", icon: "PenTool", color: "#A855F7", order: 12, published: true },
  { id: "tech-14", name: "Three.js", category: "Design", icon: "Box", color: "#30D5E8", order: 13, published: true },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What services does Wezturn provide?",
    answer:
      "Wezturn provides Website Development, Web Application Development, Mobile Application Development, E-commerce Development, UI/UX Design, Custom Software Development, Business Automation, and ongoing Website Maintenance.",
    category: "Services",
    order: 0,
    published: true,
  },
  {
    id: "faq-2",
    question: "Do you build websites for small businesses?",
    answer:
      "Yes. We work with individuals, startups, small businesses, and established enterprises—tailoring scope, architecture, and budget to your exact stage of growth.",
    category: "General",
    order: 1,
    published: true,
  },
  {
    id: "faq-3",
    question: "Can you develop custom mobile applications?",
    answer:
      "Yes. We build custom iOS and Android applications using modern cross-platform and native technologies, complete with backend APIs, authentication, and store deployment.",
    category: "Mobile",
    order: 2,
    published: true,
  },
  {
    id: "faq-4",
    question: "How long does a project take?",
    answer:
      "Timelines depend on complexity. A focused marketing website typically takes 2–4 weeks, while custom web applications, e-commerce stores, or mobile apps generally range from 4–12+ weeks with weekly milestone demos.",
    category: "Process",
    order: 3,
    published: true,
  },
  {
    id: "faq-5",
    question: "Do you provide maintenance?",
    answer:
      "Yes. We offer dedicated maintenance and support plans covering security updates, performance monitoring, backups, and continuous feature enhancements.",
    category: "Support",
    order: 4,
    published: true,
  },
  {
    id: "faq-6",
    question: "Can I request changes after delivery?",
    answer:
      "Absolutely. We include a post-launch refinement window and can also partner on ongoing iterations as your business evolves.",
    category: "Support",
    order: 5,
    published: true,
  },
  {
    id: "faq-7",
    question: "How can I start a project?",
    answer:
      "Click 'Start a Project' or visit our Contact page to share your goals, timeline, and preferred contact method. Our team will respond promptly to schedule a discovery call.",
    category: "Getting Started",
    order: 6,
    published: true,
  },
];
