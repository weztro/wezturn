import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  limit,
} from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import {
  DEFAULT_ANIMATION_CONFIG,
  DEFAULT_DARK_THEME,
  DEFAULT_FAQS,
  DEFAULT_PROJECTS,
  DEFAULT_SECTIONS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TEAM,
  DEFAULT_TECHNOLOGIES,
  DEFAULT_TESTIMONIALS,
} from "@/constants/defaultData";
import type {
  ActivityLog,
  AnimationConfig,
  CmsSnapshot,
  EnquiryItem,
  FaqItem,
  MediaItem,
  ProjectItem,
  SectionConfig,
  ServiceItem,
  SiteSettings,
  TeamMember,
  TechnologyItem,
  TestimonialItem,
  ThemeConfig,
  VisitorRecord,
} from "@/types/cms";

export type PublishTarget = "published" | "draft";

export async function getSiteSettings(
  target: PublishTarget = "published"
): Promise<SiteSettings> {
  try {
    const snap = await getDoc(doc(db, "siteSettings", target));
    if (snap.exists()) {
      return { ...DEFAULT_SITE_SETTINGS, ...(snap.data() as Partial<SiteSettings>) };
    }
    if (target === "draft") {
      const pub = await getDoc(doc(db, "siteSettings", "published"));
      if (pub.exists()) {
        return { ...DEFAULT_SITE_SETTINGS, ...(pub.data() as Partial<SiteSettings>) };
      }
    }
  } catch {
    // Fall back to defaults when uninitialized or offline
  }
  return DEFAULT_SITE_SETTINGS;
}

export async function saveSiteSettings(
  data: SiteSettings,
  target: PublishTarget = "draft"
): Promise<void> {
  await setDoc(
    doc(db, "siteSettings", target),
    { ...data, updatedAt: new Date().toISOString() },
    { merge: true }
  );
}

export async function getThemeConfig(
  target: PublishTarget = "published"
): Promise<ThemeConfig> {
  try {
    const snap = await getDoc(doc(db, "themes", target));
    if (snap.exists()) {
      return { ...DEFAULT_DARK_THEME, ...(snap.data() as Partial<ThemeConfig>) };
    }
    if (target === "draft") {
      const pub = await getDoc(doc(db, "themes", "published"));
      if (pub.exists()) {
        return { ...DEFAULT_DARK_THEME, ...(pub.data() as Partial<ThemeConfig>) };
      }
    }
  } catch {
    // Fallback
  }
  return DEFAULT_DARK_THEME;
}

export async function saveThemeConfig(
  data: ThemeConfig,
  target: PublishTarget = "draft"
): Promise<void> {
  await setDoc(
    doc(db, "themes", target),
    { ...data, updatedAt: new Date().toISOString() },
    { merge: true }
  );
}

export async function getAnimationConfig(
  target: PublishTarget = "published"
): Promise<AnimationConfig> {
  try {
    const snap = await getDoc(doc(db, "animations", target));
    if (snap.exists()) {
      return {
        ...DEFAULT_ANIMATION_CONFIG,
        ...(snap.data() as Partial<AnimationConfig>),
      };
    }
    if (target === "draft") {
      const pub = await getDoc(doc(db, "animations", "published"));
      if (pub.exists()) {
        return {
          ...DEFAULT_ANIMATION_CONFIG,
          ...(pub.data() as Partial<AnimationConfig>),
        };
      }
    }
  } catch {
    // Fallback
  }
  return DEFAULT_ANIMATION_CONFIG;
}

export async function saveAnimationConfig(
  data: AnimationConfig,
  target: PublishTarget = "draft"
): Promise<void> {
  await setDoc(
    doc(db, "animations", target),
    { ...data, updatedAt: new Date().toISOString() },
    { merge: true }
  );
}

export async function getSectionsConfig(
  target: PublishTarget = "published"
): Promise<SectionConfig[]> {
  try {
    const snap = await getDoc(doc(db, "sections", target));
    if (snap.exists()) {
      const items = (snap.data() as { items?: SectionConfig[] }).items;
      if (Array.isArray(items) && items.length > 0) {
        return [...items].sort((a, b) => a.order - b.order);
      }
    }
    if (target === "draft") {
      const pub = await getDoc(doc(db, "sections", "published"));
      if (pub.exists()) {
        const items = (pub.data() as { items?: SectionConfig[] }).items;
        if (Array.isArray(items) && items.length > 0) {
          return [...items].sort((a, b) => a.order - b.order);
        }
      }
    }
  } catch {
    // Fallback
  }
  return DEFAULT_SECTIONS;
}

export async function saveSectionsConfig(
  items: SectionConfig[],
  target: PublishTarget = "draft"
): Promise<void> {
  await setDoc(doc(db, "sections", target), {
    items: items.map((s, idx) => ({ ...s, order: idx })),
    updatedAt: new Date().toISOString(),
  });
}

async function fetchOrderedCollection<T extends { order?: number; published?: boolean }>(
  collectionName: string,
  onlyPublished: boolean,
  fallback: T[]
): Promise<T[]> {
  try {
    const colRef = collection(db, collectionName);
    const q = onlyPublished
      ? query(colRef, where("published", "==", true))
      : query(colRef);
    const snap = await getDocs(q);
    if (snap.empty) {
      return onlyPublished ? fallback.filter((i) => i.published !== false) : fallback;
    }
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() } as unknown as T));
    return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  } catch {
    return onlyPublished ? fallback.filter((i) => i.published !== false) : fallback;
  }
}

export async function getServices(onlyPublished = true): Promise<ServiceItem[]> {
  return fetchOrderedCollection("services", onlyPublished, DEFAULT_SERVICES);
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  const list = await getServices(true);
  return list.find((s) => s.slug === slug) ?? null;
}

export async function saveService(item: ServiceItem): Promise<void> {
  await setDoc(doc(db, "services", item.id), item, { merge: true });
}

export async function deleteService(id: string): Promise<void> {
  await deleteDoc(doc(db, "services", id));
}

export async function getProjects(onlyPublished = true): Promise<ProjectItem[]> {
  return fetchOrderedCollection("projects", onlyPublished, DEFAULT_PROJECTS);
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const list = await getProjects(true);
  return list.find((p) => p.slug === slug) ?? null;
}

export async function saveProject(item: ProjectItem): Promise<void> {
  await setDoc(doc(db, "projects", item.id), item, { merge: true });
}

export async function deleteProject(id: string): Promise<void> {
  await deleteDoc(doc(db, "projects", id));
}

export async function getTestimonials(onlyPublished = true): Promise<TestimonialItem[]> {
  return fetchOrderedCollection("testimonials", onlyPublished, DEFAULT_TESTIMONIALS);
}

export async function saveTestimonial(item: TestimonialItem): Promise<void> {
  await setDoc(doc(db, "testimonials", item.id), item, { merge: true });
}

export async function deleteTestimonial(id: string): Promise<void> {
  await deleteDoc(doc(db, "testimonials", id));
}

export async function getTeamMembers(onlyPublished = true): Promise<TeamMember[]> {
  return fetchOrderedCollection("teamMembers", onlyPublished, DEFAULT_TEAM);
}

export async function saveTeamMember(item: TeamMember): Promise<void> {
  await setDoc(doc(db, "teamMembers", item.id), item, { merge: true });
}

export async function deleteTeamMember(id: string): Promise<void> {
  await deleteDoc(doc(db, "teamMembers", id));
}

export async function getTechnologies(onlyPublished = true): Promise<TechnologyItem[]> {
  return fetchOrderedCollection("technologies", onlyPublished, DEFAULT_TECHNOLOGIES);
}

export async function saveTechnology(item: TechnologyItem): Promise<void> {
  await setDoc(doc(db, "technologies", item.id), item, { merge: true });
}

export async function deleteTechnology(id: string): Promise<void> {
  await deleteDoc(doc(db, "technologies", id));
}

export async function getFaqs(onlyPublished = true): Promise<FaqItem[]> {
  return fetchOrderedCollection("faqs", onlyPublished, DEFAULT_FAQS);
}

export async function saveFaq(item: FaqItem): Promise<void> {
  await setDoc(doc(db, "faqs", item.id), item, { merge: true });
}

export async function deleteFaq(id: string): Promise<void> {
  await deleteDoc(doc(db, "faqs", id));
}

export async function getEnquiries(): Promise<EnquiryItem[]> {
  const snap = await getDocs(
    query(collection(db, "enquiries"), orderBy("createdAt", "desc"))
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as EnquiryItem));
}

export async function createEnquiry(
  payload: Omit<EnquiryItem, "id" | "status" | "internalNotes" | "createdAt" | "updatedAt">
): Promise<string> {
  const id = `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const now = new Date().toISOString();
  const record: EnquiryItem = {
    ...payload,
    id,
    status: "New",
    internalNotes: "",
    createdAt: now,
    updatedAt: now,
  };
  await setDoc(doc(db, "enquiries", id), record);
  return id;
}

export async function updateEnquiry(
  id: string,
  updates: Partial<Pick<EnquiryItem, "status" | "internalNotes">>
): Promise<void> {
  await updateDoc(doc(db, "enquiries", id), {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
}

export async function deleteEnquiry(id: string): Promise<void> {
  await deleteDoc(doc(db, "enquiries", id));
}

export async function getMediaItems(): Promise<MediaItem[]> {
  const snap = await getDocs(
    query(collection(db, "media"), orderBy("createdAt", "desc"))
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as MediaItem));
}

export async function saveMediaItem(item: MediaItem): Promise<void> {
  await setDoc(doc(db, "media", item.id), item);
}

export async function deleteMediaItem(id: string): Promise<void> {
  await deleteDoc(doc(db, "media", id));
}

export async function logAdminActivity(
  action: string,
  module: string,
  details: string,
  adminEmail: string
): Promise<void> {
  try {
    const id = `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const entry: ActivityLog = {
      id,
      action,
      module,
      details,
      adminEmail,
      timestamp: new Date().toISOString(),
    };
    await setDoc(doc(db, "activityLogs", id), entry);
  } catch {
    // Non-blocking audit log
  }
}

export async function getActivityLogs(maxItems = 50): Promise<ActivityLog[]> {
  const snap = await getDocs(
    query(collection(db, "activityLogs"), orderBy("timestamp", "desc"), limit(maxItems))
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as ActivityLog));
}

export async function recordPageVisit(path: string): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    let sessionId = sessionStorage.getItem("wezturn_sid");
    if (!sessionId) {
      sessionId = `sid-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
      sessionStorage.setItem("wezturn_sid", sessionId);
    }

    const width = window.innerWidth;
    const device: VisitorRecord["device"] =
      width < 640 ? "Mobile" : width < 1024 ? "Tablet" : "Desktop";

    const id = `vis-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const record: VisitorRecord = {
      id,
      path: path || "/",
      referrer: document.referrer || "Direct",
      device,
      sessionId,
      timestamp: new Date().toISOString(),
    };
    await setDoc(doc(db, "siteVisitors", id), record);
  } catch {
    // Non-blocking visitor analytics
  }
}

export async function getSiteVisitors(maxItems = 250): Promise<VisitorRecord[]> {
  const snap = await getDocs(
    query(collection(db, "siteVisitors"), orderBy("timestamp", "desc"), limit(maxItems))
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as VisitorRecord));
}

export async function publishAllDrafts(adminEmail: string): Promise<void> {
  const [settings, theme, animations, sections] = await Promise.all([
    getSiteSettings("draft"),
    getThemeConfig("draft"),
    getAnimationConfig("draft"),
    getSectionsConfig("draft"),
  ]);

  const now = new Date().toISOString();
  const batch = writeBatch(db);

  batch.set(doc(db, "siteSettings", "published"), { ...settings, publishedAt: now });
  batch.set(doc(db, "themes", "published"), { ...theme, publishedAt: now });
  batch.set(doc(db, "animations", "published"), { ...animations, publishedAt: now });
  batch.set(doc(db, "sections", "published"), { items: sections, publishedAt: now });

  const snapshotId = `snap-${Date.now()}`;
  const snapshot: CmsSnapshot = {
    settings,
    theme,
    animations,
    sections,
    publishedAt: now,
    version: Date.now(),
  };
  batch.set(doc(db, "publishHistory", snapshotId), snapshot);

  await batch.commit();
  await logAdminActivity(
    "Published website configuration",
    "Publishing",
    "Draft settings, theme, animations, and sections published live.",
    adminEmail
  );
}

export async function getPublishHistory(): Promise<(CmsSnapshot & { id: string })[]> {
  const snap = await getDocs(
    query(collection(db, "publishHistory"), orderBy("publishedAt", "desc"), limit(10))
  );
  return snap.docs.map(
    (d) => ({ id: d.id, ...d.data() } as CmsSnapshot & { id: string })
  );
}

export async function revertToSnapshot(
  snapshot: CmsSnapshot,
  adminEmail: string
): Promise<void> {
  const batch = writeBatch(db);
  const now = new Date().toISOString();
  batch.set(doc(db, "siteSettings", "draft"), { ...snapshot.settings, updatedAt: now });
  batch.set(doc(db, "themes", "draft"), { ...snapshot.theme, updatedAt: now });
  batch.set(doc(db, "animations", "draft"), { ...snapshot.animations, updatedAt: now });
  batch.set(doc(db, "sections", "draft"), { items: snapshot.sections, updatedAt: now });
  batch.set(doc(db, "siteSettings", "published"), { ...snapshot.settings, publishedAt: now });
  batch.set(doc(db, "themes", "published"), { ...snapshot.theme, publishedAt: now });
  batch.set(doc(db, "animations", "published"), { ...snapshot.animations, publishedAt: now });
  batch.set(doc(db, "sections", "published"), { items: snapshot.sections, publishedAt: now });
  await batch.commit();

  await logAdminActivity(
    "Reverted website snapshot",
    "Publishing",
    `Reverted live site to snapshot from ${snapshot.publishedAt ?? "previous version"}.`,
    adminEmail
  );
}

export async function seedInitialFirestoreData(adminEmail: string): Promise<void> {
  const batch = writeBatch(db);
  const now = new Date().toISOString();

  batch.set(doc(db, "siteSettings", "published"), {
    ...DEFAULT_SITE_SETTINGS,
    publishedAt: now,
  });
  batch.set(doc(db, "siteSettings", "draft"), {
    ...DEFAULT_SITE_SETTINGS,
    updatedAt: now,
  });
  batch.set(doc(db, "themes", "published"), { ...DEFAULT_DARK_THEME, publishedAt: now });
  batch.set(doc(db, "themes", "draft"), { ...DEFAULT_DARK_THEME, updatedAt: now });
  batch.set(doc(db, "animations", "published"), {
    ...DEFAULT_ANIMATION_CONFIG,
    publishedAt: now,
  });
  batch.set(doc(db, "animations", "draft"), {
    ...DEFAULT_ANIMATION_CONFIG,
    updatedAt: now,
  });
  batch.set(doc(db, "sections", "published"), {
    items: DEFAULT_SECTIONS,
    publishedAt: now,
  });
  batch.set(doc(db, "sections", "draft"), {
    items: DEFAULT_SECTIONS,
    updatedAt: now,
  });

  DEFAULT_SERVICES.forEach((s) => batch.set(doc(db, "services", s.id), s));
  DEFAULT_PROJECTS.forEach((p) => batch.set(doc(db, "projects", p.id), p));
  DEFAULT_TEAM.forEach((m) => batch.set(doc(db, "teamMembers", m.id), m));
  DEFAULT_TECHNOLOGIES.forEach((t) => batch.set(doc(db, "technologies", t.id), t));
  DEFAULT_FAQS.forEach((f) => batch.set(doc(db, "faqs", f.id), f));

  await batch.commit();
  await logAdminActivity(
    "Initialized CMS database",
    "System",
    "Seeded default WEZTURN settings, services, projects, team, technologies, and FAQs.",
    adminEmail
  );
}
