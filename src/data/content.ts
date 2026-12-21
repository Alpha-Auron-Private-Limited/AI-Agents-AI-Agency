export const CONTACT = {
  brand: 'ALPHA AURON ACADEMY',
  parent: 'Alpha Auron Private Limited',
  tagline: 'Intelligence in Every Innovation',
  phoneDisplay: '+91 6303059843',
  phoneRaw: '916303059843',
  tel: 'tel:+916303059843',
  email: 'contact@alphaauron.com',
  website: 'https://alphaauron.com',
  whatsapp: 'https://wa.me/916303059843',
  maps: 'https://www.google.com/maps/search/?api=1&query=28-39%2F6%2C+First+Floor%2C+Punganur%2C+28th+Block%2C+Kothaindlu%2C+Madanapalli+Road%2C+Chittoor+District%2C+Andhra+Pradesh+517247',
  address: [
    '28-39/6, First Floor,',
    'Punganur, 28th Block, Kothaindlu,',
    'Madanapalli Road,',
    'Chittoor District,',
    'Andhra Pradesh – 517247, India',
  ],
  deadlineISO: '2026-12-30T23:59:59+05:30',
  batch: '1 January – 28 January 2027',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Programme', href: '#programme' },
  { label: 'Packages', href: '#packages' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const TECH_STACK = [
  'n8n', 'OpenAI', 'Google Gemini', 'WhatsApp Business API', 'Google Sheets',
  'Google Drive', 'Gmail', 'Telegram', 'HTTP APIs', 'Webhooks', 'Claude', 'Google Forms',
];

export const HIGHLIGHTS = [
  '4 Weeks', '28 Days', 'n8n-Centric Training', 'No-Code First',
  'Practical Projects', 'Working AI Agents', 'Business Automation', 'AI Agency Development',
];

export const WHY_STANDS_OUT = [
  {
    n: '01',
    title: 'n8n-Centric Learning',
    body: 'The same visual automation platform is used from the first lesson to the final capstone project.',
  },
  {
    n: '02',
    title: 'No-Code First',
    body: 'Core projects require no traditional programming. Students learn visual API configuration, JSON mapping, credentials and webhooks.',
  },
  {
    n: '03',
    title: 'Progressive Learning',
    body: 'Starter → Professional → Agency Mastery.',
  },
  {
    n: '04',
    title: 'Real Working Agents',
    body: 'Students build practical AI automations instead of only learning theoretical concepts.',
  },
  {
    n: '05',
    title: 'Business-Focused Learning',
    body: 'Advanced packages include client proposals, pricing, portfolios, service packaging and AI agency business models.',
  },
  {
    n: '06',
    title: 'Practical Assessment',
    body: 'Projects, demonstrations and implementation exercises form the foundation of evaluation.',
  },
];

export type Package = {
  id: string;
  number: string;
  name: string;
  regularPrice: string;
  headline: string;
  audience: string;
  modules: string;
  benefits: string[];
  projects: string[];
  accent: 'purple' | 'blue' | 'cyan';
  featured?: boolean;
};

export const PACKAGES: Package[] = [
  {
    id: 'starter',
    number: 'PACKAGE 01',
    name: 'AI AUTOMATION STARTER',
    regularPrice: '₹7,999',
    headline: 'AI Fundamentals, Prompt Engineering, n8n Basics & First AI Agents.',
    audience: 'Designed for beginners and professionals who want to understand AI and start building practical automations.',
    modules: 'Includes Modules 1–4.',
    benefits: [
      'Four-week guided training.',
      'Hands-on n8n practical sessions.',
      'Prompt template library.',
      'Practical assignments and feedback.',
      'Basic AI agent project portfolio.',
      'Learning materials and resources.',
      'Course completion certificate, subject to requirements.',
    ],
    projects: ['AI Content Assistant.', 'Basic AI Chatbot.', 'Automated Email Workflow.'],
    accent: 'purple',
  },
  {
    id: 'professional',
    number: 'PACKAGE 02',
    name: 'AI AGENT PROFESSIONAL',
    regularPrice: '₹14,999',
    headline: 'Advanced n8n Agents, Integrations & Business Process Automation.',
    audience: 'Designed for learners who want to create advanced AI agents and automate real business operations.',
    modules: 'Includes the complete Starter curriculum plus Modules 5–8.',
    benefits: [
      'Everything in AI Automation Starter.',
      'Advanced n8n agent development.',
      'Full application integration training.',
      'Multiple business automation projects.',
      'Trainer-guided implementation sessions.',
      'Practical project evaluations.',
      'Individual project feedback.',
      'Course completion certificate, subject to requirements.',
    ],
    projects: [
      'AI Customer Support System.',
      'AI Lead Generation & Follow-Up System.',
      'AI Appointment Booking System.',
      'AI CRM Automation System.',
      'AI Email Management Agent.',
    ],
    accent: 'blue',
  },
  {
    id: 'agency',
    number: 'PACKAGE 03',
    name: 'AI AGENCY MASTERY',
    regularPrice: '₹19,999',
    headline: 'Multi-Agent Systems, Knowledge AI, End-to-End Automation & Agency Business.',
    audience: 'Designed for learners who want to build advanced automation systems and understand how to develop an AI automation agency.',
    modules: 'Includes the complete Professional curriculum plus Modules 9–13.',
    benefits: [
      'Everything in AI Agent Professional.',
      'Advanced multi-agent development.',
      'Knowledge-based AI and RAG projects.',
      'Complete business automation systems.',
      'AI agency business development training.',
      'Client proposal and portfolio development.',
      'Individual mentorship sessions.',
      'Advanced project evaluation and certificate, subject to requirements.',
    ],
    projects: [
      'Complete AI Customer Support Ecosystem.',
      'Multi-Agent Sales Automation.',
      'AI Lead Management Ecosystem.',
      'AI Business Knowledge Assistant.',
      'AI Voice + Workflow Integration.',
      'AI Agency Client Demonstration Project.',
    ],
    accent: 'cyan',
    featured: true,
  },
];

export const OFFER = {
  regularCombined: '₹42,997',
  offerPrice: '₹7,999',
  savings: '₹34,998',
  certificateCombo: '₹3,999',
  certificateRegularPerPackage: '₹4,692',
  certificateRegularAll: '₹14,076',
  certificateSaving: '₹10,077',
  combined: '₹11,998',
};

export type Module = {
  id: string;
  number: string;
  title: string;
  packageId: 'starter' | 'professional' | 'agency';
  packageLabel: string;
  intro?: string;
  topics: string[];
  projects?: string[];
  closing?: string;
};

export const CURRICULUM: Module[] = [
  {
    id: 'm1', number: 'MODULE 1', title: 'AI FUNDAMENTALS', packageId: 'starter', packageLabel: 'PACKAGE 01 – AI AUTOMATION STARTER',
    intro: 'Build a clear understanding of modern AI, large language models and their practical business applications.',
    topics: [
      'Introduction to Artificial Intelligence and the current AI landscape.',
      'Generative AI and Large Language Models – practical understanding of how they work.',
      'Understanding AI Agents vs. simple chatbots.',
      'Working with ChatGPT, Gemini and Claude – strengths and use cases.',
      'Real AI applications in everyday business operations.',
      'AI limitations, hallucinations and responsible usage guidelines.',
    ],
  },
  {
    id: 'm2', number: 'MODULE 2', title: 'PROMPT ENGINEERING', packageId: 'starter', packageLabel: 'PACKAGE 01 – AI AUTOMATION STARTER',
    intro: 'Master structured instructions to improve AI output and agent behaviour.',
    topics: [
      'Prompt engineering fundamentals and anatomy of a high-quality prompt.',
      'Role-based prompting and persona design.',
      'Context-based prompting and injecting business knowledge.',
      'Advanced instruction writing and structured output generation – JSON, tables and lists.',
      'Prompt optimisation and iterative refinement.',
      'AI content generation, research workflows and personal productivity systems.',
    ],
  },
  {
    id: 'm3', number: 'MODULE 3', title: 'NO-CODE AUTOMATION FUNDAMENTALS WITH n8n', packageId: 'starter', packageLabel: 'PACKAGE 01 – AI AUTOMATION STARTER',
    intro: 'Learn the central visual automation platform.',
    topics: [
      'What workflow automation is and why no-code platforms matter.',
      'Introduction to n8n – installation options, interface and core concepts.',
      'Workflows, nodes and connections – building visual logic graphs.',
      'Triggers and actions: manual, scheduled and event-based starts.',
      'Working with data between nodes, conditions, filters and basic expressions.',
      'Webhook fundamentals and connecting AI models into n8n workflows.',
    ],
  },
  {
    id: 'm4', number: 'MODULE 4', title: 'FIRST AI AGENTS WITH n8n', packageId: 'starter', packageLabel: 'PACKAGE 01 – AI AUTOMATION STARTER',
    intro: 'Build and test a working AI agent.',
    topics: [
      'Introduction to AI Agent nodes inside n8n.',
      'Connecting an AI chat model (OpenAI / Gemini) and configuring credentials.',
      'Adding tools to an AI agent and controlling tool selection.',
      'Configuring agent system instructions and behaviour guidelines.',
      'Understanding agent memory and conversation context.',
      'Building, testing and iterating a basic AI chatbot and first automation project.',
    ],
    projects: ['AI Content Assistant.', 'Basic AI Chatbot.', 'Automated Email Workflow.'],
  },
  {
    id: 'm5', number: 'MODULE 5', title: 'ADVANCED n8n AUTOMATION', packageId: 'professional', packageLabel: 'PACKAGE 02 – AI AGENT PROFESSIONAL',
    topics: [
      'Advanced workflow architecture and modular design patterns.',
      'Conditional logic (IF), Switch and Merge nodes.',
      'Loops, batch processing and controlled iteration over data sets.',
      'Data transformation, expressions and precise data mapping.',
      'Error handling workflows, retry logic and graceful failure paths.',
      'Workflow scheduling, webhook-based automation and monitoring best practices.',
    ],
  },
  {
    id: 'm6', number: 'MODULE 6', title: 'ADVANCED AI AGENT DEVELOPMENT', packageId: 'professional', packageLabel: 'PACKAGE 02 – AI AGENT PROFESSIONAL',
    topics: [
      'Advanced AI agent configuration and system instruction design.',
      'Connecting and orchestrating multiple AI tools inside one agent.',
      'Tool selection logic, execution control and structured data extraction.',
      'AI agent memory management for longer, context-aware conversations.',
      'Human-in-the-loop approval steps for sensitive business actions.',
      'Multi-step agent workflows, testing, debugging and reliability patterns.',
    ],
  },
  {
    id: 'm7', number: 'MODULE 7', title: 'APPLICATION INTEGRATIONS', packageId: 'professional', packageLabel: 'PACKAGE 02 – AI AGENT PROFESSIONAL',
    topics: [
      'Google Sheets, Drive, Gmail and Google Forms automation.',
      'CRM integration patterns and lead data synchronisation.',
      'WhatsApp Business API and Telegram bot integrations.',
      'Calendar and appointment booking automation.',
      'HTTP Request node and connecting REST APIs visually.',
      'Credentials management, authentication and secure connection practices.',
    ],
  },
  {
    id: 'm8', number: 'MODULE 8', title: 'BUSINESS AI AGENTS', packageId: 'professional', packageLabel: 'PACKAGE 02 – AI AGENT PROFESSIONAL',
    topics: [
      'AI Customer Support Agent and AI Lead Generation / Qualification Agents.',
      'AI Sales Follow-Up and AI Appointment Booking Agents.',
      'AI Email Management, Research and Document Processing Agents.',
      'AI Reporting and Business Operations Agents.',
      'End-to-end design of multi-step business automation systems.',
    ],
    projects: [
      'AI Customer Support System.',
      'AI Lead Generation & Follow-Up System.',
      'AI Appointment Booking System.',
      'AI CRM Automation System.',
      'AI Email Management Agent.',
    ],
  },
  {
    id: 'm9', number: 'MODULE 9', title: 'ADVANCED n8n AGENT SYSTEMS', packageId: 'agency', packageLabel: 'PACKAGE 03 – AI AGENCY MASTERY',
    topics: [
      'Advanced AI agent architecture and multi-agent workflow design.',
      'Agent-to-agent communication concepts and task delegation patterns.',
      'Dynamic tool selection, advanced memory configurations and decision workflows.',
      'Sub-workflows, reusable templates and advanced orchestration.',
      'Advanced error recovery, agent performance monitoring and optimisation.',
    ],
  },
  {
    id: 'm10', number: 'MODULE 10', title: 'KNOWLEDGE-BASED AI AGENTS (RAG)', packageId: 'agency', packageLabel: 'PACKAGE 03 – AI AGENCY MASTERY',
    topics: [
      'Understanding knowledge-based AI and Retrieval-Augmented Generation (RAG).',
      'Document processing (PDF and other formats) and building AI knowledge bases.',
      'Vector database fundamentals and embeddings concepts.',
      'Connecting knowledge sources and creating business knowledge assistants.',
      'Testing retrieval quality and refining knowledge agent responses.',
    ],
  },
  {
    id: 'm11', number: 'MODULE 11', title: 'ADVANCED BUSINESS AUTOMATION', packageId: 'agency', packageLabel: 'PACKAGE 03 – AI AGENCY MASTERY',
    topics: [
      'End-to-end sales automation and AI-powered CRM workflows.',
      'AI customer onboarding, invoice and document processing pipelines.',
      'AI recruitment, e-commerce and social media automation systems.',
      'AI marketing campaign workflows and voice agent integration concepts.',
      'AI business reporting and analytics automation.',
    ],
  },
  {
    id: 'm12', number: 'MODULE 12', title: 'AI AGENCY DEVELOPMENT', packageId: 'agency', packageLabel: 'PACKAGE 03 – AI AGENCY MASTERY',
    topics: [
      'AI agency business model, niche selection and opportunity identification.',
      'Creating AI service packages and professional pricing frameworks.',
      'Client requirement analysis, proposal preparation and live demonstrations.',
      'Client acquisition strategies, communication and project delivery documentation.',
      'Maintenance, support, recurring revenue models and portfolio building.',
    ],
  },
  {
    id: 'm13', number: 'MODULE 13', title: 'PROFESSIONAL CAPSTONE PROJECTS', packageId: 'agency', packageLabel: 'PACKAGE 03 – AI AGENCY MASTERY',
    topics: [
      'Complete AI Customer Support Ecosystem.',
      'Multi-Agent Sales Automation.',
      'AI Lead Management Ecosystem.',
      'AI Business Knowledge Assistant.',
      'AI Voice + Workflow Integration.',
      'End-to-End Business Automation.',
      'AI Agency Client Demonstration Project.',
      'Final Project Presentation.',
    ],
    closing: 'Students should demonstrate their working systems and explain their automation logic, integrations and business use cases.',
  },
];

export const JOURNEY = [
  {
    week: 'WEEK 1',
    focus: 'AI & n8n Fundamentals',
    outcomes: 'AI basics, prompt engineering, n8n interface, nodes, triggers and basic workflows',
    tag: 'STARTER',
  },
  {
    week: 'WEEK 2',
    focus: 'Building AI Agents',
    outcomes: 'AI Agent nodes, models, tools, memory, first integrations and practical automations',
    tag: 'STARTER → PRO',
  },
  {
    week: 'WEEK 3',
    focus: 'Business Automation',
    outcomes: 'Support, sales, CRM, lead generation, email and appointment agents',
    tag: 'PROFESSIONAL',
  },
  {
    week: 'WEEK 4',
    focus: 'Advanced Projects & Agency',
    outcomes: 'Multi-agent systems, knowledge assistants, client demos and agency portfolio',
    tag: 'AGENCY MASTERY',
  },
];

export const COMPARISON_ROWS: { feature: string; starter: string; professional: string; agency: string }[] = [
  { feature: 'AI Fundamentals & Prompt Engineering', starter: '✓', professional: '✓', agency: '✓' },
  { feature: 'n8n Fundamentals & First AI Agents', starter: '✓', professional: '✓', agency: '✓' },
  { feature: 'AI Agent Creation', starter: 'Basic', professional: 'Advanced', agency: 'Advanced' },
  { feature: 'No-Code Automation Depth', starter: 'Core', professional: 'Advanced', agency: 'Advanced' },
  { feature: 'API & App Integrations', starter: 'Basic', professional: 'Advanced', agency: 'Advanced' },
  { feature: 'Business AI Agents', starter: 'Basic', professional: 'Advanced', agency: 'Advanced' },
  { feature: 'Multi-Agent Systems', starter: '—', professional: 'Introduction', agency: 'Advanced' },
  { feature: 'RAG & Knowledge Bases', starter: '—', professional: '—', agency: '✓' },
  { feature: 'Advanced Workflow Orchestration', starter: '—', professional: '—', agency: '✓' },
  { feature: 'Voice AI Integration Concepts', starter: '—', professional: '—', agency: '✓' },
  { feature: 'AI Agency Development & Client Work', starter: '—', professional: '—', agency: '✓' },
  { feature: 'Capstone / Client Demo Project', starter: 'Basic projects', professional: 'Multiple projects', agency: 'Full capstone' },
  { feature: 'Regular Investment', starter: '₹7,999', professional: '₹14,999', agency: '₹19,999' },
];

export const FREE_CERTIFICATES = [
  { no: '1', title: 'Certificate of Enrollment', basedOn: 'Joining an AAU course', when: 'Course admission' },
  { no: '2', title: 'Certificate of Participation', basedOn: 'Participating in course classes', when: 'Classroom participation' },
  { no: '3', title: 'Certificate of Workshop Participation', basedOn: 'Attending AAU workshops', when: 'Workshop attendance' },
  { no: '4', title: 'Certificate of Seminar Participation', basedOn: 'Attending seminars', when: 'Seminar attendance' },
  { no: '5', title: 'Certificate of Learning Engagement', basedOn: 'Completing learning activities', when: 'Weekly assignments and activities' },
  { no: '6', title: 'Certificate of Practical Participation', basedOn: 'Participating in practical sessions', when: 'Practical lab sessions' },
  { no: '7', title: 'Certificate of Community Participation', basedOn: 'Participating in AAU student activities', when: 'Student community activities' },
  { no: '8', title: 'Certificate of Event Participation', basedOn: 'Participating in AAU events and competitions', when: 'Hackathons, competitions and events' },
];

export const PAID_CERTIFICATES = [
  { title: 'Course Completion Certificate', requirement: 'Complete course + final examination', fee: '₹499' },
  { title: 'Certificate of Achievement', requirement: 'Pass achievement assessment', fee: '₹399' },
  { title: 'Skill Proficiency Certificate', requirement: 'Practical skill examination', fee: '₹799' },
  { title: 'Project Completion Certificate', requirement: 'Submit and pass project evaluation', fee: '₹499' },
  { title: 'Certificate of Competency', requirement: 'Pass comprehensive competency test', fee: '₹999' },
  { title: 'Certificate of Excellence', requirement: 'Meet outstanding performance criteria', fee: '₹499' },
  { title: 'Professional Development Certificate', requirement: 'Complete advanced assessment', fee: '₹999' },
];

export const PACKAGE_CERTIFICATES = [
  { title: 'AI Automation Starter Certificate', id: 'AAU-AAS-2027-0101', scope: 'Modules 1–4 · Package 01', accent: 'purple' },
  { title: 'AI Agent Professional Certificate', id: 'AAU-AAP-2027-0202', scope: 'Modules 1–8 · Package 02', accent: 'blue' },
  { title: 'AI Agency Mastery Certificate', id: 'AAU-AAM-2027-0303', scope: 'Modules 1–13 · Package 03', accent: 'cyan' },
] as const;

export const PORTFOLIO_PROJECTS = [
  { title: 'AI Content Assistant', type: 'Starter project', nodes: ['Prompt', 'OpenAI', 'Output'], icon: 'sparkles' },
  { title: 'AI Chatbot', type: 'Starter project', nodes: ['Webhook', 'AI Agent', 'Memory'], icon: 'bot' },
  { title: 'Automated Email Workflow', type: 'Starter project', nodes: ['Trigger', 'AI Draft', 'Gmail'], icon: 'mail' },
  { title: 'AI Customer Support Agent', type: 'Professional project', nodes: ['WhatsApp', 'Agent', 'Sheets'], icon: 'headset' },
  { title: 'AI Lead Generation and Qualification Agent', type: 'Professional project', nodes: ['Form', 'Score AI', 'CRM'], icon: 'target' },
  { title: 'AI Sales Follow-Up System', type: 'Professional project', nodes: ['Schedule', 'Agent', 'Gmail'], icon: 'trending' },
  { title: 'AI Appointment Booking Agent', type: 'Professional project', nodes: ['Chat', 'Calendar', 'Confirm'], icon: 'calendar' },
  { title: 'AI CRM Automation System', type: 'Professional project', nodes: ['Lead', 'Enrich', 'Sync'], icon: 'database' },
  { title: 'AI Email Management Agent', type: 'Professional project', nodes: ['Inbox', 'Classify', 'Reply'], icon: 'inbox' },
  { title: 'AI Business Knowledge Assistant', type: 'Agency mastery project', nodes: ['PDF', 'Vector DB', 'RAG'], icon: 'book' },
  { title: 'Multi-Agent Sales Automation', type: 'Agency mastery project', nodes: ['Agent A', 'Agent B', 'Deal'], icon: 'network' },
  { title: 'AI Voice + Workflow Integration', type: 'Agency mastery project', nodes: ['Voice', 'Transcript', 'Action'], icon: 'mic' },
  { title: 'Complete AI Agency Client Demonstration', type: 'Capstone deliverable', nodes: ['Discovery', 'Build', 'Demo'], icon: 'briefcase' },
];

export const WHY_CHOOSE = [
  'Practical, no-code-first learning.',
  'n8n as the central automation platform.',
  'Learn by building working AI agents.',
  'Real-world business automation use cases.',
  'Progressive learning from beginner to advanced.',
  'OpenAI and Gemini integrations.',
  'WhatsApp and Google Workspace integrations.',
  'Multi-agent systems and RAG concepts.',
  'AI agency business development.',
  'Project-based assessment.',
  'Portfolio-oriented learning.',
];

export const FAQS = [
  { q: 'What is the AI Agents & AI Agency programme?', a: 'It is a practical, no-code-first programme teaching AI fundamentals, prompt engineering, n8n automation, AI agents, business integrations and AI agency development.' },
  { q: 'Do I need programming knowledge?', a: 'No. The core curriculum is designed around visual, no-code automation. Python and JavaScript are not required for the core projects.' },
  { q: 'What is the duration?', a: 'Four weeks, covering 28 days, from 1 January to 28 January 2027.' },
  { q: 'Is the course online or offline?', a: 'Both online and offline options are available. Confirmed mode and batch details will be shared by the admissions team.' },
  { q: 'What is n8n?', a: 'n8n is a visual workflow automation platform used to connect applications, APIs, AI models and business processes.' },
  { q: 'Which AI platforms will I learn?', a: 'The curriculum includes OpenAI, Google Gemini and Claude, along with n8n and relevant integrations.' },
  { q: 'Will I build actual AI agents?', a: 'Yes. Students complete practical projects involving chatbots, business agents and automation workflows appropriate to their package.' },
  { q: 'What is included in the January ₹7,999 offer?', a: 'All three package curriculums: AI Automation Starter, AI Agent Professional and AI Agency Mastery.' },
  { q: 'Is AI Agency Mastery included?', a: 'Yes. The January offer includes the complete Agency Mastery curriculum.' },
  { q: 'Does the course include WhatsApp automation?', a: 'Yes. WhatsApp Business API integration concepts and practical workflows are covered, subject to API access and provider requirements.' },
  { q: 'Are third-party subscriptions included?', a: 'No. API usage, hosting, cloud infrastructure and third-party subscriptions may involve separate charges.' },
  { q: 'Will I learn how to start an AI agency?', a: 'The Agency Mastery package includes niche selection, service packaging, pricing, client proposals, demonstrations, acquisition strategies, delivery documentation and recurring revenue models.' },
  { q: 'Is the certificate combo compulsory?', a: 'No. Students can choose training only for ₹7,999 or training plus the paid certificate combo for ₹11,998.' },
  { q: 'Are the eight participation certificates free?', a: 'Yes. All eight are free when the relevant participation or learning activity is completed.' },
  { q: 'Are paid certificates guaranteed?', a: 'No. Paid assessment certificates require registration, eligibility and successful completion of the relevant assessment.' },
  { q: 'Can I earn money after this course?', a: 'The programme teaches skills and business development concepts. Income, clients, employment and agency revenue are not guaranteed.' },
  { q: 'How do I reserve my seat?', a: 'Submit the website enquiry form or contact the admissions team through WhatsApp or phone.' },
];

export const DISCLOSURE = 'This programme is designed for educational and professional skill development. The course does not guarantee employment, clients, business revenue, income or commercial success. Third-party tools, API access, cloud hosting, infrastructure and software subscriptions may require separate payments. Features and pricing of third-party platforms may change. Students are responsible for complying with applicable platform terms, data protection requirements and laws when building or deploying automation systems. Alpha Auron Academy\'s certificates are privately issued educational credentials and do not represent government accreditation or professional licensing.';
