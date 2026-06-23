import type {Locale} from "@/i18n/routing";

export type SeoMeta = {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string[];
  noindex?: boolean;
};

export type ImageSourceType =
  | "official-site"
  | "steam"
  | "developer-video"
  | "press-kit"
  | "captured-gameplay"
  | "community";

export type ImageAsset = {
  src: string;
  alt: string;
  sourceUrl: string;
  sourceType: ImageSourceType;
  usageNote: string;
  capturedAt?: string;
  aspectRatio: "16:9" | "3:4" | "4:3" | "1:1";
  credit?: string;
};

export type MediaRecord = ImageAsset & {
  id: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type BreadcrumbItem = {
  labelKey: string;
  href: string;
};

export type LinkRecord = {
  label: string;
  href: string;
  description?: string;
  image?: ImageAsset;
};

export type IntentLink = {
  label: string;
  href: string;
  description: string;
  intent?: string;
};

export type PageSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type ContentTable = {
  title: string;
  description?: string;
  columns: string[];
  rows: string[][];
};

export type ImageSlot = {
  title: string;
  description: string;
  image?: ImageAsset;
};

export type Checklist = {
  title: string;
  items: string[];
};

export type RankingEntry = {
  name: string;
  href: string;
  image?: ImageAsset;
  verdict: string;
  body: string;
  strengths?: string[];
  watchFor?: string[];
};

export type RankingGroup = {
  tier: string;
  title: string;
  summary: string;
  entries: RankingEntry[];
};

export type EditorialMeta = {
  quickAnswer?: string;
  wordTarget?: string;
  updatedAt?: string;
  editorialOwner?: string;
  sourceNote?: string;
  intentLinks?: IntentLink[];
  imageSlots?: ImageSlot[];
  tables?: ContentTable[];
  checklists?: Checklist[];
  commonMistakes?: string[];
  rankingGroups?: RankingGroup[];
};

export type HubPage = {
  slug: string;
  locale: Locale;
  title: string;
  intro: string;
  featuredLinks: LinkRecord[];
  groups: {
    title: string;
    description: string;
    links: LinkRecord[];
  }[];
  seo: SeoMeta;
  faqs?: FaqItem[];
  editorial?: EditorialMeta;
  sections?: PageSection[];
};

export type GuidePage = EditorialMeta & {
  slug: string;
  locale: Locale;
  title: string;
  summary: string;
  layout?: "hero" | "ranking-article";
  seo: SeoMeta;
  heroImage?: ImageAsset;
  firstScreenAnswer?: string;
  sections: PageSection[];
  faqs?: FaqItem[];
  relatedLinks: LinkRecord[];
};

export type EntityPage = EditorialMeta & {
  slug: string;
  locale: Locale;
  type: "class" | "weapon" | "boss" | "map" | "resource";
  name: string;
  role?: string;
  difficulty?: string;
  summary: string;
  recommendedFor: string[];
  strengths: string[];
  weaknesses: string[];
  recommendedWeapons?: string[];
  recommendedBuilds?: string[];
  bestScenarios?: string[];
  seo: SeoMeta;
  image?: ImageAsset;
  faqs?: FaqItem[];
  relatedLinks: LinkRecord[];
  playstyle?: string;
  soloValue?: string;
  teamValue?: string;
  combatRole?: string;
  bestUseCases?: string[];
  avoidWhen?: string[];
  routePlan?: string;
  rewardNotes?: string;
  sections?: PageSection[];
};

export type BuildPage = EditorialMeta & {
  slug: string;
  locale: Locale;
  classSlug: string;
  title: string;
  summary: string;
  roleType: "pve" | "pvp" | "solo" | "trio" | "beginner";
  difficulty: string;
  coreLoop: string;
  skillPriority: string[];
  attributePriority: string[];
  weaponPriority: string[];
  gearPriority: string[];
  affixPriority: string[];
  rotation: string[];
  strengths: string[];
  weaknesses: string[];
  counterplay: string[];
  alternatives: string[];
  updatedAt: string;
  patchVersion: string;
  seo: SeoMeta;
  faqs?: FaqItem[];
  relatedLinks: LinkRecord[];
  earlyGame?: string;
  midGame?: string;
  lateGame?: string;
  matchupTips?: string[];
  resourceNeeds?: string[];
};
