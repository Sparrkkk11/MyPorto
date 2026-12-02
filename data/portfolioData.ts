import portfolioJson from "./portfolio.json";

export const assetPathPrefix = "/assets";

export const ASSETS = {
  seigaihaPattern: `${assetPathPrefix}/3f005.png`,
  sparkleMask: `${assetPathPrefix}/04ddd.png`,
  heroPortrait: `${assetPathPrefix}/9eadd.png`,
  sakuraCreamPink: `${assetPathPrefix}/2944b.png`,
  seigaihaFoxWatermark: `${assetPathPrefix}/e10c9.png`,
  plumBlossom: `${assetPathPrefix}/58a4b.png`,
  koiCurveA: `${assetPathPrefix}/bfe3a.png`,
  koiCurveB: `${assetPathPrefix}/cfac1.png`,
  koiSheetWatermark: `${assetPathPrefix}/75eb0.png`,
  koiSingleWatermark: `${assetPathPrefix}/5db67.png`,
  sakuraCrimson: `${assetPathPrefix}/273c9.png`,
  codeEmblem: `${assetPathPrefix}/85c29.png`,
  maskWhite: `${assetPathPrefix}/eef7e.png`,
  maskBlack: `${assetPathPrefix}/364ec.png`,
  maskRed: `${assetPathPrefix}/608e9.png`,
  sakuraOutlineCream: `${assetPathPrefix}/2a235.png`,
  sparkleGiftChibi: `${assetPathPrefix}/df14d.png`,
  iconArrowDark: `${assetPathPrefix}/5433b.svg`,
  iconFourStar: `${assetPathPrefix}/e029b.svg`,
  lineEduMid: `${assetPathPrefix}/9d8e3.svg`,
  lineEduLeft: `${assetPathPrefix}/febe7.svg`,
  lineEduRight: `${assetPathPrefix}/8a9fd.svg`,
  dotEnd: `${assetPathPrefix}/8f646.svg`,
  ringOuter: `${assetPathPrefix}/756c1.svg`,
  dotInactive: `${assetPathPrefix}/5b4b9.svg`,
  dotActive: `${assetPathPrefix}/2d525.svg`,
  stemActive: `${assetPathPrefix}/2219f.svg`,
  iconSakuraNode: `${assetPathPrefix}/476f0.svg`,
  iconModeCard: `${assetPathPrefix}/f02e0.svg`,
  iconSakuraCard: `${assetPathPrefix}/d91cb.svg`,
  iconDigiLibArt: `${assetPathPrefix}/24281.svg`,
  iconExternalRepo: `${assetPathPrefix}/47a8a.svg`,
  iconSendArrow: `${assetPathPrefix}/b5ee6.svg`,
  iconSakuraFooter: `${assetPathPrefix}/f3828.svg`,

  koiFrames: [
    "/koi/koi-1.png",
    "/koi/koi-2.png",
    "/koi/koi-3.png",
    "/koi/koi-4.png",
    "/koi/koi-5.png",
    "/koi/koi-6.png",
  ],

  rabbitMask: "/sparxie/rabbit-mask.webp",
  rabbitMushrooms: "/sparxie/rabbit-mushrooms.webp",
  sparxieChibi: "/sparxie/sparxie-chibi.png",
  rabbitHat: "/sparxie/rabbit-hat.png",
  mushroomWhiteLeft: "/sparxie/mushroom-white-1.png",
  mushroomBlack: "/sparxie/mushroom-black.png",
  mushroomWhiteRight: "/sparxie/mushroom-white-2.png",
  brandSparxie: "/sparxie/brand-sparxie.webp",
  hammerSparkle: "/sparxie/hammer-sparkle.webp",
  hammerSparxie: "/sparxie/hammer-sparxie.webp",
} as const;

export type ThemeMode = "sparkle" | "sparxie";

export interface SparxieTapeItem {
  word: string;
  suit: string;
}

export interface HeroContent {
  firstName: string;
  lastName: string;
  sparkleDescription: string;
  sparxieDescription: string;
  sparkleTapeItems: string[];
  sparxieTapeItems: SparxieTapeItem[];
}

export interface AboutCardItem {
  id: string;
  title: string;
  body: string;
  sparxFile: string;
  syncLabel: string;
  levelLabel: string;
  offsetClass: string;
}

export interface EducationMilestone {
  id: string;
  institution: string;
  sparxFile: string;
  status: string;
  period: string;
  sparxPeriod: string;
  degree: string;
  summary: string;
  detailNote: string;
  tagsHeading: string;
  tags: string[];
  trackPercent: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  sparxPeriod: string;
  isLive?: boolean;
  suitGlyph: string;
  badgeVariant: "gold" | "rose" | "plum";
  bullets: string[];
  tags: string[];
}

export interface SkillMetric {
  label: string;
  percent: number;
}

export interface SkillArchiveLayer {
  id: "software" | "mechatronics" | "progress";
  title: string;
  spineLines: string[];
  sparxWindowTitle: string;
  maskName: string;
  maskSrc: string;
  sparxMascotSrc: string;
  sparxMascotName: string;
  subtitle: string;
  description: string;
  tools: string[];
  metrics: SkillMetric[];
}

export type WorkCategory = "all" | "web" | "ai" | "mechatronics";

export type WorkArtKind =
  | "digilib"
  | "neuroscan"
  | "isyaraku"
  | "pulsenode"
  | "sirkuitsim"
  | "sortirvisi"
  | "telebot"
  | "ruangkelas";

export interface WorkProject {
  id: string;
  title: string;
  category: Exclude<WorkCategory, "all">;
  categoryLabel: string;
  year: string;
  cardRank: string;
  cardSuit: "spade" | "heart" | "diamond" | "club";
  suitChar: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  repoLabel?: string;
  imageUrl?: string;
  artKind?: WorkArtKind;
}

export interface ContactContent {
  instagramHandle: string;
  instagramUrl: string;
  linkedinLabel: string;
  linkedinUrl: string;
  githubHandle: string;
  githubUrl: string;
  email: string;
  footerName: string;
  footerDisclaimer: string;
}

export interface PortfolioContent {
  hero: HeroContent;
  about: AboutCardItem[];
  education: EducationMilestone[];
  experience: ExperienceItem[];
  skills: SkillArchiveLayer[];
  work: WorkProject[];
  contact: ContactContent;
}

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent =
  portfolioJson as PortfolioContent;

export const HERO_CONTENT: HeroContent = DEFAULT_PORTFOLIO_CONTENT.hero;
export const ABOUT_CARDS: AboutCardItem[] = DEFAULT_PORTFOLIO_CONTENT.about;
export const EDUCATION_MILESTONES: EducationMilestone[] =
  DEFAULT_PORTFOLIO_CONTENT.education;
export const EXPERIENCE_ITEMS: ExperienceItem[] =
  DEFAULT_PORTFOLIO_CONTENT.experience;
export const SKILL_ARCHIVE_LAYERS: SkillArchiveLayer[] =
  DEFAULT_PORTFOLIO_CONTENT.skills;
export const WORK_PROJECTS: WorkProject[] = DEFAULT_PORTFOLIO_CONTENT.work;
export const CONTACT_CONTENT: ContactContent = DEFAULT_PORTFOLIO_CONTENT.contact;

export interface StreamComment {
  id: string;
  who: string;
  text: string;
  glyph: string;
  color: "#4de8ff" | "#ff4fd8" | "#ffe14d";
  isGift?: boolean;
}

export const STREAM_COMMENT_POOL: Omit<StreamComment, "id">[] = [
  { who: "alice_dev", text: "aku telat, aku telat!", glyph: "♠︎", color: "#4de8ff" },
  { who: "mekatron.id", text: "gestur BISINDO-nya jalan mulus!", glyph: "♦︎", color: "#ff4fd8" },
  { who: "kelinci_07", text: "kodenya rapi banget", glyph: "♥︎", color: "#4de8ff" },
  { who: "kelinci_07", text: "mengirim KARTU AS ×3", glyph: "★", color: "#ffe14d", isGift: true },
  { who: "lab_upi", text: "simulasi sensor Proteus-nya presisi", glyph: "♣︎", color: "#4de8ff" },
  { who: "neon_wib", text: "transisi temanya keren parah", glyph: "♠︎", color: "#ff4fd8" },
  { who: "neuro_ai", text: "akurasi model MRI-nya mantap!", glyph: "♦︎", color: "#4de8ff" },
  { who: "rpl_smekda", text: "DigiLib nostalgik banget!", glyph: "♥︎", color: "#ff4fd8" },
];
