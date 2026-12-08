export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  act: 'core' | 'foundry' | 'scale';
  category: string;
  summary: string;
  bullets: string[];
  metricLabel: string;
  metricValue: string;
}

export interface DeliveryStep {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface StoryChapter {
  id: string;
  act: string;
  title: string;
  timecode: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  { id: 'prologue', act: 'ACT 00', title: 'Genesis', timecode: '00:00' },
  { id: 'intelligence-core', act: 'ACT 01', title: 'Intelligence Core', timecode: '00:14' },
  { id: 'engineering-foundry', act: 'ACT 02', title: 'Engineering Foundry', timecode: '00:28' },
  { id: 'enterprise-scale', act: 'ACT 03', title: 'Full Spectrum', timecode: '00:42' },
  { id: 'delivery', act: 'ACT 04', title: 'How We Deliver', timecode: '00:52' },
  { id: 'finale', act: 'ACT 05', title: "What's Next", timecode: '01:00' },
];

export const SERVICES: ServiceItem[] = [
  // ACT I: THE INTELLIGENCE CORE (01 - 04)
  {
    id: 'ai-strategy',
    number: '01',
    title: 'AI Strategy, Consulting & Product Planning',
    shortTitle: 'AI Strategy & Consulting',
    act: 'core',
    category: 'Intelligence Core',
    summary:
      'Transforming ambition into an executable AI roadmap—aligning readiness, architecture, and feasibility before a single line of code is written.',
    bullets: [
      'AI strategy, opportunity assessment and implementation roadmaps',
      'AI readiness assessments, solution architecture and technical consulting',
      'AI product strategy, proof-of-concept development and feasibility planning',
      'Technology consulting, digital transformation and IT project management',
    ],
    metricLabel: 'Architecture Blueprint',
    metricValue: 'Roadmap → PoC',
  },
  {
    id: 'custom-ai-agents',
    number: '02',
    title: 'Custom AI Agents & Multi-Agent Systems',
    shortTitle: 'Multi-Agent Systems',
    act: 'core',
    category: 'Intelligence Core',
    summary:
      'Autonomous, orchestrated digital workforces that reason, route tasks, invoke enterprise tools, and collaborate with humans in the loop.',
    bullets: [
      'Custom AI agents for business operations and customer-facing workflows',
      'Autonomous and multi-agent systems for coordinated task execution',
      'Conversational AI, virtual assistants and intelligent chatbots',
      'Agent orchestration, tool integration, task routing and human-in-the-loop workflows',
    ],
    metricLabel: 'Execution Model',
    metricValue: 'Multi-Agent Mesh',
  },
  {
    id: 'ai-automation',
    number: '03',
    title: 'AI Automation & Business Process Automation',
    shortTitle: 'AI & Process Automation',
    act: 'core',
    category: 'Intelligence Core',
    summary:
      'Eliminating operational friction across CRM, ERP, helpdesk, and document pipelines with intelligent end-to-end automation.',
    bullets: [
      'Workflow automation across business applications, teams and data sources',
      'Enterprise process automation and intelligent document processing',
      'CRM, ERP, helpdesk and third-party system integrations',
      'Automated reporting, notifications, approvals and operational workflows',
    ],
    metricLabel: 'Workflow Fabric',
    metricValue: 'CRM · ERP · Docs',
  },
  {
    id: 'custom-llm-rag',
    number: '04',
    title: 'Custom LLM Development, RAG & Knowledge Systems',
    shortTitle: 'Custom LLM & RAG',
    act: 'core',
    category: 'Intelligence Core',
    summary:
      'Source-grounded enterprise intelligence built on private knowledge assistants, fine-tuned models, and high-precision retrieval.',
    bullets: [
      'Custom large language model (LLM) application development and fine-tuning',
      'Retrieval-Augmented Generation (RAG) solutions for enterprise knowledge',
      'Private knowledge assistants for policies, documents and internal data',
      'Enterprise search, document understanding and source-grounded question answering',
    ],
    metricLabel: 'Knowledge Grounding',
    metricValue: 'Private RAG Core',
  },

  // ACT II: THE ENGINEERING FOUNDRY (05 - 08)
  {
    id: 'ai-software-dev',
    number: '05',
    title: 'AI-Powered Software & Application Development',
    shortTitle: 'AI-Powered Software',
    act: 'foundry',
    category: 'Engineering Foundry',
    summary:
      'Full-lifecycle custom software, SaaS platforms, portals, and mobile apps engineered from UI/UX prototype to production scale.',
    bullets: [
      'Custom software and enterprise application development',
      'AI-powered web platforms, portals and business applications',
      'Mobile application development and API development',
      'Customer-facing AI features, internal tools and SaaS product development',
      'UI/UX design, prototyping, testing, deployment and ongoing enhancement',
    ],
    metricLabel: 'Delivery Scope',
    metricValue: 'Web · Mobile · SaaS',
  },
  {
    id: 'multimodal-ai',
    number: '06',
    title: 'Multimodal AI, Computer Vision & Predictive Intelligence',
    shortTitle: 'Multimodal & Vision AI',
    act: 'foundry',
    category: 'Engineering Foundry',
    summary:
      'Systems that see, hear, and anticipate—unifying computer vision, speech interfaces, and predictive machine learning.',
    bullets: [
      'Computer vision for image and video analysis',
      'Multimodal AI combining text, image, audio and video inputs',
      'Voice-enabled applications, speech interfaces and conversational systems',
      'Machine learning, predictive analytics and intelligent data analysis',
    ],
    metricLabel: 'Signal Modalities',
    metricValue: 'Vision · Voice · ML',
  },
  {
    id: 'enterprise-integration',
    number: '07',
    title: 'Enterprise AI Integration & Legacy Modernization',
    shortTitle: 'Legacy Modernization',
    act: 'foundry',
    category: 'Engineering Foundry',
    summary:
      'Bridging mission-critical legacy systems with modern AI orchestration, resilient data pipelines, and scalable APIs.',
    bullets: [
      'AI integration with existing enterprise software and databases',
      'Legacy application modernization and system interoperability',
      'Enterprise AI orchestration across departments and platforms',
      'Data pipelines, API integration and scalable system architecture',
    ],
    metricLabel: 'Interoperability',
    metricValue: 'Unified Pipelines',
  },
  {
    id: 'ai-security',
    number: '08',
    title: 'AI Security, Testing & Responsible AI',
    shortTitle: 'AI Security & Governance',
    act: 'foundry',
    category: 'Engineering Foundry',
    summary:
      'Hardening AI against prompt injection, data leakage, and model vulnerabilities through red-teaming and strict governance.',
    bullets: [
      'AI security reviews, vulnerability assessments and red-team testing',
      'LLM and AI application safety testing',
      'Prompt-injection, data-leakage and access-control risk assessments',
      'AI governance, privacy controls and responsible deployment guidance',
    ],
    metricLabel: 'Trust Posture',
    metricValue: 'Red-Team Verified',
  },

  // ACT III: ENTERPRISE SCALE & OPERATIONS (09 - 16)
  {
    id: 'private-ai-cloud',
    number: '09',
    title: 'Private AI Infrastructure, Cloud & Model Optimization',
    shortTitle: 'Private AI & Cloud',
    act: 'scale',
    category: 'Cloud & Dev',
    summary:
      'Dedicated private AI deployments, cloud architecture, and latency/cost optimization built for continuous reliability.',
    bullets: [
      'Private AI deployment and infrastructure planning',
      'Cloud architecture, deployment and infrastructure management',
      'Model optimization for performance, latency and operating cost',
      'AI hosting, monitoring, scaling, maintenance and technical support',
    ],
    metricLabel: 'Infrastructure',
    metricValue: 'Private Cloud',
  },
  {
    id: 'web-mobile-dev',
    number: '10',
    title: 'Website, Web Application & Mobile Development',
    shortTitle: 'Web & Mobile Apps',
    act: 'scale',
    category: 'Cloud & Dev',
    summary:
      'High-converting corporate sites, e-commerce experiences, customer portals, and native Android & iOS applications.',
    bullets: [
      'Corporate websites, landing pages and e-commerce websites',
      'Custom web applications, dashboards and customer portals',
      'Android and iOS mobile application development',
      'Responsive design, UI/UX, website maintenance and performance optimization',
    ],
    metricLabel: 'Platforms',
    metricValue: 'Web · iOS · Android',
  },
  {
    id: 'digital-marketing',
    number: '11',
    title: 'Digital Marketing, SEO & GEO',
    shortTitle: 'Digital Marketing & GEO',
    act: 'scale',
    category: 'Growth & CX',
    summary:
      'Next-generation visibility across classic search engines and AI-powered answer engines (GEO), paired with paid acquisition.',
    bullets: [
      'Search Engine Optimization (SEO) and technical SEO',
      'Generative Engine Optimization (GEO) for visibility across AI-powered search and answer experiences',
      'Social media strategy, management and content support',
      'Google Ads, Meta Ads, campaign management and conversion optimization',
      'Lead generation, landing pages, analytics and online brand development',
    ],
    metricLabel: 'Search Era',
    metricValue: 'SEO + AI GEO',
  },
  {
    id: 'bpo-ites',
    number: '12',
    title: 'BPO, ITES & Customer Experience Operations',
    shortTitle: 'BPO & CX Operations',
    act: 'scale',
    category: 'Growth & CX',
    summary:
      'Omnichannel customer support, back-office precision, and workflow-driven service desk operations.',
    bullets: [
      'Inbound and outbound customer support',
      'Voice, email and chat support operations',
      'Data entry, data processing and document management',
      'Back-office operations, CRM updates and administrative support',
      'Workflow-based operational support and service desk assistance',
    ],
    metricLabel: 'Operations',
    metricValue: '24/7 Omnichannel',
  },
  {
    id: 'it-staffing',
    number: '13',
    title: 'IT Staffing, Recruitment & Workforce Augmentation',
    shortTitle: 'IT Staffing & Talent',
    act: 'scale',
    category: 'Growth & CX',
    summary:
      'Scaling your engineering and operational capacity with vetted technical talent, contract staffing, and dedicated teams.',
    bullets: [
      'Technical and non-technical recruitment support',
      'Contract staffing and dedicated resource hiring',
      'IT staff augmentation and project-based team extensions',
      'Talent sourcing, screening and recruitment process support',
    ],
    metricLabel: 'Talent Model',
    metricValue: 'Dedicated Teams',
  },
  {
    id: 'it-infrastructure',
    number: '14',
    title: 'IT Infrastructure, Integration & Technical Support',
    shortTitle: 'IT Infra & Support',
    act: 'scale',
    category: 'Infra & Security',
    summary:
      'Rock-solid network, endpoint, cloud migration, and IT helpdesk foundations that keep enterprises running without interruption.',
    bullets: [
      'IT infrastructure planning, setup and management',
      'Cloud migration and cloud solution implementation',
      'Network, system and endpoint support',
      'Software deployment, system integration and ongoing maintenance',
      'IT helpdesk and technical troubleshooting',
    ],
    metricLabel: 'Reliability',
    metricValue: 'End-to-End Infra',
  },
  {
    id: 'cybersecurity',
    number: '15',
    title: 'Cybersecurity, Privacy & Compliance Support',
    shortTitle: 'Cybersecurity & Privacy',
    act: 'scale',
    category: 'Infra & Security',
    summary:
      'Proactive security audits, vulnerability remediation, access hardening, and compliance readiness for regulated industries.',
    bullets: [
      'Cybersecurity assessments and security audits',
      'Vulnerability identification and remediation guidance',
      'Data protection, access management and security hardening',
      'Compliance readiness support for applicable standards and regulations',
    ],
    metricLabel: 'Defense',
    metricValue: 'Zero-Trust Ready',
  },
  {
    id: 'business-trade-support',
    number: '16',
    title: 'Business Process & Trade Support',
    shortTitle: 'Business & Trade Support',
    act: 'scale',
    category: 'Infra & Security',
    summary:
      'Structured operational coordination, export/import documentation, and records management for global business teams.',
    bullets: [
      'Business process coordination and operational assistance',
      'Export and import documentation support',
      'Data, document and records management',
      'Administrative and process support for business teams',
    ],
    metricLabel: 'Global Ops',
    metricValue: 'Trade & Records',
  },
];

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description:
      'Understand business goals, current systems, users and operational challenges.',
    deliverables: ['Opportunity Audit', 'System Mapping', 'Feasibility Brief'],
  },
  {
    number: '02',
    title: 'DESIGN',
    description:
      'Define the solution, architecture, delivery plan, scope and success measures.',
    deliverables: ['Solution Architecture', 'UI/UX Blueprint', 'Success KPIs'],
  },
  {
    number: '03',
    title: 'BUILD',
    description:
      'Develop, integrate, test and refine the solution with the right people and technologies.',
    deliverables: ['Agile Engineering', 'AI & API Integration', 'Red-Team QA'],
  },
  {
    number: '04',
    title: 'DEPLOY & IMPROVE',
    description:
      'Launch, monitor, support and continuously optimize for performance and business value.',
    deliverables: ['Production Launch', 'Telemetry & Scaling', 'Continuous ROI'],
  },
];

export const INDUSTRIES = [
  'Technology Companies',
  'Professional Services',
  'Healthcare',
  'Recruitment',
  'Manufacturing',
  'Logistics',
  'Retail',
  'Education',
  'Enterprise Operations',
  'Global Trade',
];
