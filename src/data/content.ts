import type { Level } from "./curriculum";
import type { PackageId } from "./site";

export const TECH_STRIP = [
  "n8n",
  "OpenAI",
  "Google Gemini",
  "Claude",
  "WhatsApp Business API",
  "Google Sheets",
  "Google Drive",
  "Gmail",
  "Telegram",
  "HTTP APIs",
  "Webhooks",
  "JSON",
];

export const OVERVIEW_CARDS = [
  {
    no: "01",
    title: "n8n-Centric",
    body: "The same visual automation platform is used from the first lesson through the final capstone.",
  },
  {
    no: "02",
    title: "No-Code First",
    body: "Core projects use visual configuration, application integrations, APIs, JSON mapping, and webhooks rather than traditional programming.",
  },
  {
    no: "03",
    title: "Real Working Agents",
    body: "Students build practical AI agents and workflow automations rather than learning only from presentations.",
  },
  {
    no: "04",
    title: "Business Outcomes",
    body: "Advanced learning includes business use cases, service packaging, pricing, client proposals, portfolio development, and agency models.",
  },
];

export const WORKFLOW_STEPS = [
  { node: "Trigger", sub: "Webhook / form", status: "Trigger Activated" },
  { node: "AI Agent", sub: "n8n agent node", status: "Processing Data" },
  { node: "OpenAI / Gemini", sub: "Chat model", status: "AI Reasoning" },
  { node: "Google Sheets", sub: "Append row", status: "Executing Workflow" },
  { node: "WhatsApp", sub: "Send message", status: "Sending Response" },
  { node: "Completed", sub: "End of run", status: "Task Completed" },
];

export const WHY_POINTS = [
  {
    title: "Workflows you can run",
    body: "Students leave with real workflows, not just theory. Every stage ends in something you built and tested yourself.",
  },
  {
    title: "One platform, start to finish",
    body: "n8n stays at the centre from the first trigger node to the final capstone, so skills compound instead of resetting.",
  },
  {
    title: "36 classroom hours, in person",
    body: "Three hours a day, three days a week, for four weeks — on-site in Punganur with a trainer in the room.",
  },
  {
    title: "13 modules across three levels",
    body: "A progressive path from AI fundamentals to multi-agent systems, RAG, and agency development.",
  },
  {
    title: "Recognition without extra fees",
    body: "Eight participation certificates are free when the relevant activity is completed. Assessment certificates stay optional.",
  },
  {
    title: "Straight answers on costs and outcomes",
    body: "Third-party API usage, hosting, and subscriptions may cost extra. Income, clients, and employment are not guaranteed.",
  },
];

export const PATHWAY: { level: Level; no: string; name: string; price: string; focus: string }[] = [
  {
    level: "starter",
    no: "01",
    name: "AI Automation Starter",
    price: "₹4,999",
    focus: "AI Fundamentals, Prompt Engineering, n8n Basics, and First AI Agents.",
  },
  {
    level: "professional",
    no: "02",
    name: "AI Agent Professional",
    price: "₹9,999",
    focus: "Advanced n8n, Business Agents, Integrations, CRM, and Support Systems.",
  },
  {
    level: "mastery",
    no: "03",
    name: "AI Agency Mastery",
    price: "₹14,999",
    focus: "Multi-Agent Systems, RAG, End-to-End Automation, and Agency Business.",
  },
];

export const JOURNEY = [
  {
    week: "01",
    days: "Days 1–7",
    title: "AI & n8n Fundamentals",
    learning: ["AI basics.", "Prompt engineering.", "n8n interface.", "Nodes and connections.", "Triggers.", "Basic workflows."],
    outcome: "Understanding AI and creating basic visual workflows.",
    note: "Foundation for every package.",
  },
  {
    week: "02",
    days: "Days 8–14",
    title: "Building AI Agents",
    learning: ["AI Agent nodes.", "AI models.", "Tools.", "Memory.", "First integrations.", "Practical automations."],
    outcome: "Building and testing first working AI agents.",
    note: "Foundation for every package.",
  },
  {
    week: "03",
    days: "Days 15–21",
    title: "Business Automation",
    learning: ["Customer support.", "Sales automation.", "CRM.", "Lead generation.", "Email agents.", "Appointment booking."],
    outcome: "Creating business-oriented automation systems.",
    note: "Advanced business automation topics are included in the relevant higher-level packages — AI Agent Professional and AI Agency Mastery.",
  },
  {
    week: "04",
    days: "Days 22–28",
    title: "Advanced Projects & Agency",
    learning: [
      "Multi-agent systems.",
      "Knowledge assistants.",
      "End-to-end workflows.",
      "Client demonstrations.",
      "Agency portfolio development.",
    ],
    outcome: "Developing portfolio projects and understanding AI agency delivery.",
    note: "Advanced topics and agency development are included in the relevant higher-level package — AI Agency Mastery.",
  },
];

export interface Pkg {
  id: Exclude<PackageId, "january">;
  level: Level;
  no: string;
  name: string;
  price: string;
  subtitle: string;
  cta: string;
  includes: string[];
}

export const PACKAGES: Pkg[] = [
  {
    id: "starter",
    level: "starter",
    no: "01",
    name: "AI Automation Starter",
    price: "4,999",
    subtitle: "AI Fundamentals & No-Code Automation",
    cta: "Choose Starter",
    includes: [
      "AI Fundamentals",
      "Prompt Engineering",
      "No-Code Automation Fundamentals with n8n",
      "First AI Agents with n8n",
      "AI Content Assistant project",
      "Basic AI Chatbot project",
      "Automated Email Workflow project",
      "Prompt template library",
      "Practical assignments and feedback",
      "Learning materials and resources",
      "Course completion certificate",
    ],
  },
  {
    id: "professional",
    level: "professional",
    no: "02",
    name: "AI Agent Professional",
    price: "9,999",
    subtitle: "Advanced n8n Agents & Business Automation",
    cta: "Choose Professional",
    includes: [
      "Everything in AI Automation Starter",
      "Advanced n8n Automation",
      "Advanced AI Agent Development",
      "Application Integrations",
      "Business AI Agents",
      "AI Customer Support System",
      "AI Lead Generation & Follow-Up System",
      "AI Appointment Booking System",
      "AI CRM Automation System",
      "AI Email Management Agent",
      "Trainer-guided implementation",
      "Practical project evaluation",
      "Individual project feedback",
      "Course completion certificate",
    ],
  },
  {
    id: "mastery",
    level: "mastery",
    no: "03",
    name: "AI Agency Mastery",
    price: "14,999",
    subtitle: "Multi-Agent Systems & Agency Building",
    cta: "Choose Agency Mastery",
    includes: [
      "Everything in AI Agent Professional",
      "Advanced n8n Agent Systems",
      "Knowledge-Based AI Agents (RAG)",
      "Advanced Business Automation",
      "AI Agency Development",
      "Professional Capstone Projects",
      "Multi-Agent Sales Automation",
      "AI Business Knowledge Assistant",
      "AI Voice + Workflow Integration concepts",
      "Client proposal development",
      "Portfolio development",
      "Individual mentorship sessions",
      "Advanced project evaluation",
      "Course completion certificate",
    ],
  },
];

export const PACKAGE_OPTIONS: { id: PackageId; label: string }[] = [
  { id: "starter", label: "AI Automation Starter — ₹4,999" },
  { id: "professional", label: "AI Agent Professional — ₹9,999" },
  { id: "mastery", label: "AI Agency Mastery — ₹14,999" },
  { id: "january", label: "January Special Offer — All 3 Training Packages — ₹4,999" },
];

export interface Project {
  name: string;
  level: Level;
  summary: string;
  flow: string[];
  tech: string[];
  details: string[];
}

export const PROJECTS: Project[] = [
  {
    name: "AI Content Assistant",
    level: "starter",
    summary: "Turns a short topic brief into structured drafts using reusable prompt templates.",
    flow: ["Form", "Prompt", "AI Model", "Sheet"],
    tech: ["n8n", "OpenAI / Gemini", "Google Sheets"],
    details: [
      "Practise role-based prompts and structured output.",
      "Store generated drafts in a sheet for review.",
      "Refine prompts through iteration.",
    ],
  },
  {
    name: "Basic AI Chatbot",
    level: "starter",
    summary: "A first conversational agent with system instructions and conversation memory.",
    flow: ["Chat", "AI Agent", "Memory", "Reply"],
    tech: ["n8n AI Agent node", "OpenAI / Gemini"],
    details: [
      "Configure credentials and a chat model.",
      "Write behaviour guidelines for the agent.",
      "Test, observe, and iterate on responses.",
    ],
  },
  {
    name: "Automated Email Workflow",
    level: "starter",
    summary: "Reads an incoming message, drafts a reply with AI, and routes it onward.",
    flow: ["Gmail", "AI Draft", "Condition", "Send"],
    tech: ["n8n", "Gmail", "AI model"],
    details: [
      "Use triggers, conditions, and filters.",
      "Pass data cleanly between nodes.",
      "Add a review step before sending.",
    ],
  },
  {
    name: "AI Customer Support System",
    level: "professional",
    summary: "Answers common questions from configured instructions and hands off to a person when needed.",
    flow: ["WhatsApp", "Agent", "Knowledge", "Reply"],
    tech: ["n8n", "WhatsApp Business API", "Google Sheets", "AI model"],
    details: [
      "Design system instructions for support behaviour.",
      "Log conversations for later review.",
      "Add a human-in-the-loop escalation path.",
    ],
  },
  {
    name: "AI Lead Generation & Qualification System",
    level: "professional",
    summary: "Captures enquiries, checks them against your criteria, and records qualified leads.",
    flow: ["Webhook", "Qualify", "Record", "Notify"],
    tech: ["n8n", "Webhooks", "Google Forms", "Google Sheets"],
    details: [
      "Extract structured data from free-text enquiries.",
      "Apply qualification rules with an AI agent.",
      "Notify the team when a lead qualifies.",
    ],
  },
  {
    name: "AI Sales Follow-Up System",
    level: "professional",
    summary: "Drafts and schedules follow-up messages based on each lead's status.",
    flow: ["Schedule", "Read CRM", "Draft", "Send"],
    tech: ["n8n", "Google Sheets", "Gmail", "AI model"],
    details: [
      "Use scheduled triggers and batch processing.",
      "Personalise drafts from lead records.",
      "Keep an approval step for sensitive messages.",
    ],
  },
  {
    name: "AI Appointment Booking System",
    level: "professional",
    summary: "Handles appointment requests and checks calendar availability before confirming.",
    flow: ["Request", "Agent", "Calendar", "Confirm"],
    tech: ["n8n", "Google Calendar", "WhatsApp / Telegram"],
    details: [
      "Interpret date and time requests.",
      "Check availability through the calendar integration.",
      "Send a confirmation message.",
    ],
  },
  {
    name: "AI CRM Automation System",
    level: "professional",
    summary: "Keeps lead and customer records in sync across connected applications.",
    flow: ["Event", "Extract", "Update", "Log"],
    tech: ["n8n", "HTTP Request", "REST APIs", "Google Sheets"],
    details: [
      "Map data precisely between nodes.",
      "Handle errors and retries gracefully.",
      "Maintain a change log for every update.",
    ],
  },
  {
    name: "AI Email Management Agent",
    level: "professional",
    summary: "Classifies incoming email, drafts replies, and flags messages for approval.",
    flow: ["Gmail", "Classify", "Draft", "Approve"],
    tech: ["n8n", "Gmail", "AI model"],
    details: [
      "Label messages by intent.",
      "Draft context-aware replies.",
      "Hold drafts for human approval.",
    ],
  },
  {
    name: "AI Business Knowledge Assistant",
    level: "mastery",
    summary: "Answers questions from business documents using retrieval-augmented generation.",
    flow: ["Docs", "Embed", "Retrieve", "Answer"],
    tech: ["n8n", "Google Drive", "Vector store", "AI model"],
    details: [
      "Process PDFs and other supported formats.",
      "Build and connect a knowledge base.",
      "Test and refine retrieval quality.",
    ],
  },
  {
    name: "Multi-Agent Sales Automation",
    level: "mastery",
    summary: "Specialised agents share one sales pipeline — research, qualify, and follow up.",
    flow: ["Lead", "Research", "Sales", "CRM"],
    tech: ["n8n sub-workflows", "AI model", "Google Sheets"],
    details: [
      "Design task delegation between agents.",
      "Use sub-workflows and reusable templates.",
      "Monitor and optimise agent performance.",
    ],
  },
  {
    name: "AI Lead Management Ecosystem",
    level: "mastery",
    summary: "Connected workflows covering capture, qualification, nurturing, and reporting.",
    flow: ["Capture", "Qualify", "Nurture", "Report"],
    tech: ["n8n", "Webhooks", "WhatsApp Business API", "Google Sheets"],
    details: [
      "Orchestrate several workflows as one system.",
      "Add advanced error recovery.",
      "Automate a recurring summary report.",
    ],
  },
  {
    name: "AI Voice + Workflow Integration",
    level: "mastery",
    summary: "Explores how voice interactions can trigger and feed automation workflows.",
    flow: ["Voice", "Transcribe", "Agent", "Workflow"],
    tech: ["n8n", "Webhooks", "AI model"],
    details: [
      "Covered at concept level.",
      "Understand where voice fits in a workflow.",
      "Map a voice request to workflow actions.",
    ],
  },
  {
    name: "End-to-End Business Automation",
    level: "mastery",
    summary: "One system linking enquiry, onboarding, document processing, and reporting.",
    flow: ["Enquiry", "Onboard", "Process", "Report"],
    tech: ["n8n", "Google Workspace", "REST APIs", "AI model"],
    details: [
      "Plan an operational process from start to finish.",
      "Combine agents, integrations, and approvals.",
      "Document the system for handover.",
    ],
  },
  {
    name: "AI Agency Client Demonstration",
    level: "mastery",
    summary: "A presentation-ready demonstration built around a sample client brief.",
    flow: ["Brief", "Design", "Demo", "Proposal"],
    tech: ["n8n", "AI model", "Proposal documents"],
    details: [
      "Analyse client requirements.",
      "Prepare a proposal and pricing outline.",
      "Present a live demonstration.",
    ],
  },
];

export interface Agent {
  key: string;
  name: string;
  short: string;
  purpose: string;
  input: string;
  output: string;
  tools: string[];
  flow: string[];
}

export const AGENTS: Agent[] = [
  {
    key: "research",
    name: "Research Agent",
    short: "Research",
    purpose: "Collects and organises information from configured sources.",
    input: "Find recent articles about no-code automation and summarise the key points.",
    output: "A structured summary with source links, saved as rows in a Google Sheet.",
    tools: ["HTTP Request", "AI model", "Google Sheets"],
    flow: ["Trigger", "Fetch sources", "Summarise", "Save"],
  },
  {
    key: "support",
    name: "Customer Support Agent",
    short: "Support",
    purpose: "Handles customer questions using configured instructions and knowledge sources.",
    input: "What are your working hours on Saturday?",
    output: "A reply drawn from the configured FAQ — or a hand-off to a staff member if unsure.",
    tools: ["WhatsApp Business API", "Knowledge source", "AI model"],
    flow: ["Message", "Agent", "Knowledge", "Reply"],
  },
  {
    key: "sales",
    name: "Sales Agent",
    short: "Sales",
    purpose: "Supports lead engagement, follow-ups, and sales workflows.",
    input: "New lead: interested in bulk order pricing.",
    output: "A personalised follow-up draft, plus a reminder scheduled for two days later.",
    tools: ["Gmail", "Google Sheets", "AI model"],
    flow: ["Lead", "Draft", "Review", "Send"],
  },
  {
    key: "leadgen",
    name: "Lead Generation Agent",
    short: "Lead Gen",
    purpose: "Organises and qualifies incoming lead information.",
    input: "Website form submission with name, phone number, and requirement.",
    output: "Lead checked against criteria, row added to the lead sheet, team notified.",
    tools: ["Webhooks", "Google Forms", "Google Sheets"],
    flow: ["Form", "Qualify", "Record", "Notify"],
  },
  {
    key: "crm",
    name: "CRM Agent",
    short: "CRM",
    purpose: "Helps synchronise customer and lead records across connected applications.",
    input: "Lead status changed to “Demo booked”.",
    output: "Matching records updated across connected apps, with a change-log entry.",
    tools: ["HTTP Request", "REST APIs", "Google Sheets"],
    flow: ["Event", "Match", "Update", "Log"],
  },
  {
    key: "email",
    name: "Email Agent",
    short: "Email",
    purpose: "Supports email classification, drafting, and workflow automation.",
    input: "Inbox email: “Please send the invoice for March.”",
    output: "Email labelled “Billing”, reply drafted and held for approval.",
    tools: ["Gmail", "AI model"],
    flow: ["Email", "Classify", "Draft", "Approve"],
  },
  {
    key: "scheduling",
    name: "Scheduling Agent",
    short: "Scheduling",
    purpose: "Assists with appointment requests and calendar-related workflows.",
    input: "Can I book a consultation on Friday afternoon?",
    output: "Available slots proposed; a calendar event created after confirmation.",
    tools: ["Google Calendar", "WhatsApp / Telegram"],
    flow: ["Request", "Check", "Propose", "Book"],
  },
  {
    key: "knowledge",
    name: "Knowledge Assistant",
    short: "Knowledge",
    purpose: "Retrieves information from connected documents and knowledge sources.",
    input: "What does our onboarding document say about the first week?",
    output: "An answer that quotes the relevant passage from the connected document.",
    tools: ["Google Drive", "Vector store", "AI model"],
    flow: ["Question", "Retrieve", "Generate", "Answer"],
  },
];

export const STACK = [
  { key: "ai", title: "AI Models", items: ["OpenAI.", "Google Gemini.", "Claude."] },
  { key: "comms", title: "Communication", items: ["WhatsApp Business API.", "Telegram."] },
  {
    key: "google",
    title: "Google Workspace",
    items: ["Google Sheets.", "Google Drive.", "Gmail.", "Google Forms.", "Google Calendar."],
  },
  {
    key: "connect",
    title: "Automation and Connectivity",
    items: ["HTTP Request.", "REST APIs.", "Webhooks.", "JSON data mapping.", "Credentials and authentication."],
  },
];

export const COMPARISON: { feature: string; values: [string, string, string] }[] = [
  { feature: "AI Fundamentals", values: ["✓", "✓", "✓"] },
  { feature: "Prompt Engineering", values: ["✓", "✓", "✓"] },
  { feature: "n8n Fundamentals", values: ["✓", "✓", "✓"] },
  { feature: "First AI Agents", values: ["✓", "✓", "✓"] },
  { feature: "Advanced n8n Automation", values: ["—", "✓", "✓"] },
  { feature: "Advanced AI Agent Development", values: ["—", "✓", "✓"] },
  { feature: "Application Integrations", values: ["Basic", "Advanced", "Advanced"] },
  { feature: "Business AI Agents", values: ["Basic", "Advanced", "Advanced"] },
  { feature: "Multi-Agent Systems", values: ["—", "—", "✓"] },
  { feature: "RAG & Knowledge Bases", values: ["—", "—", "✓"] },
  { feature: "Advanced Workflow Orchestration", values: ["—", "—", "✓"] },
  { feature: "Voice AI Integration Concepts", values: ["—", "—", "✓"] },
  { feature: "AI Agency Development", values: ["—", "—", "✓"] },
  { feature: "Client Proposals & Portfolio", values: ["—", "—", "✓"] },
  { feature: "Capstone Project", values: ["Basic Projects", "Multiple Projects", "Full Capstone"] },
];

export const DELIVERY = [
  { k: "Duration", v: "4 Weeks." },
  { k: "Total programme period", v: "28 Days." },
  { k: "Mode", v: "On-site classroom training in Punganur." },
  { k: "Training style", v: "Practical, no-code-first, project-driven." },
  { k: "Core platform", v: "n8n." },
  { k: "Assessment", v: "Practical projects and live demonstrations." },
  { k: "Course certificate", v: "Course completion certificate subject to applicable completion requirements." },
];

export const FREE_CERTS = [
  { name: "Certificate of Enrollment", basis: "Joining an AAU course", when: "Course admission", short: "Enrollment" },
  { name: "Certificate of Participation", basis: "Participating in course classes", when: "Classroom participation", short: "Participation" },
  { name: "Certificate of Workshop Participation", basis: "Attending AAU workshops", when: "Workshop attendance", short: "Workshop Participation" },
  { name: "Certificate of Seminar Participation", basis: "Attending seminars", when: "Seminar attendance", short: "Seminar Participation" },
  { name: "Certificate of Learning Engagement", basis: "Completing learning activities", when: "Weekly assignments and activities", short: "Learning Engagement" },
  { name: "Certificate of Practical Participation", basis: "Participating in practical sessions", when: "Practical lab sessions", short: "Practical Participation" },
  { name: "Certificate of Community Participation", basis: "Participating in AAU student activities", when: "Student community activities", short: "Community Participation" },
  { name: "Certificate of Event Participation", basis: "Participating in AAU events and competitions", when: "Hackathons, competitions, and events", short: "Event Participation" },
];

export const FREE_CERT_POLICY = [
  "All eight participation certificates are free.",
  "Certificates are issued only when the relevant activity is completed.",
  "Digital certificates may include unique certificate IDs and QR verification where the certificate system supports it.",
  "Participation certificates do not require examination or guarantee a particular performance outcome.",
  "Course completion, achievement, proficiency, and competency certificates remain separate assessment-based credentials.",
];

export const PAID_CERTS = [
  { name: "Course Completion Certificate", req: "Complete course + final examination", fee: 150 },
  { name: "Certificate of Achievement", req: "Pass achievement assessment", fee: 250 },
  { name: "Skill Proficiency Certificate", req: "Practical skill examination", fee: 150 },
  { name: "Project Completion Certificate", req: "Submit and pass project evaluation", fee: 150 },
  { name: "Certificate of Competency", req: "Pass comprehensive competency test", fee: 150 },
  { name: "Certificate of Excellence", req: "Meet outstanding performance criteria", fee: 150 },
  { name: "Professional Development Certificate", req: "Complete advanced assessment", fee: 150 },
];

export const PAID_CERT_NOTES = [
  "Paid certificates are not included in the ₹4,999 January training offer.",
  "Buying the combo does not automatically guarantee that certificates will be issued.",
  "Each certificate still requires its applicable assessment and passing requirements.",
  "These are proposed AAU retail prices, not statutory or market-mandated rates.",
];

export const OFFER_CONDITIONS = [
  "The ₹4,999 promotion applies to the three training package levels in this January offer.",
  "It is one special promotional bundle — a single ₹4,999 payment, not three separate payments.",
  "No additional discounts apply beyond this offer.",
  "Paid assessment certificates are not included. The optional certificate combo is separate.",
  "The pre-booking deadline is fixed and is not extended automatically.",
];

export const FAQ = [
  {
    q: "What is this course about?",
    a: "It is a practical programme that teaches students to build AI agents, automate workflows, integrate business applications, and understand AI agency development using a no-code-first approach.",
  },
  {
    q: "Do I need programming knowledge?",
    a: "No. The core projects follow a no-code-first approach. Students learn visual configuration, integrations, APIs, JSON mapping, and webhooks without needing Python or JavaScript for the core projects.",
  },
  { q: "What is n8n?", a: "n8n is the central visual workflow automation platform used throughout the programme." },
  {
    q: "What is the difference between the three packages?",
    a: "Starter focuses on AI fundamentals and first AI agents. Professional introduces advanced agents, integrations, and business automation. Agency Mastery adds multi-agent systems, RAG, advanced business automation, and AI agency development.",
  },
  {
    q: "What is the January offer?",
    a: "The special January offer provides access to all three training package levels for ₹4,999, subject to the stated offer conditions and availability.",
  },
  {
    q: "Are certificates free?",
    a: "Eight participation certificates are free when the relevant participation requirements are met. Optional assessment-based certificates have separate fees.",
  },
  {
    q: "Is the paid certificate combo included in the training offer?",
    a: "No. The paid assessment certificate combo is optional and separate from the January training offer.",
  },
  {
    q: "Are API subscriptions and hosting included?",
    a: "Third-party API usage, cloud hosting, subscriptions, and other external services may involve separate charges.",
  },
  {
    q: "Where will the training take place?",
    a: "On-site classroom training at Alpha Auron Academy, Punganur, Andhra Pradesh.",
  },
  { q: "What is the duration?", a: "Four weeks, covering the January 1–28, 2027 batch period." },
  {
    q: "How many classroom hours are scheduled?",
    a: "Three hours per day, three days per week, for 36 scheduled classroom hours across four weeks.",
  },
  {
    q: "Will I build real projects?",
    a: "The programme is project-driven. Students work on practical AI agents and automation workflows according to their selected package.",
  },
  {
    q: "Will this course guarantee an AI agency business or income?",
    a: "No. The programme teaches technical and business development skills. Business success, clients, income, and employment are not guaranteed.",
  },
  {
    q: "How can I enrol?",
    a: "Complete the admission enquiry form and contact the Alpha Auron Academy admissions team through WhatsApp.",
  },
];
