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
    status: 'live',
  },
  {
    day: 3,
    week: 1,
    title: 'Live Markdown & Character Counter',
    folder: 'day-03',
    description: 'Split-pane text editor with live word/character counts, reading time, and basic markdown preview.',
    concepts: ['Derived State', 'Regex Parsing', 'ChangeEvent'],
    status: 'live',
  },
  {
    day: 4,
    week: 1,
    title: 'Task Manager',
    folder: 'day-04',
    description: 'CRUD task tracker with priority levels, status filter tabs, live search, and derived stats.',
    concepts: ['Union Types', 'Immutable CRUD', '.filter()'],
    status: 'live',
  },
  {
    day: 5,
    week: 1,
    title: 'Filterable Tech Stack FAQ Accordion',
    folder: 'day-05',
    description:
      'Searchable FAQ list with single or multi-open accordion modes, category filter pills, and ARIA attributes.',
    concepts: ['ARIA Expanded', 'Derived State', '.filter()'],
    status: 'live',
  },
  {
    day: 6,
    week: 1,
    title: 'Dynamic Color Palette & Contrast Checker',
    folder: 'day-06',
    description:
      'Hex/RGB palette generator with lock toggles, WCAG contrast ratio badges, and one-click CSS variable export.',
    concepts: ['Color Math', 'Dynamic Inline Styles', 'Clipboard API'],
    status: 'live',
  },
  
];