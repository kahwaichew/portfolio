import type { SkillCategory } from '../types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai',
    title: 'AI & Agents',
    tags: ['LLM Integration', 'AI Agents', 'Function Calling', 'Prompt Engineering', 'Prompt Caching', 'Structured Outputs', 'Claude API', 'Claude Code']
  },
  {
    id: 'mobile',
    title: 'Mobile',
    tags: ['Flutter', 'Dart', 'PWA', 'Offline', 'Push Notifications', 'Deployment']
  },
  {
    id: 'frontend',
    title: 'Frontend',
    tags: ['ReactJS', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive Design', 'MapLibre']
  },
  {
    id: 'backend',
    title: 'Backend',
    tags: ['.NET Web API', 'Django', 'RESTful API', 'Google OAuth', 'Row-Level Security', 'Realtime', 'Background Jobs', 'Supabase', 'Inngest', 'Google Maps API']
  },
  {
    id: 'data-infra',
    title: 'Data & Infra',
    tags: ['MS SQL', 'MySQL', 'PostgreSQL', 'Firebase', 'Azure', 'Vercel', 'Git', 'CI/CD', 'GitHub Actions', 'Sentry']
  },
  {
    id: 'design-tools',
    title: 'Design & Tools',
    tags: ['Figma', 'Adobe XD', 'Jira', 'Trello', 'Unit Testing', 'UAT']
  }
];
