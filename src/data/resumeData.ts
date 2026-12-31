import { CONTACT_INFO, SITE_LINKS, type ExternalLinkItem } from './links';

export interface ResumeExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  isCurrent: boolean;
  highlights: string[];
  projectLinks?: readonly ExternalLinkItem[];
}

export interface ResumeEducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface ResumeSkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface ResumeProjectItem {
  id: string;
  title: string;
  kind: string;
  detail: string;
  href?: string;
}

export interface ResumeExtraItem {
  id: string;
  organization: string;
  role: string;
  detail: string;
}

export const RESUME_DATA = {
  header: CONTACT_INFO,
  objective:
    'Detail-oriented Software Quality Assurance Engineer with hands-on experience designing manual test cases, building traceability matrices, and managing defect lifecycles across web and Android products. Focused on catching functional, state, and UI/UX defects before release while expanding into repeatable Playwright automation.',
  experience: [
    {
      id: 'xcatalyst',
      role: 'JR SQA Engineer',
      company: 'XCatalyst',
      period: 'May 2026 – Present',
      location: 'Lahore, Pakistan',
      isCurrent: true,
      highlights: [
        'Authored and executed 1,000+ manual test cases across Q-Hub, Vivamos, Pohonch Fintech App, LLM, and REGPRO.',
        'Built and maintained traceability matrices mapping requirements to executed test coverage and release verification.',
        'Performed Android stability and UI testing for Pohonch across core user journeys and edge states.',
        'Logged and tracked 200+ JIRA defects across functional, regression, sanity, and UI/UX testing cycles.',
      ],
      projectLinks: [SITE_LINKS.qhub, SITE_LINKS.vivamos],
    },
    {
      id: 'prodigy-infotech',
      role: 'Software Testing Intern',
      company: 'Prodigy Infotech',
      period: 'July 2025 – Aug 2025',
      location: 'Remote, India',
      isCurrent: false,
      highlights: [
        'Wrote structured Markdown test cases covering valid, invalid, and edge-case scenarios.',
        'Executed cross-browser and device compatibility checks to catch layout and behavior regressions.',
        'Developed automated login scripts to validate core authentication flows.',
      ],
    },
  ] satisfies readonly ResumeExperienceItem[],
  education: [
    {
      id: 'comsats',
      degree: 'B.S. Software Engineering',
      institution: 'COMSATS University',
      period: '2021–2025',
    },
    {
      id: 'gsc-lahore',
      degree: 'FSc Pre-Engineering',
      institution: 'Govt. Science College Lahore',
      period: '2018–2020',
    },
  ] satisfies readonly ResumeEducationItem[],
  skillGroups: [
    {
      id: 'testing',
      label: 'QA & Testing',
      items: ['Manual Testing', 'Functional Testing', 'Non-Functional Testing', 'STLC', 'Agile'],
    },
    {
      id: 'tools',
      label: 'Tools & Tracking',
      items: ['TestRail', 'JIRA', 'Postman', 'Playwright (MCP workflows)'],
    },
    {
      id: 'engineering',
      label: 'Languages & Data',
      items: ['SQL', 'C++', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 'soft',
      label: 'Soft Skills',
      items: [
        'Clear Defect Reporting',
        'Analytical Thinking',
        'Attention to Detail',
        'Cross-Team Collaboration',
        'Time Management',
      ],
    },
  ] satisfies readonly ResumeSkillGroup[],
  projectsAndLearning: [
    {
      id: 'resume-builder-fyp',
      title: 'Resume Builder FYP',
      kind: 'Final Year Project',
      detail: 'Structured web application enabling users to draft, organize, and export formatted resumes.',
    },
    {
      id: 'tic-tac-toe-java',
      title: 'Tic Tac Toe (Java)',
      kind: 'Desktop Game',
      detail: 'Java implementation covering turn state transitions, win/draw validation, and clean resets.',
    },
    {
      id: 'cara-ecommerce',
      title: 'CARA E-Commerce',
      kind: 'Web Storefront',
      detail: 'Responsive e-commerce front end exercising catalog browsing, layout fidelity, and user flows.',
    },
    {
      id: 'railway-management',
      title: 'Railway Management System',
      kind: 'Systems Project',
      detail: 'End-to-end record and booking workflow modeling schedules, validation, and data consistency.',
    },
    {
      id: 'playwright-mcp',
      title: 'Playwright UI & Functional Automation',
      kind: 'Self-Directed Learning',
      detail: 'Exploring repeatable UI and functional browser test automation via MCP workflows.',
    },
  ] satisfies readonly ResumeProjectItem[],
  extraCurricular: [
    {
      id: 'css-organizer',
      organization: 'Computer Science Society',
      role: 'Event Organizer',
      detail: 'Coordinated logistics, scheduling, and execution for student technical events.',
    },
    {
      id: 'media-photographer',
      organization: 'Media Society',
      role: 'Photographer',
      detail: 'Covered campus events and society activities with consistent visual documentation.',
    },
  ] satisfies readonly ResumeExtraItem[],
} as const;
