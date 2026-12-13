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
/**
 * Contact and profile details shown on the Contact page and in the footer.
 * Leave a value empty ("") and it stays hidden until the owner supplies it.
 */
export const CONTACT_DETAILS = {
  /** e.g. "Dar es Salaam, Tanzania" */
  location: "Dodoma, Tanzania",
  /** e.g. "Monday to Friday, 8:00 to 17:00 (EAT)" */
  hours: "Monday to Friday, open 24 hours",
  /** Place searched on Google Maps for the map and directions. */
  mapQuery: "Dodoma, Tanzania",
};
/** Google Maps links built from CONTACT_DETAILS.mapQuery. The embed loads only after a click. */
export const MAP_LINKS = {
  embed: `https://www.google.com/maps?q=${encodeURIComponent(CONTACT_DETAILS.mapQuery)}&z=12&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONTACT_DETAILS.mapQuery)}`,
};
/** Social profiles. Icons always show; each becomes a link once its URL is filled in. */
export const SOCIAL_LINKS: readonly { label: string; href: string; icon: string }[] = [
  { label: "LinkedIn", href: "", icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  { label: "X", href: "", icon: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" },
  { label: "Facebook", href: "", icon: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" },
  { label: "Instagram", href: "", icon: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" },
];
/** App store links. Badges always show ("coming soon"); each becomes a link once its URL is filled in. */
export const APP_LINKS: readonly { store: string; label: string; href: string; icon: string }[] = [
  { store: "App Store", label: "Download on the", href: "", icon: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" },
  { store: "Google Play", label: "Get it on", href: "", icon: "M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" },
];
/** Date shown on the Privacy Policy and Terms of Use pages. */
export const LEGAL_UPDATED = "13 December 2026";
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
  /** Search and link-preview description; defaults to the lead. */
  description?: string;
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
  contact: {
    path: "contact",
    title: "Contact us" + SUFFIX,
    label: "Contact",
    eyebrow: "Contact",
    heading: "Get in touch with AFRONEOHEALTH.",
    lead: "Questions about A-HEALTH, partnerships or this website? Email us and our team will get back to you.",
  },
  privacy: {
    path: "privacy",
    title: "Privacy Policy" + SUFFIX,
    label: "Privacy Policy",
    eyebrow: "Legal",
    heading: "Privacy Policy",
    lead: "How this website handles information about you.",
    description: "How the AFRONEOHEALTH website handles information about visitors. This website does not collect patient health information.",
  },
  terms: {
    path: "terms",
    title: "Terms of Use" + SUFFIX,
    label: "Terms of Use",
    eyebrow: "Legal",
    heading: "Terms of Use",
    lead: "The terms that apply when you use this website.",
    description: "The terms that apply when you use the AFRONEOHEALTH website.",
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
  PAGES.contact,
  PAGES.privacy,
  PAGES.terms,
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
/** Search and link-preview description for a route path (no leading slash). */
export function describe(path: string): string {
  const page = Object.values(PAGES).find((p) => p.path === path) as
    | PageInfo
    | undefined;
  return page?.description ?? page?.lead ?? DESCRIPTION;
}
