export type Level = "starter" | "professional" | "mastery";

export const LEVEL_NAME: Record<Level, string> = {
  starter: "AI Automation Starter",
  professional: "AI Agent Professional",
  mastery: "AI Agency Mastery",
};

export const LEVEL_SHORT: Record<Level, string> = {
  starter: "Starter",
  professional: "Professional",
  mastery: "Agency Mastery",
};

export interface Module {
  no: string;
  title: string;
  description: string;
  topics: string[];
  topicsLabel?: string;
}

export interface CurriculumGroup {
  level: Level;
  packageNo: string;
  name: string;
  price: string;
  note?: string;
  eligibility: Level[];
  modules: Module[];
  projectsLabel?: string;
  projects?: string[];
  benefitsLabel: string;
  benefits: string[];
}

export const CURRICULUM: CurriculumGroup[] = [
  {
    level: "starter",
    packageNo: "Package 01",
    name: "AI Automation Starter",
    price: "₹4,999",
    eligibility: ["starter", "professional", "mastery"],
    modules: [
      {
        no: "01",
        title: "AI Fundamentals",
        description:
          "Build a clear mental model of modern AI. Understand what large language models can and cannot do, how generative AI is used in business, and the responsible boundaries of AI usage.",
        topics: [
          "Introduction to Artificial Intelligence and the current AI landscape.",
          "Generative AI and Large Language Models — practical understanding.",
          "Understanding AI Agents versus simple chatbots.",
          "Working with ChatGPT, Gemini, and Claude — strengths and use cases.",
          "Real AI applications in everyday business operations.",
          "AI limitations, hallucinations, and responsible usage guidelines.",
        ],
      },
      {
        no: "02",
        title: "Prompt Engineering",
        description:
          "Master the process of creating precise, useful, and structured instructions for AI models and agents.",
        topics: [
          "Prompt engineering fundamentals and the anatomy of a high-quality prompt.",
          "Role-based prompting and persona design for consistent agent behaviour.",
          "Context-based prompting and injecting business knowledge into prompts.",
          "Advanced instruction writing and structured output generation.",
          "JSON, tables, and lists.",
          "Prompt optimisation techniques and iterative refinement.",
          "AI content generation, research workflows, and personal productivity systems.",
        ],
      },
      {
        no: "03",
        title: "No-Code Automation Fundamentals with n8n",
        description: "Learn n8n as the primary automation workspace.",
        topics: [
          "What workflow automation is and why no-code platforms matter.",
          "Introduction to n8n — installation options, interface, and core concepts.",
          "Workflows, nodes, and connections — building visual logic graphs.",
          "Triggers and actions: manual, scheduled, and event-based starts.",
          "Working with data between nodes, conditions, filters, and basic expressions.",
          "Webhook fundamentals.",
          "Connecting AI models into n8n workflows.",
        ],
      },
      {
        no: "04",
        title: "First AI Agents with n8n",
        description: "Move from theory to building a working AI agent.",
        topics: [
          "Introduction to AI Agent nodes inside n8n.",
          "Connecting an AI chat model such as OpenAI or Gemini.",
          "Configuring credentials.",
          "Adding tools to an AI agent and controlling tool selection.",
          "Configuring agent system instructions and behaviour guidelines.",
          "Understanding agent memory and conversation context.",
          "Building, testing, and iterating a basic AI chatbot.",
          "Building a first AI automation project.",
        ],
      },
    ],
    projectsLabel: "Starter practical projects",
    projects: ["AI Content Assistant.", "Basic AI Chatbot.", "Automated Email Workflow."],
    benefitsLabel: "Starter package benefits",
    benefits: [
      "Four-week guided instructor-led training.",
      "Hands-on n8n practical sessions.",
      "Prompt template library.",
      "Practical assignments and feedback.",
      "Basic AI agent project portfolio.",
      "Learning materials and resources.",
      "Course completion certificate.",
    ],
  },
  {
    level: "professional",
    packageNo: "Package 02",
    name: "AI Agent Professional",
    price: "₹9,999",
    note: "Includes all four Starter modules.",
    eligibility: ["professional", "mastery"],
    modules: [
      {
        no: "05",
        title: "Advanced n8n Automation",
        description: "Move beyond linear workflows and learn advanced workflow architecture.",
        topics: [
          "Advanced workflow architecture and modular design patterns.",
          "Conditional logic (IF), Switch, and Merge nodes for complex branching.",
          "Loops, batch processing, and controlled iteration over datasets.",
          "Data transformation, expressions, and precise data mapping between nodes.",
          "Error handling workflows.",
          "Retry logic and graceful failure paths.",
          "Workflow scheduling.",
          "Webhook-based automation.",
          "Monitoring best practices.",
        ],
      },
      {
        no: "06",
        title: "Advanced AI Agent Development",
        description: "Build agents that are more reliable in real business environments.",
        topics: [
          "Advanced AI agent configuration and system instruction design.",
          "Connecting and orchestrating multiple AI tools inside one agent.",
          "Tool selection logic and execution control.",
          "Structured data extraction.",
          "AI agent memory management for longer, context-aware conversations.",
          "Human-in-the-loop approval steps for sensitive business actions.",
          "Multi-step agent workflows.",
          "Testing, debugging, and reliability patterns.",
        ],
      },
      {
        no: "07",
        title: "Application Integrations",
        description: "Connect AI agents with the applications businesses already use.",
        topics: [
          "Google Sheets, Drive, Gmail, and Google Forms automation.",
          "CRM integration patterns and lead data synchronisation.",
          "WhatsApp Business API and Telegram bot integrations.",
          "Calendar and appointment booking automation.",
          "HTTP Request node.",
          "Connecting REST APIs visually.",
          "Credentials management.",
          "Authentication and secure connection practices.",
        ],
      },
      {
        no: "08",
        title: "Business AI Agents",
        description: "Apply AI agents to real business use cases.",
        topics: [
          "AI Customer Support Agent.",
          "AI Lead Generation and Qualification Agents.",
          "AI Sales Follow-Up.",
          "AI Appointment Booking.",
          "AI Email Management.",
          "AI Research and Document Processing Agents.",
          "AI Reporting and Business Operations Agents.",
          "End-to-end multi-step business automation systems.",
        ],
      },
    ],
    projectsLabel: "Professional practical projects",
    projects: [
      "AI Customer Support System.",
      "AI Lead Generation & Follow-Up System.",
      "AI Appointment Booking System.",
      "AI CRM Automation System.",
      "AI Email Management Agent.",
    ],
    benefitsLabel: "Professional package benefits",
    benefits: [
      "Everything in AI Automation Starter.",
      "Advanced n8n agent development.",
      "Full application integrations training.",
      "Multiple business automation projects.",
      "Trainer-guided implementation sessions.",
      "Practical project evaluations.",
      "Individual project feedback.",
      "Course completion certificate.",
    ],
  },
  {
    level: "mastery",
    packageNo: "Package 03",
    name: "AI Agency Mastery",
    price: "₹14,999",
    note: "Includes all Starter and Professional modules.",
    eligibility: ["mastery"],
    modules: [
      {
        no: "09",
        title: "Advanced n8n Agent Systems",
        description: "Design systems of agents rather than single bots.",
        topics: [
          "Advanced AI agent architecture and multi-agent workflow design.",
          "Agent-to-agent communication concepts.",
          "Task delegation patterns.",
          "Dynamic tool selection.",
          "Advanced memory configurations.",
          "Decision workflows.",
          "Sub-workflows.",
          "Reusable templates.",
          "Advanced orchestration.",
          "Advanced error recovery.",
          "Agent performance monitoring and optimisation.",
        ],
      },
      {
        no: "10",
        title: "Knowledge-Based AI Agents (RAG)",
        description:
          "Build AI assistants that can retrieve information from business documents and knowledge sources.",
        topics: [
          "Understanding knowledge-based AI.",
          "Retrieval-Augmented Generation (RAG).",
          "Document processing, including PDF files and other supported formats.",
          "Building AI knowledge bases.",
          "Vector database fundamentals.",
          "Embeddings concepts at a practical level.",
          "Connecting knowledge sources.",
          "Creating business knowledge assistants.",
          "Testing retrieval quality.",
          "Refining knowledge agent responses.",
        ],
      },
      {
        no: "11",
        title: "Advanced Business Automation",
        description: "Create end-to-end operational automation systems.",
        topics: [
          "End-to-end sales automation.",
          "AI-powered CRM workflows.",
          "AI customer onboarding.",
          "Invoice and document processing pipelines.",
          "AI recruitment automation.",
          "E-commerce automation.",
          "Social media automation.",
          "AI marketing campaign workflows.",
          "Voice agent integration concepts.",
          "AI business reporting and analytics automation.",
        ],
      },
      {
        no: "12",
        title: "AI Agency Development",
        description: "Learn how to turn AI automation skills into a service-based business.",
        topics: [
          "AI agency business models.",
          "Niche selection and opportunity identification.",
          "Creating AI service packages.",
          "Professional pricing frameworks.",
          "Client requirement analysis.",
          "Proposal preparation.",
          "Live demonstrations.",
          "Client acquisition strategies.",
          "Professional communication.",
          "Project delivery documentation.",
          "Maintenance and support.",
          "Recurring revenue models.",
          "Portfolio building.",
        ],
      },
      {
        no: "13",
        title: "Professional Capstone Projects",
        description:
          "Develop portfolio-grade automation systems and demonstrate practical implementation skills.",
        topicsLabel: "Topics and capstone projects",
        topics: [
          "Complete AI Customer Support Ecosystem.",
          "Multi-Agent Sales Automation.",
          "AI Lead Management Ecosystem.",
          "AI Business Knowledge Assistant.",
          "AI Voice + Workflow Integration.",
          "End-to-End Business Automation.",
          "AI Agency Client Demonstration Project.",
          "Final project presentation.",
        ],
      },
    ],
    benefitsLabel: "Agency Mastery package benefits",
    benefits: [
      "Everything in AI Agent Professional.",
      "Advanced multi-agent development.",
      "Knowledge-based RAG AI projects.",
      "Complete business automation systems.",
      "AI agency business development training.",
      "Client proposal and portfolio development.",
      "Individual mentorship sessions.",
      "Advanced project evaluation and certificate.",
    ],
  },
];
