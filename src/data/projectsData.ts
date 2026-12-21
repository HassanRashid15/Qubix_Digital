export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  client: string;
  duration: string;
  year: string;
  technologies: string[];
  challenge: string;
  solution: string;
  results: string[];
  gallery: string[];
}

export const projects: Project[] = [
  {
    id: 'e-commerce-platform',
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description: 'A modern shopping experience with seamless checkout and inventory management.',
    image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=600&h=400&fit=crop',
    client: 'RetailMax Inc.',
    duration: '4 months',
    year: '2024',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
    challenge: 'The client needed a scalable e-commerce solution that could handle high traffic during peak seasons while maintaining a seamless user experience across all devices.',
    solution: 'We built a modern, headless e-commerce platform using React for the frontend and Node.js microservices for the backend. The system uses PostgreSQL for data persistence and integrates with Stripe for secure payments.',
    results: [
      '300% increase in conversion rate',
      '50% reduction in cart abandonment',
      '99.9% uptime during Black Friday',
      '2x faster page load times'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop'
    ]
  },
  {
    id: 'fintech-dashboard',
    title: 'FinTech Dashboard',
    category: 'UI/UX Design',
    description: 'Clean analytics interface for tracking financial metrics and investments.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    client: 'WealthTrack Pro',
    duration: '3 months',
    year: '2024',
    technologies: ['Figma', 'React', 'D3.js', 'TailwindCSS', 'TypeScript'],
    challenge: 'Financial data is complex and overwhelming. The client needed a dashboard that could present intricate investment data in a way that both novice and expert investors could understand.',
    solution: 'We designed and developed an intuitive dashboard with customizable widgets, real-time data visualization, and smart insights powered by AI. The interface adapts to user behavior to highlight the most relevant information.',
    results: [
      '85% user satisfaction score',
      '40% increase in daily active users',
      'Featured in FinTech Weekly',
      'Average session time increased by 3x'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=800&fit=crop'
    ]
  },
  {
    id: 'healthcare-app',
    title: 'Healthcare App',
    category: 'Web Development',
    description: 'Patient management system with appointment scheduling and telemedicine.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop',
    client: 'MediCare Solutions',
    duration: '6 months',
    year: '2023',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'WebRTC', 'HIPAA Compliant'],
    challenge: 'Healthcare providers needed a secure, HIPAA-compliant platform that could handle patient records, appointments, and telemedicine consultations while being easy enough for elderly patients to use.',
    solution: 'We created a comprehensive healthcare platform with end-to-end encryption, intuitive scheduling, and seamless video consultations. The app features large, accessible UI elements and voice-guided navigation.',
    results: [
      '10,000+ active patients',
      '95% reduction in no-shows',
      'HIPAA and GDPR compliant',
      '4.8 star rating on app stores'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1200&h=800&fit=crop'
    ]
  },
  {
    id: 'brand-identity',
    title: 'Brand Identity',
    category: 'Design Services',
    description: 'Complete visual identity for a sustainable fashion startup.',
    image: 'https://images.unsplash.com/photo-1634942536846-e9863ef4ce41?w=600&h=400&fit=crop',
    client: 'EcoStyle Fashion',
    duration: '2 months',
    year: '2024',
    technologies: ['Adobe Creative Suite', 'Figma', 'Brand Strategy', 'Motion Design'],
    challenge: 'A new sustainable fashion brand needed a complete visual identity that would communicate their eco-friendly values while appealing to fashion-conscious millennials and Gen Z consumers.',
    solution: 'We developed a comprehensive brand identity including logo, color palette, typography, packaging design, and brand guidelines. The design language uses organic shapes and earth tones while maintaining a modern, premium feel.',
    results: [
      'Brand recognition increased by 200%',
      'Social media following grew 5x',
      'Featured in Vogue Sustainability',
      'Won Design Award 2024'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1634942536846-e9863ef4ce41?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1493723843671-1d655e66ac1c?w=1200&h=800&fit=crop'
    ]
  },
  {
    id: 'ai-copilot',
    title: 'AI Code Copilot',
    category: 'AI Product',
    description: 'Intelligent coding assistant that understands your codebase and provides context-aware suggestions.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    client: 'Internal Product',
    duration: '8 months',
    year: '2024',
    technologies: ['GPT-4', 'Python', 'TypeScript', 'Vector Database', 'RAG'],
    challenge: 'Developers spend hours searching through codebases and documentation. Existing AI assistants lack context about project-specific code and patterns.',
    solution: 'We built an AI copilot that indexes entire codebases, understands project architecture, and provides context-aware suggestions. It learns from your code style, documentation, and team patterns to deliver highly relevant assistance.',
    results: [
      '40% reduction in development time',
      '60% fewer context-switching incidents',
      'Adopted by 500+ developers',
      '4.9/5 user satisfaction rating'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=800&fit=crop'
    ]
  },
  {
    id: 'smart-analytics',
    title: 'Smart Analytics Platform',
    category: 'AI Product',
    description: 'AI-powered business intelligence platform that automatically discovers insights and predicts trends.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    client: 'DataFlow Inc.',
    duration: '10 months',
    year: '2024',
    technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL', 'Apache Kafka'],
    challenge: 'Companies struggle to make sense of vast amounts of data. Traditional BI tools require manual query building and miss hidden patterns.',
    solution: 'We developed an AI analytics platform that automatically ingests data, identifies patterns, generates insights, and predicts future trends. The natural language interface allows anyone to ask questions and get instant answers.',
    results: [
      '80% faster insight discovery',
      '35% improvement in decision-making speed',
      'Processing 10M+ data points daily',
      'Reduced analyst workload by 50%'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&h=800&fit=crop'
    ]
  }
];
