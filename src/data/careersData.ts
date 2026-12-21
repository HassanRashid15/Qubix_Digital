import { LucideIcon } from 'lucide-react';

export interface JobPosition {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements?: string[];
  responsibilities?: string[];
  salary?: string;
}

export interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface CoreValue {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const jobPositions: JobPosition[] = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'Join our frontend team to build beautiful, performant user interfaces using React and TypeScript.',
    requirements: [
      '5+ years of experience with React and TypeScript',
      'Strong understanding of modern CSS and responsive design',
      'Experience with Next.js or similar frameworks',
      'Knowledge of state management libraries (Redux, Zustand, etc.)',
      'Excellent problem-solving and communication skills',
    ],
    responsibilities: [
      'Build and maintain high-quality frontend applications',
      'Collaborate with designers and backend developers',
      'Optimize application performance',
      'Mentor junior developers',
      'Participate in code reviews and architectural decisions',
    ],
    salary: '$120,000 - $160,000',
  },
  {
    id: 2,
    title: 'Backend Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'Design and implement scalable backend systems and APIs that power our applications.',
    requirements: [
      '5+ years of backend development experience',
      'Proficiency in Node.js, Python, or Go',
      'Experience with PostgreSQL, MongoDB, or similar databases',
      'Knowledge of RESTful API design and GraphQL',
      'Experience with cloud services (AWS, GCP, or Azure)',
    ],
    responsibilities: [
      'Design and implement scalable backend systems',
      'Build and maintain RESTful APIs and GraphQL endpoints',
      'Optimize database queries and performance',
      'Implement security best practices',
      'Collaborate with frontend teams on integration',
    ],
    salary: '$130,000 - $170,000',
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description: 'Create intuitive and visually stunning designs that delight users and solve real problems.',
    requirements: [
      '4+ years of UI/UX design experience',
      'Proficiency in Figma, Sketch, or Adobe XD',
      'Strong portfolio demonstrating design process',
      'Experience with design systems and component libraries',
      'Knowledge of accessibility standards (WCAG)',
    ],
    responsibilities: [
      'Create wireframes, mockups, and interactive prototypes',
      'Conduct user research and usability testing',
      'Develop and maintain design systems',
      'Collaborate with developers on implementation',
      'Present design decisions to stakeholders',
    ],
    salary: '$100,000 - $140,000',
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'Build and maintain our cloud infrastructure, CI/CD pipelines, and deployment processes.',
    requirements: [
      '4+ years of DevOps experience',
      'Experience with Docker, Kubernetes, and containerization',
      'Knowledge of CI/CD tools (GitHub Actions, GitLab CI, etc.)',
      'Experience with AWS, GCP, or Azure',
      'Strong scripting skills (Bash, Python, or Go)',
    ],
    responsibilities: [
      'Build and maintain cloud infrastructure',
      'Implement CI/CD pipelines',
      'Monitor system performance and reliability',
      'Automate deployment processes',
      'Ensure security and compliance',
    ],
    salary: '$125,000 - $165,000',
  },
  {
    id: 5,
    title: 'Project Manager',
    department: 'Operations',
    location: 'Hybrid',
    type: 'Full-time',
    description: 'Lead cross-functional teams to deliver exceptional projects on time and within budget.',
    requirements: [
      '5+ years of project management experience',
      'Experience with Agile methodologies',
      'Strong communication and leadership skills',
      'Proficiency in project management tools (Jira, Asana, etc.)',
      'PMP or similar certification preferred',
    ],
    responsibilities: [
      'Lead cross-functional project teams',
      'Plan and track project timelines and milestones',
      'Manage project budgets and resources',
      'Communicate progress to stakeholders',
      'Identify and mitigate project risks',
    ],
    salary: '$110,000 - $150,000',
  },
  {
    id: 6,
    title: 'Marketing Specialist',
    department: 'Marketing',
    location: 'Remote',
    type: 'Part-time',
    description: 'Drive our brand awareness and lead generation through creative marketing campaigns.',
    requirements: [
      '3+ years of marketing experience',
      'Experience with digital marketing channels',
      'Strong copywriting and content creation skills',
      'Knowledge of SEO and analytics tools',
      'Experience with marketing automation platforms',
    ],
    responsibilities: [
      'Develop and execute marketing campaigns',
      'Create content for various channels',
      'Analyze marketing metrics and optimize performance',
      'Manage social media presence',
      'Collaborate with sales on lead generation',
    ],
    salary: '$60,000 - $80,000',
  },
];

export const benefitsData: Omit<Benefit, 'icon'>[] = [
  {
    title: 'Remote-First',
    description: 'Work from anywhere in the world. We believe great work happens wherever you are.',
  },
  {
    title: 'Health & Wellness',
    description: 'Comprehensive health insurance and wellness programs to keep you at your best.',
  },
  {
    title: 'Learning Budget',
    description: 'Annual budget for courses, conferences, and books to fuel your professional growth.',
  },
  {
    title: 'Flexible Hours',
    description: 'We trust you to manage your time. Work when you\'re most productive.',
  },
  {
    title: 'Team Retreats',
    description: 'Annual company retreats to connect, collaborate, and celebrate together.',
  },
  {
    title: 'Equity Options',
    description: 'Share in our success with competitive equity packages for all team members.',
  },
];

export const coreValuesData: Omit<CoreValue, 'icon'>[] = [
  {
    title: 'Excellence',
    description: 'We strive for excellence in everything we do, pushing boundaries and setting new standards.',
  },
  {
    title: 'Innovation',
    description: 'We embrace creativity and innovation, constantly exploring new ideas and approaches.',
  },
  {
    title: 'Integrity',
    description: 'We operate with transparency and honesty, building trust through ethical practices.',
  },
  {
    title: 'Collaboration',
    description: 'We believe in the power of teamwork and diverse perspectives to achieve greatness.',
  },
  {
    title: 'Empathy',
    description: 'We understand and care for our users, team members, and community.',
  },
  {
    title: 'Growth',
    description: 'We continuously learn, adapt, and grow both individually and as an organization.',
  },
];
