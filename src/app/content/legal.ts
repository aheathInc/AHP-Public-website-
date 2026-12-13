/**
 * Privacy Policy and Terms of Use for this website.
 * Drafted from what the website actually does (13 Dec 2026). The owner must
 * review this text, ideally with a legal adviser, before relying on it.
 * Each paragraph is plain text; "mailto" is replaced with the contact link.
 */
export interface LegalSection {
  heading: string;
  paragraphs?: readonly string[];
  list?: readonly string[];
}

export const PRIVACY: readonly LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      "This website is run by AFRONEOHEALTH, the company behind the A-HEALTH digital healthcare platform. In this policy, “we”, “us” and “our” mean AFRONEOHEALTH.",
      "This policy covers this public website only. If you use the A-HEALTH platform itself, the privacy information provided with that service applies to it.",
    ],
  },
  {
    heading: "What this website does not collect",
    paragraphs: [
      "This website does not collect patient health information. It has no sign-up, appointment, payment or contact forms, and you do not need an account to read it.",
      "We do not use advertising or tracking cookies, and we do not use analytics tools that follow you across websites.",
    ],
  },
  {
    heading: "Information processed when you visit",
    paragraphs: [
      "Like most websites, our hosting provider automatically processes basic technical information so the site can be delivered securely. This can include your IP address, browser type, the pages you request and the time of your visit. It is used to run, secure and troubleshoot the website.",
      "News and announcements are loaded from our content database. When you open a page with news, your browser connects to that service, which receives the same kind of technical information.",
      "Our office map is provided by Google Maps. It loads only if you choose to show it, and Google then receives technical information from your browser under its own privacy policy.",
    ],
  },
  {
    heading: "When you email us",
    paragraphs: [
      "If you email us, we receive your email address, your name if you include it, and whatever you write. We use this only to reply to you and to keep a record of our correspondence. Please do not send medical details or other sensitive health information by email.",
    ],
  },
  {
    heading: "Staff sign-in",
    paragraphs: [
      "Authorised staff can sign in to publish news. Their sign-in details are handled by our authentication provider and kept in their browser so they stay signed in. Public visitors are not asked to sign in.",
    ],
  },
  {
    heading: "Sharing your information",
    paragraphs: [
      "We do not sell your information. We share it only with the service providers that host and run this website, as described above, or where the law requires us to.",
    ],
  },
  {
    heading: "How long we keep information",
    paragraphs: [
      "Technical logs are kept for a limited period by our hosting provider. Emails are kept for as long as needed to deal with your enquiry and any follow-up.",
    ],
  },
  {
    heading: "Your choices and rights",
    paragraphs: [
      "You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. To do so, email us at mailto. We will respond in line with the data protection law that applies to you.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy as the website changes. The date at the top of this page shows when it was last updated.",
    ],
  },
];

export const TERMS: readonly LegalSection[] = [
  {
    heading: "About these terms",
    paragraphs: [
      "These terms apply to your use of this website, which is run by AFRONEOHEALTH. By using the website you agree to them. If you do not agree, please do not use the website.",
      "This website explains the A-HEALTH platform. Using the A-HEALTH platform itself is covered by the separate terms provided with that service.",
    ],
  },
  {
    heading: "Not medical advice",
    paragraphs: [
      "Content on this website is general information. It is not medical advice and does not replace a consultation with a qualified healthcare professional.",
      "In an emergency, contact your local emergency services or go to the nearest health facility. Do not wait for a response through this website.",
    ],
  },
  {
    heading: "Services and availability",
    paragraphs: [
      "Services described on this website depend on participating facilities and providers, and charges may vary. Medicine availability information is not a reservation. We may change, add or remove features described here at any time.",
    ],
  },
  {
    heading: "Using this website",
    paragraphs: ["When you use this website, you agree not to:"],
    list: [
      "break the law or anyone else’s rights;",
      "try to gain unauthorised access to the website, the staff area or the systems behind them;",
      "interfere with the website’s security or operation, or overload it;",
      "copy or reuse our content in a way that suggests it comes from, or is endorsed by, AFRONEOHEALTH when it is not.",
    ],
  },
  {
    heading: "Our content",
    paragraphs: [
      "The AFRONEOHEALTH and A-HEALTH names, logos, text and images on this website belong to AFRONEOHEALTH or are used with permission. You may view and share links to our pages for personal and informational purposes.",
    ],
  },
  {
    heading: "Links to other websites",
    paragraphs: [
      "Where this website links to other websites, we are not responsible for their content or how they handle your information.",
    ],
  },
  {
    heading: "Accuracy and liability",
    paragraphs: [
      "We work to keep this website accurate and available, but we cannot promise that it will always be complete, up to date or free from interruption. As far as the law allows, we are not liable for losses arising from your use of, or reliance on, this website. Nothing in these terms limits any rights you have that cannot be limited by law.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time. The date at the top of this page shows when they were last updated.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: ["Questions about these terms can be sent to mailto."],
  },
];
