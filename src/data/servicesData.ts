import { LucideIcon } from 'lucide-react';

export type TechItem = { src: string; alt: string };
export type TechTabs = Record<string, TechItem[]>;
export type FAQ = { q: string; a: string };
export type SubService = { Icon: LucideIcon; title: string; description: string };
export type WhyChooseUsItem = { Icon: LucideIcon; title: string; description: string };

export interface Service {
  title: string;
  tagline: string;
  description: string;
  gradient: string;
  Icon: LucideIcon;
  whyChooseUs: WhyChooseUsItem[];
  subServices: SubService[];
  techTabs: TechTabs;
  features: string[];
  faqs: FAQ[];
}

export const servicesData: Record<string, Service> = {
  'web-development': {
    title: 'Web Development',
    tagline: 'Build Powerful Web Experiences',
    description: 'From landing pages to enterprise platforms, we leverage cutting-edge technologies to deliver fast, scalable, and secure web solutions that drive real business results.',
    gradient: 'from-orange-500 to-red-500',
    Icon: null as any, // Will be set by importing the icon
    whyChooseUs: [
      { Icon: null as any, title: 'Performance Obsessed', description: 'Every site scores 95+ on Lighthouse. We optimise every byte — images, bundles, and fonts — for blazing-fast load times.' },
      { Icon: null as any, title: 'Battle-Tested Security', description: 'OWASP standards baked in from day one. Auth, CSP headers, rate limiting, and secure APIs are defaults, not afterthoughts.' },
      { Icon: null as any, title: 'Modern Architecture', description: 'Server components, edge rendering, and smart caching strategies that scale from 100 to 10 million users without costly rewrites.' },
      { Icon: null as any, title: 'Ongoing Partnership', description: "We don't disappear after launch. SLA-backed support, uptime monitoring, and continuous improvements as your product grows." },
    ],
    subServices: [
      { Icon: null as any, title: 'Custom Websites', description: 'Bespoke websites tailored to your brand and business objectives.' },
      { Icon: null as any, title: 'E-Commerce', description: 'Full-featured online stores with secure payments and inventory management.' },
      { Icon: null as any, title: 'Web Applications', description: 'Complex web apps with modern frameworks and real-time functionality.' },
      { Icon: null as any, title: 'API Development', description: 'Robust backend systems and seamless third-party integrations.' },
    ],
    techTabs: {
      Frontend: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', alt: 'React' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', alt: 'Next.js' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', alt: 'TypeScript' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', alt: 'Tailwind CSS' },
      ],
      Backend: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', alt: 'Node.js' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg', alt: 'GraphQL' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', alt: 'FastAPI' },
      ],
      Database: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', alt: 'PostgreSQL' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', alt: 'MongoDB' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', alt: 'Redis' },
      ],
      DevOps: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', alt: 'Docker' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg', alt: 'AWS' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg', alt: 'Vercel' },
      ],
    },
    features: ['Performance optimised', 'SEO-friendly architecture', 'Mobile-first approach', 'Secure & scalable'],
    faqs: [
      { q: 'What technologies do you use for web development?', a: 'We primarily work with React, Next.js, TypeScript, and Node.js on the frontend and backend. For databases we use PostgreSQL, MongoDB, or Redis depending on the use case. We also work with whatever stack your team already uses — we adapt to your environment.' },
      { q: 'How long does a typical web project take?', a: 'A standard marketing website typically takes 4–6 weeks. A full web application ranges from 8–16 weeks depending on complexity. We provide a detailed timeline after our discovery call so you always know what to expect.' },
      { q: 'Do you provide support after launch?', a: 'Absolutely. We offer SLA-backed maintenance plans that include uptime monitoring, bug fixes, performance optimisation, and regular dependency updates. Most clients keep us on a monthly retainer after launch.' },
      { q: 'Can you work with our existing codebase?', a: "Yes — we do this regularly. We'll audit your current codebase, identify any technical debt or risks, and propose a plan to add new features or modernise the stack without disrupting what already works." },
      { q: 'Do you build mobile apps too?', a: 'We specialise in web but we do build Progressive Web Apps (PWAs) and cross-platform apps with React Native and Expo. If you need a native iOS/Android app, we can scope that out separately.' },
    ],
  },

  'design-services': {
    title: 'Design Services',
    tagline: 'Design That Captivates & Converts',
    description: 'Great design is more than aesthetics — it creates meaningful connections with your users. We blend creativity with strategy to deliver experiences that engage, delight, and convert.',
    gradient: 'from-orange-500 to-red-500',
    Icon: null as any,
    whyChooseUs: [
      { Icon: null as any, title: 'User-Centred Process', description: 'Every decision is grounded in real user research, not assumptions. We test early, learn fast, and iterate until the experience feels effortless.' },
      { Icon: null as any, title: 'Accessibility First', description: 'WCAG 2.1 AA compliance built in from the start. Beautiful designs that work for everyone, on every device.' },
      { Icon: null as any, title: 'Rapid Prototyping', description: 'High-fidelity interactive prototypes in days, not weeks — so you can validate ideas before a line of code is written.' },
      { Icon: null as any, title: 'Scalable Design Systems', description: 'We build component libraries that let your team ship new features 10× faster while keeping the brand perfectly consistent.' },
    ],
    subServices: [
      { Icon: null as any, title: 'UI/UX Design', description: 'User-centred interfaces that are both beautiful and intuitive.' },
      { Icon: null as any, title: 'Prototyping', description: 'Interactive prototypes to validate ideas before development begins.' },
      { Icon: null as any, title: 'Design Systems', description: 'Scalable component libraries for consistent brand experiences.' },
      { Icon: null as any, title: 'Brand Identity', description: 'Complete visual identity including logos, colours, and guidelines.' },
    ],
    techTabs: {
      'Design Tools': [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', alt: 'Figma' },
        { src: 'https://cdn.simpleicons.org/framer/0055FF', alt: 'Framer' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg', alt: 'Illustrator' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg', alt: 'Photoshop' },
      ],
      Prototyping: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', alt: 'Figma Prototypes' },
        { src: 'https://cdn.simpleicons.org/framer/0055FF', alt: 'Framer Motion' },
      ],
      Frontend: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', alt: 'React' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', alt: 'Tailwind CSS' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg', alt: 'Storybook' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', alt: 'TypeScript' },
      ],
    },
    features: ['User research & testing', 'Accessibility-first design', 'Consistent brand experience', 'Data-driven decisions'],
    faqs: [
      { q: 'What does your design process look like?', a: "We start with a discovery workshop to understand your users and business goals. From there we move through wireframes, high-fidelity mockups, and interactive prototypes — with feedback checkpoints at each stage so you're never surprised." },
      { q: 'How many revision rounds are included?', a: 'Every project includes 3 rounds of revisions per deliverable. In practice, we rarely need all three because our structured feedback process catches issues early. Additional rounds can be added if needed.' },
      { q: 'Do you deliver design files we can hand to our own developers?', a: 'Yes. You receive fully organised Figma files with components, auto-layout, tokens, and developer handoff specs. Our designs are built to be implemented, not just to look pretty in a presentation.' },
      { q: 'Can you work with our existing brand guidelines?', a: 'Absolutely. We adapt our work to fit within your existing brand system. If your guidelines are outdated or incomplete, we can also extend them as part of the engagement.' },
      { q: 'Do you do user research and testing?', a: 'Yes — user research and usability testing are core to our process, not optional extras. We conduct user interviews, create personas, and run moderated usability tests at key milestones.' },
    ],
  },

  'ai-development': {
    title: 'AI Development',
    tagline: 'Intelligent Products, Real Business Value',
    description: 'We build AI-powered products that go beyond demos. Production-ready LLM applications, intelligent automation, and custom ML solutions that solve real problems at scale.',
    gradient: 'from-emerald-500 to-cyan-600',
    Icon: null as any,
    whyChooseUs: [
      { Icon: null as any, title: 'Production-Ready AI', description: "We don't just prototype. We ship AI features with proper evals, graceful fallbacks, and observability so they work reliably — every time." },
      { Icon: null as any, title: 'Responsible & Private', description: 'Privacy-first design, data minimisation, and bias testing baked in. AI your users can trust and your legal team can approve.' },
      { Icon: null as any, title: 'Fast Integration', description: 'Add AI capabilities to your existing product in weeks — not months. We meet you where your stack is and build from there.' },
      { Icon: null as any, title: 'Measurable ROI', description: 'Every AI feature is tied to a business metric. We instrument, measure, and optimise until you see real, quantifiable results.' },
    ],
    subServices: [
      { Icon: null as any, title: 'LLM Applications', description: 'Custom chatbots, copilots, and AI assistants powered by GPT-4, Claude, and Gemini.' },
      { Icon: null as any, title: 'AI Automation', description: 'Intelligent workflows that eliminate repetitive tasks and accelerate operations.' },
      { Icon: null as any, title: 'Custom ML Models', description: 'Trained, fine-tuned, and deployed models tailored to your specific domain and data.' },
      { Icon: null as any, title: 'AI Analytics', description: 'ML-powered data pipelines that turn raw information into actionable business intelligence.' },
    ],
    techTabs: {
      'ML / AI': [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', alt: 'Python' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg', alt: 'PyTorch' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg', alt: 'TensorFlow' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg', alt: 'Scikit-learn' },
      ],
      Backend: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', alt: 'FastAPI' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', alt: 'Python' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', alt: 'Node.js' },
      ],
      Infrastructure: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', alt: 'Docker' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg', alt: 'AWS' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', alt: 'Kubernetes' },
      ],
      Data: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', alt: 'PostgreSQL' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', alt: 'Redis' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', alt: 'MongoDB' },
      ],
    },
    features: ['Production-ready reliability', 'Privacy & security first', 'Model evaluation & monitoring', 'Scalable ML infrastructure'],
    faqs: [
      { q: 'Which AI models do you work with?', a: 'We work with all major LLMs — OpenAI GPT-4/o, Anthropic Claude, Google Gemini, and Meta Llama. We help you pick the right model for your use case based on cost, speed, accuracy, and data-privacy requirements.' },
      { q: 'Is our data safe when building AI features?', a: 'Yes. We design AI systems with data minimisation in mind. We can configure models to run without logging your data, set up self-hosted inference for sensitive use cases, and implement role-based access controls on all AI endpoints.' },
      { q: 'How long does it take to build an AI feature?', a: 'Simple AI features (e.g. a chatbot or text summariser) typically take 2–4 weeks from kickoff to production. More complex systems like multi-agent pipelines or custom fine-tuned models take 8–16 weeks.' },
      { q: 'What happens if the AI makes mistakes or hallucinates?', a: 'We build evaluation pipelines, guardrails, and fallback mechanisms into every AI system we ship. We monitor output quality in production and set up alerts so issues are caught and fixed before users are significantly impacted.' },
      { q: 'Do we need to share our proprietary data with AI providers?', a: 'Not necessarily. Depending on your requirements, we can use local/self-hosted models, configure API providers not to train on your data, or use retrieval-augmented generation (RAG) that keeps your data on your own infrastructure.' },
    ],
  },

  'ai-integration': {
    title: 'AI Integration',
    tagline: 'Seamlessly Embed AI Into Your Existing Product',
    description: 'You don\'t need to rebuild your product to use AI. We plug powerful AI capabilities — chat, search, recommendations, summarisation — directly into your existing stack in weeks.',
    gradient: 'from-violet-500 to-purple-600',
    Icon: null as any,
    whyChooseUs: [
      { Icon: null as any, title: 'Zero Stack Disruption', description: 'We integrate AI into what you already have — no rewrites, no migrations. Your team keeps shipping while AI gets added on top.' },
      { Icon: null as any, title: 'Ship in Weeks', description: 'Most AI integrations go from kickoff to production in 2–6 weeks. We move fast without cutting corners on reliability.' },
      { Icon: null as any, title: 'Any API, Any Model', description: 'We connect OpenAI, Anthropic, Gemini, Hugging Face, or your own self-hosted model to your product, CRM, database, or internal tools.' },
      { Icon: null as any, title: 'Instrumented from Day One', description: 'Every integration is wired with logging, latency tracking, and quality metrics so you can see exactly what AI is doing and measure its impact.' },
    ],
    subServices: [
      { Icon: null as any, title: 'AI Chat & Copilots', description: 'Embed smart chat assistants or inline copilots into your existing product UI.' },
      { Icon: null as any, title: 'Workflow Automation', description: 'Connect AI to your internal workflows, CRMs, and data pipelines to automate decision-making.' },
      { Icon: null as any, title: 'Semantic Search', description: 'Replace keyword search with vector-powered semantic search that actually understands intent.' },
      { Icon: null as any, title: 'API & Webhook AI', description: 'Trigger AI actions from your existing APIs and webhooks with zero frontend changes required.' },
    ],
    techTabs: {
      'AI & LLMs': [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', alt: 'Python' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', alt: 'FastAPI' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', alt: 'Node.js' },
      ],
      Integrations: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', alt: 'PostgreSQL' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', alt: 'MongoDB' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', alt: 'Redis' },
      ],
      DevOps: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', alt: 'Docker' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg', alt: 'AWS' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', alt: 'Kubernetes' },
      ],
    },
    features: ['No stack rewrites needed', 'Ships in 2–6 weeks', 'Any model, any API', 'Full observability'],
    faqs: [
      { q: 'Do we need to rebuild our product to integrate AI?', a: 'No — that\'s exactly what AI integration avoids. We add AI capabilities on top of your existing product via APIs, SDKs, and webhooks. Your core product stays untouched.' },
      { q: 'Which AI providers can you connect to our product?', a: 'We connect any major provider — OpenAI, Anthropic, Google Gemini, Cohere, Mistral, Hugging Face, and self-hosted models. We also work with AI-powered SaaS tools like Pinecone, Weaviate, and LangChain.' },
      { q: 'How do you handle API rate limits and downtime from AI providers?', a: 'We build fallback chains, retry logic, and circuit breakers into every integration. If your primary AI provider goes down, the integration gracefully degrades without taking your product down with it.' },
      { q: 'Can AI access our private databases and internal data?', a: 'Yes, securely. We build RAG (Retrieval-Augmented Generation) pipelines that let AI query your internal data in real time — without sending raw data to external providers. Everything is scoped with role-based access controls.' },
      { q: 'What\'s the minimum we need to provide to get started?', a: 'Just access to your existing API or codebase, and a clear picture of what AI should do for your users. We handle the rest — model selection, prompt engineering, integration, testing, and deployment.' },
    ],
  },

  'branding': {
    title: 'Branding',
    tagline: 'Build a Brand That Stands Out',
    description: 'Your brand is more than a logo — it\'s the story you tell, the emotions you evoke, and the promise you make. We craft comprehensive brand identities that resonate with your audience and drive business growth.',
    gradient: 'from-orange-500 to-red-600',
    Icon: null as any,
    whyChooseUs: [
      { Icon: null as any, title: 'Strategic Approach', description: 'We start with deep research into your market, competitors, and audience to build a brand strategy that positions you for success.' },
      { Icon: null as any, title: 'Memorable Design', description: 'Our designers create distinctive visual identities that capture attention and leave lasting impressions.' },
      { Icon: null as any, title: 'Consistent Execution', description: 'We build comprehensive brand guidelines and design systems to ensure consistency across all touchpoints.' },
      { Icon: null as any, title: 'Measurable Impact', description: 'We track brand performance and optimize to ensure your branding delivers real business results.' },
    ],
    subServices: [
      { Icon: null as any, title: 'Brand Strategy', description: 'Comprehensive brand positioning, messaging, and competitive analysis.' },
      { Icon: null as any, title: 'Logo Design', description: 'Custom logo design that captures your essence and stands the test of time.' },
      { Icon: null as any, title: 'Visual Identity', description: 'Complete visual system including colors, typography, and graphic elements.' },
      { Icon: null as any, title: 'Brand Guidelines', description: 'Detailed documentation to ensure consistent brand application.' },
    ],
    techTabs: {
      'Design Tools': [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', alt: 'Figma' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg', alt: 'Illustrator' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg', alt: 'Photoshop' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-plain.svg', alt: 'After Effects' },
      ],
      Branding: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', alt: 'Figma' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sketch/sketch-original.svg', alt: 'Sketch' },
      ],
    },
    features: ['Strategic brand positioning', 'Memorable visual identity', 'Comprehensive guidelines', 'Consistent execution'],
    faqs: [
      { q: 'What\'s included in a branding project?', a: 'Our branding projects typically include brand strategy, logo design, visual identity system, brand guidelines, and sometimes additional assets like social media templates or presentation templates. We customize the scope based on your needs.' },
      { q: 'How long does a branding project take?', a: 'A complete branding project typically takes 6-10 weeks. This includes research, strategy development, design iterations, and final deliverables. We provide a detailed timeline during the planning phase.' },
      { q: 'Do you work with existing brands?', a: 'Yes, we frequently work with established brands that need refreshes or rebrands. We can evolve your existing brand while maintaining brand equity, or completely reimagine it for a new direction.' },
      { q: 'What deliverables do I receive?', a: 'You receive all design files in multiple formats (AI, EPS, PNG, SVG), brand guidelines documentation, color and typography specifications, and any additional assets agreed upon in the scope.' },
      { q: 'Can you help with brand naming?', a: 'Yes, brand naming is often part of our brand strategy work. We conduct research, generate name options, test for availability and cultural appropriateness, and help you select the perfect name for your brand.' },
    ],
  },

  'consulting': {
    title: 'Consulting',
    tagline: 'Expert Guidance for Digital Success',
    description: 'Navigate the complex digital landscape with confidence. Our consulting services provide strategic insights, technical expertise, and practical guidance to help you make informed decisions and achieve your business objectives.',
    gradient: 'from-teal-500 to-emerald-600',
    Icon: null as any,
    whyChooseUs: [
      { Icon: null as any, title: 'Deep Expertise', description: 'Our consultants bring years of experience across industries and technologies to every engagement.' },
      { Icon: null as any, title: 'Data-Driven Insights', description: 'We base our recommendations on thorough analysis and data, not gut feelings or trends.' },
      { Icon: null as any, title: 'Practical Solutions', description: 'We don\'t just advise — we help you implement. Our recommendations are actionable and realistic.' },
      { Icon: null as any, title: 'Long-Term Partnership', description: 'We build relationships, not just deliverables. We\'re invested in your ongoing success.' },
    ],
    subServices: [
      { Icon: null as any, title: 'Digital Strategy', description: 'Comprehensive digital roadmaps aligned with your business goals.' },
      { Icon: null as any, title: 'Technical Consulting', description: 'Architecture reviews, tech stack selection, and implementation guidance.' },
      { Icon: null as any, title: 'Product Strategy', description: 'Product discovery, feature prioritization, and go-to-market planning.' },
      { Icon: null as any, title: 'Process Optimization', description: 'Workflow analysis, team structure recommendations, and efficiency improvements.' },
    ],
    techTabs: {
      Analysis: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', alt: 'Python' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg', alt: 'R' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tableau/tableau-original.svg', alt: 'Tableau' },
      ],
      Strategy: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg', alt: 'Jira' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/confluence/confluence-original.svg', alt: 'Confluence' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/miro/miro-original.svg', alt: 'Miro' },
      ],
    },
    features: ['Strategic guidance', 'Technical expertise', 'Data-driven decisions', 'Actionable recommendations'],
    faqs: [
      { q: 'What types of consulting do you offer?', a: 'We offer digital strategy consulting, technical consulting, product strategy, and process optimization. We can help with specific challenges or provide ongoing advisory support.' },
      { q: 'How does a consulting engagement work?', a: 'We start with a discovery phase to understand your challenges and goals. Then we conduct analysis, develop recommendations, and help you implement solutions. Engagements can range from a few weeks to several months.' },
      { q: 'Can you help with team structure and hiring?', a: 'Yes, we can advise on optimal team structures, role definitions, and hiring strategies. We can also help with technical interviews and candidate evaluation.' },
      { q: 'Do you provide ongoing advisory support?', a: 'Yes, we offer retainer-based advisory services for ongoing guidance. This can include regular check-ins, strategic planning sessions, and on-demand consultation.' },
      { q: 'What industries do you consult for?', a: 'We have experience across technology, e-commerce, healthcare, finance, education, and more. Our diverse background allows us to bring cross-industry insights to every engagement.' },
    ],
  },
};
