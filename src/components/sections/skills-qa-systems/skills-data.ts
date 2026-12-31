export type SkillVisualId = 'terrain' | 'settle' | 'riffle' | 'loupe' | 'slow' | 'queue';

export interface SkillItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  scope: string;
  visual: SkillVisualId;
}

export const SKILLS_PHASE_ONE: readonly SkillItem[] = [
  {
    id: 'test-strategy-risk-triage',
    index: '01',
    tag: 'Risk & Scope',
    title: 'Test Strategy & Risk Triage',
    scope:
      'Map critical flows, dependencies, and likely failure seams into a focused verification plan before execution begins.',
    visual: 'terrain',
  },
  {
    id: 'state-edge-negative-testing',
    index: '02',
    tag: 'Coverage',
    title: 'State, Edge & Negative Testing',
    scope:
      'Probe invalid inputs, boundary conditions, transition guards, and clean session resets across user journeys.',
    visual: 'settle',
  },
  {
    id: 'functional-regression-verification',
    index: '03',
    tag: 'Execution',
    title: 'Functional & Regression Verification',
    scope:
      'Run structured smoke and regression passes across builds to catch regressions before release candidates ship.',
    visual: 'riffle',
  },
] as const;

export const SKILLS_PHASE_TWO: readonly SkillItem[] = [
  {
    id: 'api-data-integrity-checks',
    index: '04',
    tag: 'Inspection',
    title: 'API & Data Integrity Checks',
    scope:
      'Validate payloads, status contracts, schema mutations, and persisted records across client-server boundaries.',
    visual: 'loupe',
  },
  {
    id: 'release-gates-defect-triage',
    index: '05',
    tag: 'Gating',
    title: 'Release Gates & Defect Triage',
    scope:
      'Hold builds against clear smoke criteria and isolate root causes with clean, reproducible severity triage.',
    visual: 'slow',
  },
  {
    id: 'ci-environment-discipline',
    index: '06',
    tag: 'Discipline',
    title: 'CI & Environment Discipline',
    scope:
      'Keep automated checks deterministic across isolated staging queues, fixtures, and repeatable release pipelines.',
    visual: 'queue',
  },
] as const;

export const SKILLS_ALL: readonly SkillItem[] = [
  ...SKILLS_PHASE_ONE,
  ...SKILLS_PHASE_TWO,
] as const;
