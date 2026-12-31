export interface ExternalLinkItem {
  id: string;
  label: string;
  href: string;
  note?: string;
}

export interface NavItemConfig {
  id: string;
  label: string;
  sectionId?: string;
  route?: string;
}

export const EXTERNAL_LINK_PROPS = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;

export const SITE_LINKS = {
  vivamos: {
    id: 'vivamos',
    label: 'Vivamos (Spanish)',
    href: 'https://share.google/7X4ZgxD34lAcbIH6r',
  },
  qhub: {
    id: 'qhub',
    label: 'Q-Hub',
    href: 'https://share.google/56sNOpiLxEN4BZWJR',
  },
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rayyan-rao-235907227/',
  },
  github: {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/rayyanrao',
  },
  email: {
    id: 'email',
    label: 'rayyanrao007@gmail.com',
    href: 'mailto:rayyanrao007@gmail.com',
  },
} as const;

export const NAV_ITEMS: readonly NavItemConfig[] = [
  { id: 'about', label: 'About', sectionId: 'about' },
  { id: 'projects', label: 'Projects', sectionId: 'projects' },
  { id: 'how-i-test', label: 'How I Test', sectionId: 'how-i-test' },
  { id: 'systems', label: 'Systems', sectionId: 'skills-qa-systems' },
  { id: 'resume', label: 'Resume', route: '/resume' },
];

export const PROJECT_LINKS: readonly ExternalLinkItem[] = [
  {
    ...SITE_LINKS.vivamos,
    note: 'Spanish learning platform · QA verification',
  },
  {
    ...SITE_LINKS.qhub,
    note: 'Enterprise platform · QA verification',
  },
];

export const PROFILE_SOCIAL_LINKS: readonly ExternalLinkItem[] = [
  SITE_LINKS.linkedin,
  SITE_LINKS.github,
];

export const CONTACT_INFO = {
  fullName: 'Muhammad Rayyan Rao',
  roleTitle: 'JR SQA Engineer',
  location: 'Lahore, Punjab, Pakistan',
  phone: '+92 321 5669959',
  phoneHref: 'tel:+923215669959',
  email: 'rayyanrao007@gmail.com',
  emailHref: SITE_LINKS.email.href,
} as const;
