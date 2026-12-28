/**
 * VOOO LABS — the parent entity.
 *
 * Every name, address, handle and copyright line on this site reads from here.
 * Nothing else may hardcode them. The site previously carried two different
 * founder GitHub URLs and three different descriptions of the same company,
 * because each component wrote its own copy.
 *
 * `legalName` is what appears in the copyright notice and in the legal pages.
 * If the business is registered under a different name than the brand, change
 * `legalName` and leave `brandName` alone -- they are separate on purpose.
 */

export const COMPANY = {
  brandName: 'VOOO LABS',
  legalName: 'VOOO LABS',
  tagline: 'Custom Websites, Web Apps, Business Software & SEO/GEO/AEO — Built Around Your Business',
  description:
    'Online web and software engineering studio serving businesses across Maharashtra, India. We build custom websites, browser portals, internal operations software, and Google SEO, GEO & AEO visibility—eliminating slow templates, spreadsheet chaos, and vendor lock-in.',
  foundedYear: 2025,
  domain: 'https://vooolabs.in',
  // Only these two addresses are shown publicly. Billing/legal aliases stay
  // internal routing only and must not be published on the website.
  email: 'hello@vooolabs.in',
  supportEmail: 'support@vooolabs.in',
  /** Digits only, country code first -- used to build wa.me links. */
  whatsapp: '917620236178',
} as const;

export const LOCATION = {
  hubs: ['Online studio'],
  region: 'Maharashtra',
  country: 'India',
} as const;

/**
 * Verified active company accounts. Add GitHub / X here once official org handles are claimed.
 */
export const SOCIALS = {
  linkedin: 'https://linkedin.com/company/vooolabs',
} as const;

export const FOUNDER = {
  name: 'Vrushabh Santosh Shinde',
  role: 'Founder & Systems Architect',
  initials: 'VS',
  bio: 'Full-stack software architect and creative technologist from Maharashtra building high-speed web applications, internal business systems, and digital platforms that deliver tangible commercial results.',
  quote:
    "We don't resell bloated templates or outsource engineering. Every line of code is written with obsessive attention to performance, security, and real business utility.",
  portfolio: 'https://vrushabhshinde-portfolio.netlify.app/',
  linkedin: 'https://www.linkedin.com/in/vrushabh-shinde-43338125b/',
  instagram: 'https://www.instagram.com/vrushyxx/',
  page: 'https://vooolabs.in/about/vrushabh-shinde',
  image: 'https://vooolabs.in/images/vrushabh-shinde.jpg',
} as const;

export const whatsappLink = `https://wa.me/${COMPANY.whatsapp}`;
export const mailtoLink = `mailto:${COMPANY.email}`;

/**
 * What we tell people about reply times.
 *
 * Deliberately not a number. The site previously promised a reply "within 24
 * hours" in three places, including a hard badge, for a studio staffed by one
 * person. A promise that cannot be kept costs more than a vague one.
 */
export const RESPONSE_COPY =
  'Our team reviews your work first, then shares a clear price and the time your project needs — decided after we see it, before we start.';

export const copyrightLine = () =>
  `© ${new Date().getFullYear()} ${COMPANY.legalName}. All rights reserved.`;
