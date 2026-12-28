export type ProjectStatus = 'live' | 'upcoming';

export interface ProjectItem {
  day: number;
  week: 1 | 2 | 3 | 4;
  title: string;
  folder: string;
  description: string;
  concepts: string[];
  status: ProjectStatus;
}

export const GITHUB_REPO = 'https://github.com/rishikeshsamant/frontend-forge-30';

export const PROJECTS: ProjectItem[] = [
  {
    day: 1,
    week: 1,
    title: 'Developer Profile & Link-in-Bio Card',
    folder: 'day-01',
    description: 'Responsive developer profile card with social links, tech badges, and one-click clipboard copy.',
    concepts: ['Semantic HTML', 'Flexbox', 'TS Props', 'Clipboard API'],
    status: 'live',
  },
  {
    day: 2,
    week: 1,
    title: 'Interactive Counter & Step-Size Controller',
    folder: 'day-02',
    description: 'Bounded counter with custom step increments, action history log, and instant reset.',
    concepts: ['useState', 'ChangeEvent', 'Immutability'],
    status: 'upcoming',
  },
  {
    day: 3,
    week: 1,
    title: 'Responsive Pricing Tier Grid',
    folder: 'day-03',
    description: 'Three-tier SaaS pricing comparison with a Monthly/Yearly 20% discount toggle.',
    concepts: ['CSS Grid', 'Union Types', '.map() Keys'],
    status: 'upcoming',
  },
  {
    day: 4,
    week: 1,
    title: 'Accordion FAQ & Live Search Filter',
    folder: 'day-04',
    description: 'Accessible FAQ accordion with real-time keyword filtering and single/multi-open modes.',
    concepts: ['ARIA Expanded', 'Controlled Inputs', '.filter()'],
    status: 'upcoming',
  },
  {
    day: 5,
    week: 1,
    title: 'Color Palette & WCAG Contrast Generator',
    folder: 'day-05',
    description: 'Generates 5-swatch palettes with lock toggles, HEX/RGB values, and contrast ratios.',
    concepts: ['CSS Variables', 'Tuples', 'Hex Math'],
    status: 'upcoming',
  },
  {
    day: 6,
    week: 1,
    title: 'Tip & Bill-Splitter Calculator',
    folder: 'day-06',
    description: 'Restaurant bill splitter with preset/custom tips, input validation, and per-person totals.',
    concepts: ['Form Semantics', 'Derived State', 'Intl.NumberFormat'],
    status: 'upcoming',
  },
  {
    day: 7,
    week: 1,
    title: 'Interactive Expense Tracker (Milestone)',
    folder: 'day-07',
    description: 'Personal expense tracker with category tags, balance summary cards, and filtering.',
    concepts: ['Lifting State', '.reduce()', 'crypto.randomUUID()'],
    status: 'upcoming',
  },
  // Add Days 8-30 here as you progress
];