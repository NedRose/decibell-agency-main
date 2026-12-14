/* ──────────────────────────────────────────────────────
 * DECIBELL Agency — site data (Ukrainian)
 * ────────────────────────────────────────────────────── */

// ── Hero stats ────────────────────────────────────────

export const stats = [
  { value: "400+", label: "завершених проєктів" },
  { value: "2022", label: "року на ринку" },
  { value: "4+", label: "міжнародні ринки" },
] as const;

// ── Service categories ────────────────────────────────

export interface ServiceCategory {
  id: string;
  title: string;
  icon: string;
  items: string[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "web",
    title: "Web-разработка",
    icon: "◈",
    items: [
      "Сайти під ключ",
      "Інтернет-магазини",
      "Лендинги",
      "Розробка додатків"
    ],
  },
  {
    id: "design",
    title: "Дизайн и Графика",
    icon: "◇",
    items: [
      "3D",
      "Логотипи",
      "Прев'ю YouTube",
      "Айдентика",
      "Презентації",
      "Брендинг"
    ],
  },
  {
    id: "video",
    title: "Видео продакшн",
    icon: "▶",
    items: [
      "Motion design",
      "Reels / TikTok",
      "Відео YouTube",
      "Монтаж відео",
      "Анімація",
      "Sound design"
    ],
  },
  {
    id: "marketing",
    title: "Маркетинг и Креативы",
    icon: "⬡",
    items: [
      "Target (Meta)",
      "ІШ креативи (AI)",
      "Google Ads",
      "SEO",
      "SMM",
      "Воронки продажів"
    ],
  },
];

// Backward-compat export used by existing components
export const services = serviceCategories.map((c) => ({
  slug: c.id,
  icon: c.icon,
  title: c.title,
  description: "",
  items: c.items,
}));

// ── Clients (marquee) ─────────────────────────────────

export interface Client {
  name: string;
  description: string;
  image?: string;
}

export const clients: Client[] = [
  { name: "Meest", description: "всесвітня доставка", image: "/clients/meest.png" },
  { name: "Денис Повєткін", description: "відомий блогер", image: "/clients/povetkin.jpg" },
  { name: "Заліпуха", description: "відомий блогер", image: "/clients/zalipuha.jpg" },
  { name: "Ксенія Мішина", description: "акторка, телеведуча", image: "/clients/mishina.jpg" },
];

// ── Why DECIBELL cards ────────────────────────────────

export interface WhyCard {
  title: string;
  text: string;
  icon: string;
}

export const whyCards: WhyCard[] = [
  {
    title: "Клієнтський успіх",
    text: "Ваші цілі — наші цілі.",
    icon: "🎯",
  },
  {
    title: "Експертиза",
    text: "Багаторічний досвід та постійний розвиток команди.",
    icon: "⚡",
  },
  {
    title: "Прозорість",
    text: "Регулярні звіти та моніторинг результатів.",
    icon: "📊",
  },
  {
    title: "Індивідуальний підхід",
    text: "Рішення створюються під конкретний бізнес.",
    icon: "🔧",
  },
  {
    title: "Комплексний підхід",
    text: "Дизайн + маркетинг + SMM + реклама + розробка.",
    icon: "🚀",
  },
];

// ── Projects / Cases ──────────────────────────────────

export type ProjectCategory =
  | "Усі"
  | "Web-разработка"
  | "Дизайн и Графика"
  | "Видео продакшн"
  | "Маркетинг и Креативы"
  | "Сайти"
  | "Branding"
  | "Creative"
  | "SMM"
  | "Marketing"
  | "3D"
  | "Motion"
  | "YouTube";

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  url?: string;
  gradient: string;
  thumbnail?: string;
}

const gradients = [
  "linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)", // Dark blue
  "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", // Black / dark slate
  "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)", // Blue
  "linear-gradient(135deg, #172554 0%, #1e3a8a 100%)", // Very dark blue
];

function gradient(i: number) {
  return gradients[i % gradients.length];
}

export const projects: Project[] = [
  // Websites
  { slug: "freedom-e", name: "Freedom-E", category: "Web-разработка", url: "https://freedom-e.com", gradient: gradient(0) },
  { slug: "mriya-agency", name: "Mriya Agency", category: "Web-разработка", url: "https://mriyaagency.weblium.site", gradient: gradient(1) },
  { slug: "strynka", name: "Стринка Тавільна", category: "Web-разработка", url: "https://strynkatavilna.com.ua", gradient: gradient(2) },
  { slug: "daria-veduta", name: "Daria Veduta", category: "Web-разработка", url: "https://dariaveduta.com", gradient: gradient(3) },
  { slug: "nahornyi", name: "Nahornyi", category: "Web-разработка", url: "https://nahornyi.site", gradient: gradient(0) },
  { slug: "topvape", name: "Top Vape Reviews", category: "Web-разработка", url: "https://topvapeconsumerreviews.com", gradient: gradient(1) },
  { slug: "traffic-one", name: "Traffic One Academy", category: "Web-разработка", url: "https://traffic-one.academy", gradient: gradient(2) },
  { slug: "stelcomfort", name: "Stelcomfort", category: "Web-разработка", gradient: gradient(3) },
  { slug: "voiceai", name: "Voice AI", category: "Web-разработка", url: "https://voiceai.com.ua", gradient: gradient(0) },
  // Branding
  { slug: "nooki", name: "Nooki", category: "Дизайн и Графика", gradient: gradient(1) },
  { slug: "agroforum", name: "AGROFORUM", category: "Дизайн и Графика", url: "https://www.figma.com/file/aAF5H6EiAt0LUch0mSEGy5/Agroforum?type=design&node-id=729-386&mode=design", gradient: gradient(2) },
  // Creative / Presentations
  { slug: "cre8tivelabs", name: "Cre8tive Labs", category: "Дизайн и Графика", gradient: gradient(3) },
  { slug: "vova-yasinskiy", name: "Вова Ясинський", category: "Дизайн и Графика", url: "https://www.figma.com/file/NGsFjLInve0kpfvRQ0qVL9/%D0%92%D0%BE%D0%B2%D0%B0-%D0%AF%D1%81%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%D0%B9-%D0%BF%D1%80%D0%B5%D0%B7%D0%B0-08.01?type=design&node-id=0%3A1&mode=design&t=7pxixtgeRyurUuYW-1", gradient: gradient(0) },
  { slug: "targetorium", name: "Таргеторіум", category: "Дизайн и Графика", url: "https://www.figma.com/file/JoYAkH6jUlMVAUacRFe2oI/targetorium?type=design&node-id=0-1&mode=design", gradient: gradient(1) },
  { slug: "vladislavskii", name: "vladislavskii_", category: "Дизайн и Графика", url: "https://www.figma.com/file/vE32eRN46XNvirOwidkM0n/Vlad-1x1?type=design&node-id=384-270&mode=design", gradient: gradient(2) },
  { slug: "tumobog", name: "tumobog", category: "Дизайн и Графика", url: "https://www.figma.com/file/vinkfFxay19vFZwJ0Sp7Qa/%D0%9F%D1%80%D0%B5%D0%B7%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D1%96%D1%8F-%D0%BE%D1%84%D0%BB%D0%B0%D0%B9%D0%BD-%D0%B2%D0%B8%D1%81%D1%82%D1%83%D0%BF?type=design&node-id=428-622&mode=design", gradient: gradient(3) },
  { slug: "amina-web", name: "amina.kryvenda", category: "Web-разработка", url: "https://www.figma.com/file/L4rbWS48kFMfbKQYJQI8cZ/Amina-Web?type=design&node-id=0%3A1&mode=design&t=bqCde3UYmPXNNW9A-1", gradient: gradient(0) },
  { slug: "priskoka", name: "Діма Прискока", category: "Web-разработка", url: "https://www.figma.com/file/kS7lhDVrNMWLsvyAFb78yI/%D0%94%D0%B8%D0%BC%D0%B0-%D0%9F%D1%80%D0%B8%D1%81%D0%BA%D0%BE%D0%BA%D0%B0-%D0%B2%D0%B5%D0%B1-02.02?type=design&node-id=0%3A1&mode=design&t=dTVB394FTTJgmzCZ-1", gradient: gradient(1) },
  { slug: "bogdan-guriev", name: "bogdan.guriev", category: "Дизайн и Графика", url: "https://www.figma.com/file/mkoKJxgvcifKBltzjJDajO/Upworker-2?type=design&node-id=0%3A1&mode=design&t=2ijwhccLCQWchNCz-1", gradient: gradient(2) },
  { slug: "viktor-kp", name: "КП для таргетолога", category: "Маркетинг и Креативы", url: "https://www.figma.com/file/fK7aDdIR3TckHNoFUZd4i1/%D0%92%D0%B8%D0%BA%D1%82%D0%BE%D1%80-%D0%A4%D0%B5%D1%89%D0%B5%D0%BD%D0%BA%D0%BE?type=design&node-id=0%3A1&mode=design&t=VPPXScO3z5jx0DMB-1", gradient: gradient(3) },
  { slug: "maksym-novikov", name: "Максим Новіков", category: "Web-разработка", url: "https://www.figma.com/file/nbrtS7xXfI6spjjB45T5iy/%D0%92%D0%B5%D0%B1-tnt-education-6.0?type=design&node-id=0%3A1&mode=design&t=HEvbL4N1k6MszjJj-1", gradient: gradient(0) },
  { slug: "oleg-loyko", name: "Олег Лойко", category: "Web-разработка", url: "https://www.figma.com/file/BZD5qTGN6HbHtcY5iP2l0j/%D0%9E%D0%BB%D0%B5%D0%B3-%D0%9B%D0%BE%D0%B9%D0%BA%D0%BE-%D0%B4%D0%B5%D0%BD%D1%8C-2?type=design&node-id=201%3A2&mode=design&t=imsiTyezlOxKsGNL-1", gradient: gradient(1) },
  { slug: "vlad-ushakov", name: "Влад Ушаков", category: "Web-разработка", url: "https://www.figma.com/file/8k2jG8oTl04dj5kYsjCAFD/%D0%92%D0%B8%D0%BA%D1%82%D0%BE%D1%80-%D0%A4%D0%B5%D1%89%D0%B5%D0%BD%D0%BA%D0%BE?type=design&node-id=0%3A1&mode=design&t=ZNemPbseJ1rQ5Dx0-1", gradient: gradient(2) },
  { slug: "priskoka-web", name: "Веб Прискока", category: "Web-разработка", url: "https://www.figma.com/file/V0V2uxrW2BwA04f3YPuzsh/%D0%92%D0%B5%D0%B1-%D0%9F%D1%80%D0%B8%D1%81%D0%BA%D0%BE%D0%BA%D0%B0?type=design&t=xaxgaRUvJOGyo1bO-6", gradient: gradient(3) },
  { slug: "mafia-karlen", name: "Арбітраж TikTok", category: "Видео продакшн", url: "https://www.figma.com/file/21ajoMSEkk39sQ9Oc3FAZz/Mafia-%D0%9A%D0%B0%D1%80%D0%BB%D0%B5%D0%BD-%D0%BF%D1%80%D0%B5%D0%B7%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F?type=design&node-id=0%3A1&mode=design&t=QrVFaEGk4vCcV3q3-1", gradient: gradient(0) },
];

export const caseFilters: ProjectCategory[] = [
  "Усі",
  "Web-разработка",
  "Дизайн и Графика",
  "Видео продакшн",
  "Маркетинг и Креативы"
];

// ── Partnership tiers ─────────────────────────────────

export interface PartnershipTier {
  range: string;
  percent: string;
}

export const partnershipTiers: PartnershipTier[] = [
  { range: "1–3 клієнти", percent: "10%" },
  { range: "3–5 клієнтів", percent: "15%" },
  { range: "5–10 клієнтів", percent: "20%" },
  { range: "10+ клієнтів", percent: "25%" },
];

// ── Contact info ──────────────────────────────────────

export const contactInfo = {
  telegram: "https://t.me/iruslannn",
  telegramLabel: "@iruslannn",
  instagram: "https://instagram.com/decibell.agency",
  instagramLabel: "@decibell.agency",
  email: "mailto:hello@decibell.agency",
  emailLabel: "hello@decibell.agency",
};

// ── Portfolio link ────────────────────────────────────

export const portfolioLink =
  "https://drive.google.com/drive/folders/16wQgex4ZFNSmq27SVu1ljoS2OlIBSr_1";
