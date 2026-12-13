export const DESCRIPTION =
  "An integrated digital healthcare platform that empowers individuals to take an active role in their health through prevention, trusted health information, and collaborative disease management. Connecting patients and healthcare professionals through innovative technology to make healthcare more accessible, coordinated and patient-centred.";
export const MISSION =
  "To advance healthcare through innovative technology by promoting disease prevention, providing accessible and trusted health knowledge, and transforming disease management into a collaborative, patient-centred process that connects individuals with healthcare professionals and makes quality healthcare easier to access and deliver.";
export const VISION =
  "To create a healthier world where disease prevention is prioritised, trusted healthcare knowledge is accessible to everyone, and disease management becomes a collaborative, patient-centred process, empowered by technological innovation.";
// Proposed root canonical and title: owner routing/title approval required before deployment.
export const PUBLIC_URL = "https://www.afroneohealth.com/";
export const STAFF_LOGIN = "https://afroneohealth.com/login";
/** Public contact address, approved by the owner on 13 December 2026. */
export const CONTACT_EMAIL = "info@afroneohealth.com";
export const TITLE_OPTIONS = [
  "AFRONEOHEALTH | A-HEALTH — Integrated digital healthcare platform",
  "AFRONEOHEALTH — A-HEALTH, connected and patient-centred care",
  "A-HEALTH by AFRONEOHEALTH — Prevention, knowledge and collaborative care",
] as const;
export const ASSETS = "/public-site/";
export const PLACEHOLDERS: Readonly<
  Record<
    "phone" | "email" | "address" | "contact" | "legal" | "download",
    string
  >
> = {
  phone: "[Verified phone number]",
  email: "[Verified email address]",
  address: "[Verified address]",
  contact:
    "[Verified contact details and partnership process — to be added after owner confirmation]",
  legal: "[Approved legal links]",
  download: "[App download link — awaiting public release]",
};
export interface PageInfo {
  /** Route path without leading slash; "" is the home page. */
  path: string;
  /** Browser tab and social title. */
  title: string;
  /** Short label used in navigation and breadcrumbs. */
  label: string;
  eyebrow?: string;
  heading?: string;
  lead?: string;
}
const SUFFIX = " | AFRONEOHEALTH · A-HEALTH";
export const PAGES = {
  home: { path: "", title: TITLE_OPTIONS[0], label: "Home" },
  platform: {
    path: "platform",
    title: "The A-HEALTH platform" + SUFFIX,
    label: "Platform",
    eyebrow: "The A-HEALTH platform",
    heading: "One platform for the whole journey of care.",
    lead: "See how A-HEALTH connects patients, families and healthcare professionals, from first question to follow-up.",
  },
  patients: {
    path: "patients",
    title: "For patients and families" + SUFFIX,
    label: "Patients",
    eyebrow: "Patients and families",
    heading: "Care for you and the people you look after.",
    lead: "Create your account, choose your care, and stay connected to appointments, prescriptions and next steps.",
  },
  providers: {
    path: "providers",
    title: "For providers" + SUFFIX,
    label: "Providers",
    eyebrow: "For providers",
    heading: "Built for the people who deliver care.",
    lead: "Connect intake, consultations, orders and follow-up between the people who deliver care.",
  },
  safety: {
    path: "safety",
    title: "Privacy and safety" + SUFFIX,
    label: "Safety",
    eyebrow: "Privacy and safety",
    heading: "Clear about what A-HEALTH is, and what it is not.",
    lead: "This website does not collect patient health information.",
  },
  about: {
    path: "about",
    title: "About us" + SUFFIX,
    label: "About",
    eyebrow: "About AFRONEOHEALTH",
    heading: "The company behind A-HEALTH.",
    lead: "AFRONEOHEALTH is the company. A-HEALTH is its integrated digital healthcare platform, connecting patients, families and healthcare professionals across the journey of care.",
  },
  faq: {
    path: "faq",
    title: "Frequently asked questions" + SUFFIX,
    label: "FAQs",
    eyebrow: "Resources",
    heading: "Frequently asked questions.",
    lead: "Answers to common questions about A-HEALTH and this website.",
  },
  news: {
    path: "news",
    title: "News and announcements" + SUFFIX,
    label: "News",
    eyebrow: "Newsroom",
    heading: "News and announcements.",
    lead: "Updates from AFRONEOHEALTH and the A-HEALTH platform.",
  },
  newsPost: {
    path: "news/post",
    title: "News" + SUFFIX,
    label: "Article",
  },
  admin: {
    path: "admin",
    title: "Admin" + SUFFIX,
    label: "Admin",
    eyebrow: "Staff only",
    heading: "News admin",
  },
  notFound: {
    path: "404",
    title: "Page not found" + SUFFIX,
    label: "Page not found",
    eyebrow: "Error 404",
    heading: "We couldn’t find that page.",
    lead: "The page may have moved. Use the links below to find what you need.",
  },
} as const satisfies Record<string, PageInfo>;
/** Every prerendered route, in sitemap order. The 404 page is written separately. */
export const ROUTES = [
  PAGES.home,
  PAGES.platform,
  PAGES.patients,
  PAGES.providers,
  PAGES.safety,
  PAGES.about,
  PAGES.faq,
  PAGES.news,
].map((p) => p.path);
/** Pages that are prerendered but kept out of the sitemap and search results. */
export const HIDDEN_ROUTES = [PAGES.newsPost.path, PAGES.admin.path];
export const NAV: readonly { label: string; href: string; fragment?: string }[] = [
  { label: "Platform", href: "/platform" },
  { label: "Patients", href: "/patients" },
  { label: "Providers", href: "/providers" },
  { label: "Safety", href: "/safety" },
  { label: "About", href: "/about" },
  { label: "News", href: "/news" },
];
export const JOURNEY = [
  "Access to care",
  "Consultation",
  "Prescriptions",
  "Investigations",
  "Referrals",
  "Follow-up",
] as const;
export interface Tile {
  number: string;
  title: string;
  text: string;
  span: 4 | 6 | 8;
  tone: "navy" | "mint" | "white" | "sky" | "sand";
}
export const PATIENT_AREAS: readonly Tile[] = [
  {
    number: "01",
    title: "Access to care",
    text: "Provider and facility information, appointments and visit workflows.",
    span: 8,
    tone: "navy",
  },
  {
    number: "02",
    title: "Consultations",
    text: "Communicate with participating healthcare professionals.",
    span: 4,
    tone: "mint",
  },
  {
    number: "03",
    title: "Records",
    text: "Available health history, documents and saved advice.",
    span: 4,
    tone: "white",
  },
  {
    number: "04",
    title: "Medicines",
    text: "Prescriptions, reminders, adherence support and pharmacy information.",
    span: 4,
    tone: "white",
  },
  {
    number: "05",
    title: "Tests and referrals",
    text: "Lab orders, results and coordinated referrals between providers.",
    span: 4,
    tone: "sky",
  },
  {
    number: "06",
    title: "Continuing care",
    text: "Follow-up, check-ins and care plans after treatment.",
    span: 6,
    tone: "sand",
  },
  {
    number: "07",
    title: "Family care",
    text: "Manage care for yourself and authorised dependants.",
    span: 6,
    tone: "white",
  },
  {
    number: "08",
    title: "Community",
    text: "Moderated community and consent-based peer support. Not an emergency service.",
    span: 4,
    tone: "white",
  },
  {
    number: "09",
    title: "Bills, feedback and updates",
    text: "Provider-issued bills and receipts, feedback, incident reporting and updates.",
    span: 8,
    tone: "white",
  },
];
export const PROVIDERS = [
  {
    title: "Hospitals and facilities",
    text: "Intake, appointments, queues and coordination.",
  },
  {
    title: "Clinicians",
    text: "Consultations, clinical information, orders, referrals and follow-up.",
  },
  { title: "Laboratories", text: "Investigation orders and results." },
  {
    title: "Pharmacies",
    text: "Prescription workflows and medicine availability. Availability information is not a reservation.",
  },
] as const;
export const STEPS = [
  {
    number: "01",
    title: "Create your account",
    text: "Enter your details and complete the required verification.",
  },
  {
    number: "02",
    title: "Choose your care",
    text: "Find a doctor, facility or service that meets your needs.",
  },
  {
    number: "03",
    title: "Stay connected",
    text: "Review appointments, prescriptions and next steps in the app.",
  },
] as const;
export const FAQS = [
  {
    q: "Can I access care through this website?",
    a: "This website explains the platform and its connected care journey.",
  },
  {
    q: "Are all services free?",
    a: "Charges may vary by facility and provider.",
  },
  {
    q: "Is the app available to download?",
    a: "Download information will be shared here.",
  },
  {
    q: "Can I submit my health information here?",
    a: "No. This website does not collect patient health information.",
  },
  {
    q: "Does A-HEALTH replace my doctor?",
    a: "No. AI is a supporting capability and does not replace a healthcare professional.",
  },
  {
    q: "What should I do in an emergency?",
    a: "Do not wait for a response through this website. Community and peer chats are not emergency services.",
  },
] as const;
export const COPY = {
  heroEyebrow: "AFRONEOHEALTH · A-HEALTH platform",
  heroTitle: "Your health. Care that feels closer.",
  journeyTitle: "One connected care journey",
  prevention:
    "Trusted health knowledge should be accessible to everyone. Health education, screening and vaccination information help people understand their health.",
  preventionChips: ["Health education", "Screening", "Vaccination information"],
  patientLead:
    "Care for yourself and, with permission, for dependants you manage.",
  providerLead:
    "Connect intake, consultations, orders and follow-up between the people who deliver care.",
  company:
    "AFRONEOHEALTH is the company. A-HEALTH is its integrated digital healthcare platform, connecting patients, families and healthcare professionals across the journey of care.",
  referralNotice: "Referral acceptance does not mean treatment has started.",
} as const;

export const START_OPTIONS = [
  {
    title: "Patient or family",
    text: "Understand the care journey",
    href: "/patients",
  },
  {
    title: "Clinician",
    text: "Consultations, orders, follow-up",
    href: "/providers",
  },
  {
    title: "Facility, laboratory or pharmacy",
    text: "Intake, results, prescriptions",
    href: "/providers",
  },
  { title: "Partner", text: "Learn about the company", href: "/about" },
] as const;
export const PLATFORM_AREAS = [
  ...PATIENT_AREAS.slice(0, 4),
  {
    title: "Investigations",
    text: "Lab orders, results and the steps that follow.",
  },
  {
    title: "Referrals",
    text: "Coordination of care between providers and facilities.",
  },
  PATIENT_AREAS[5],
  {
    title: "Prevention",
    text: "Health education, screening and vaccination information.",
  },
  PATIENT_AREAS[6],
  PATIENT_AREAS[7],
  {
    title: "Bills and service records",
    text: "Provider-issued bills, receipts and insurance or payment workflows.",
  },
  { title: "Feedback", text: "Feedback, incident reporting and updates." },
] as const;
export const SAFETY = [
  {
    title: "Your information",
    text: "This website does not collect patient health information.",
  },
  {
    title: "Emergencies",
    text: "Do not wait for a response through this website. Community and peer chats are not emergency services.",
  },
  {
    title: "Your doctor",
    text: "AI is a supporting capability and does not replace a healthcare professional.",
  },
  {
    title: "Pharmacies",
    text: "Medicine availability information is not a reservation.",
  },
  { title: "Referrals", text: COPY.referralNotice },
  {
    title: "Availability and charges",
    text: "Services depend on participating facilities and providers. Charges may vary.",
  },
] as const;
