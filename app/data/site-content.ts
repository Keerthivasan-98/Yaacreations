import articleData from "./articles.json";
import galleryData from "./gallery.json";
import productData from "./products.json";

export interface ServiceItem {
  id: string;
  no: string;
  title: string;
  shortTitle: string;
  summary: string;
  highlights: string[];
  category: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  features: { title: string; text: string }[];
  benefits: string[];
  availability: string;
  stores: { href: string; label: string }[];
  website: string;
  image: { src: string; w: number; h: number; alt: string };
}

export interface IndustryItem {
  name: string;
  focus: string;
  detail: string;
}

export interface TechCategory {
  id: string;
  label: string;
  items: { name: string; note: string }[];
}

export interface OfficeLocation {
  region: string;
  role: string;
  address?: string;
  phone: string;
  phoneHref: string;
  email: string;
}

export const siteMeta = {
  brand: "Yaa Creations",
  tagline: "Custom Software & AI Engineering",
  founded: 2019,
  emailGeneral: "info@yaacreations.com",
  emailSales: "sales@yaacreations.com",
  emailCareers: "hr@yaacreations.com",
  primaryPhone: "+91 9080185828",
  primaryPhoneHref: "tel:+919080185828",
  socials: [
    { name: "LinkedIn", href: "https://www.linkedin.com/company/yaa-creations/about/" },
    { name: "Instagram", href: "https://www.instagram.com/yaacreations.2019/" },
    { name: "Facebook", href: "https://www.facebook.com/YaaCreations.2017" },
  ],
};

export const achievements = [
  { value: "100+", label: "Successful Projects", detail: "Across healthcare, finance, retail & enterprise" },
  { value: "95%", label: "Client Satisfaction", detail: "Built on transparent sprints & long-term support" },
  { value: "7", label: "Industry Sectors", detail: "Healthcare, finance, retail, education and more" },
  { value: "2019", label: "Established", detail: "Serving India, Singapore & Canada" },
];

export const heroDomains = [
  {
    id: "ai-ml",
    label: "AI & Automation",
    eyebrow: "INTELLIGENT WORKFLOWS",
    headline: "Custom AI & ML integrated directly into business operations",
    description:
      "Automate repetitive workflows, surface predictive insights, and embed tailored machine learning models into your existing enterprise stack.",
    pipeline: ["Data Ingestion", "Model Inference", "Workflow Automation", "Decision Insights"],
    statValue: "24/7",
    statLabel: "Automated intelligent pipelines",
  },
  {
    id: "healthcare",
    label: "Healthcare Systems",
    eyebrow: "CLINICAL PLATFORMS",
    headline: "Connected patient, appointment & clinical operations software",
    description:
      "Streamline multi-department clinical workflows, patient scheduling, and telemedicine experiences with security-first architecture.",
    pipeline: ["Patient Intake", "Smart Scheduling", "Clinical Records", "Care Analytics"],
    statValue: "All-in-One",
    statLabel: "Clinical & patient management",
  },
  {
    id: "finance",
    label: "Finance & Banking",
    eyebrow: "FINTECH & ENTERPRISE",
    headline: "Resilient platforms for banking, investment & retail scale",
    description:
      "Engineer high-integrity web and mobile applications built for regulated financial workflows, real-time transactions, and long-term scale.",
    pipeline: ["Identity & Auth", "Core Ledger APIs", "Real-Time Sync", "Audit & Monitoring"],
    statValue: "99.9%",
    statLabel: "Reliability-focused cloud architecture",
  },
];

export const services: ServiceItem[] = [
  {
    id: "ai-ml",
    no: "01",
    title: "AI & Machine Learning Development",
    shortTitle: "AI / ML",
    category: "Applied Intelligence",
    summary: "Generative AI, chatbots, predictive models and AI integration built around your data.",
    highlights: ["Generative AI and RAG","Machine learning models","NLP and computer vision","AI integration"],
  },
  {
    id: "custom-software",
    no: "02",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    category: "Core Engineering",
    summary: "Bespoke enterprise applications, ERP and CRM systems and legacy modernisation.",
    highlights: ["Enterprise applications","Legacy modernisation"],
  },
  {
    id: "web-apps",
    no: "03",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    category: "Cloud & Web",
    summary: "Enterprise web platforms, SaaS products and e-commerce applications.",
    highlights: ["Web applications","Enterprise web platforms","E-commerce","SaaS development"],
  },
  {
    id: "mobile-apps",
    no: "04",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    category: "iOS & Android",
    summary: "Native and cross-platform apps for iOS and Android.",
    highlights: ["Native apps","Cross-platform apps","Enterprise mobility"],
  },
  {
    id: "ui-ux",
    no: "05",
    title: "UI/UX Design",
    shortTitle: "UI / UX Design",
    category: "Product Design",
    summary: "Research, product strategy and interfaces that make complex tasks simple.",
    highlights: ["UX research","UI design","Product design strategy"],
  },
  {
    id: "automation",
    no: "06",
    title: "Business Process Automation",
    shortTitle: "Automation",
    category: "Operations",
    summary: "Replace manual, repetitive work with connected, auditable workflows.",
    highlights: ["Workflow automation","Document processing","System integration"],
  },
  {
    id: "cloud",
    no: "07",
    title: "Cloud Solutions & Integration",
    shortTitle: "Cloud & Integration",
    category: "Infrastructure",
    summary: "Cloud architecture, migration, DevOps and API integrations.",
    highlights: ["Architecture and migration","DevOps","API integration"],
  },
  {
    id: "maintenance",
    no: "08",
    title: "Maintenance & Support",
    shortTitle: "Support",
    category: "Reliability",
    summary: "Monitoring, patching, security upkeep and technical support.",
    highlights: ["Proactive monitoring","Patch management","Security maintenance","Technical support"],
  },
  {
    id: "staff-augmentation",
    no: "09",
    title: "Staff Augmentation",
    shortTitle: "Dedicated Talent",
    category: "Team Scaling",
    summary: "Dedicated developers, designers and QA who join your team.",
    highlights: ["Software development","Design and QA","Cloud and data"],
  },
];

export const products: ProductItem[] = productData;

export const industries: IndustryItem[] = [
  {
    name: "Healthcare",
    focus: "Telemedicine & Patient Management",
    detail: "Clinical platforms, appointment engines, and digital patient journeys.",
  },
  {
    name: "Finance & Banking",
    focus: "Mobile Banking & Investment Platforms",
    detail: "Secure transaction interfaces, portfolio tools, and automated reporting.",
  },
  {
    name: "Retail & Commerce",
    focus: "E-Commerce & Customer Engagement",
    detail: "Omnichannel storefronts, inventory sync, and personalized shopping UX.",
  },
  {
    name: "Education",
    focus: "Learning Portals & Campus Systems",
    detail: "Interactive LMS platforms, student workflows, and digital classrooms.",
  },
  {
    name: "Logistics",
    focus: "Live Tracking & Fleet Management",
    detail: "Dispatch dashboards, route visibility, and real-time operational alerts.",
  },
  {
    name: "Hospitality",
    focus: "Booking Engines & Guest Services",
    detail: "Reservation flows, property operations, and seamless guest touchpoints.",
  },
  {
    name: "Real Estate",
    focus: "Property Listings & Virtual Tours",
    detail: "High-converting search portals, CRM pipelines, and interactive showcases.",
  },
];

export const techCategories: TechCategory[] = [
  {
    id: "all",
    label: "All Stack",
    items: [
      { name: "React", note: "Frontend" },
      { name: "Angular", note: "Frontend" },
      { name: ".NET", note: "Backend" },
      { name: "Node.js", note: "Backend" },
      { name: "React Native", note: "Mobile" },
      { name: "Flutter", note: "Mobile" },
      { name: "AWS", note: "Cloud" },
      { name: "Azure", note: "Cloud" },
      { name: "Google Cloud", note: "Cloud" },
      { name: "PostgreSQL", note: "Database" },
      { name: "MongoDB", note: "Database" },
      { name: "MySQL", note: "Database" },
      { name: "Python", note: "AI & Backend" },
      { name: "Java", note: "Enterprise" },
      { name: "C#", note: "Enterprise" },
      { name: "JavaScript", note: "Full-Stack" },
      { name: "PHP", note: "Web" },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    items: [
      { name: "React", note: "Modern interactive web UIs" },
      { name: "Angular", note: "Enterprise single-page apps" },
      { name: ".NET", note: "High-reliability enterprise services" },
      { name: "Node.js", note: "Scalable APIs & real-time backends" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud Platforms",
    items: [
      { name: "AWS", note: "Elastic compute, storage & serverless" },
      { name: "Azure", note: "Enterprise cloud & .NET workloads" },
      { name: "Google Cloud", note: "Data pipelines, AI & Kubernetes" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    items: [
      { name: "React Native", note: "Unified iOS & Android delivery" },
      { name: "Flutter", note: "High-FPS cross-platform apps" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    items: [
      { name: "PostgreSQL", note: "Transactional integrity & analytics" },
      { name: "MongoDB", note: "Flexible document-scale storage" },
      { name: "MySQL", note: "Proven relational performance" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    items: [
      { name: "Python", note: "AI/ML models & automation" },
      { name: "JavaScript", note: "Full-stack web ecosystems" },
      { name: "Java", note: "Mission-critical backend systems" },
      { name: "C#", note: "Typed enterprise platforms" },
      { name: "PHP", note: "Web portals & CMS integrations" },
    ],
  },
];

export const whyChoosePoints = [
  { title: "Business-focused engineering", detail: "Every technical decision is tied back to the outcome you are paying for." },
  { title: "Experienced technical professionals", detail: "Engineers, designers, cloud specialists, QA, project managers and business analysts." },
  { title: "Custom-built solutions", detail: "Software shaped around your workflow, not the other way round." },
  { title: "Transparent communication", detail: "Clear scope, regular demos and early warning when something changes." },
  { title: "Scalable architecture", detail: "Foundations that handle more users, data and integrations as you grow." },
  { title: "Security-focused development", detail: "Access control, data protection and patching considered from the start." },
  { title: "Long-term technology partnership", detail: "We stay on after launch to support, measure and improve." },
];

export const teamDisciplines = [
  "Software Engineers",
  "UX / UI Designers",
  "Cloud & Infrastructure Experts",
  "Quality Assurance Specialists",
  "Project Management Professionals",
  "Strategic Business Analysts",
];

export const offices: OfficeLocation[] = [
  {
    region: "India · Development Center",
    role: "Engineering & Delivery Hub",
    address: "3rd Floor, Kendy Plaza, TVS Street, V. Nagar, Rasipuram, Namakkal – 637 408",
    phone: "+91 9080185828",
    phoneHref: "tel:+919080185828",
    email: "info@yaacreations.com",
  },
  {
    region: "India · Registered Office",
    role: "Corporate & Administration",
    address: "No. 108 Marutham Paradise Apartment, Urapakkam, Chennai – 603210",
    phone: "+91 9080185828",
    phoneHref: "tel:+919080185828",
    email: "info@yaacreations.com",
  },
  {
    region: "Canada · Sales",
    role: "North America Client Relations",
    phone: "+1 (819) 678-3604",
    phoneHref: "tel:+18196783604",
    email: "sales@yaacreations.com",
  },
  {
    region: "Singapore · Sales",
    role: "APAC Client Relations",
    phone: "+65 9380 1745",
    phoneHref: "tel:+6593801745",
    email: "sales@yaacreations.com",
  },
];

/* ---- Content synced from the live yaacreations.com site ---- */

export const LIVE_SITE = "https://yaacreations.com";

export const aiCapabilities = [
  { title: "Custom AI Solutions", detail: "Smart assistants, fraud detection, and predictive modeling built around your data." },
  { title: "Machine Learning Models", detail: "Supervised, unsupervised, and reinforcement learning models trained for your use case." },
  { title: "Natural Language Processing", detail: "Chatbots, voice recognition, translation, and sentiment analysis." },
  { title: "Computer Vision", detail: "Facial recognition, object detection, and automated visual inspection." },
  { title: "Predictive Analytics", detail: "Forecast demand and customer behaviour to plan with confidence." },
  { title: "AI Integration & Deployment", detail: "From model training to real-time deployment inside your existing systems." },
];

export const aiTools = [
  "OpenAI", "ChatGPT", "Gemini", "CoPilot", "LangChain", "Ollama", "Meta AI", "TensorFlow",
  "Snowflake", "Databricks", "Alteryx", "Cursor", "Llama", "LiteLLM", "FastAPI", "Apache Kafka",
];

export const blogPosts = articleData;

export const galleryItems = galleryData;

export const processSteps = [
  { title: "Discovery & Consultation", text: "We learn your business, users and goals, and agree what success looks like." },
  { title: "Requirement Analysis", text: "Scope, priorities, risks and architecture are written down before code is." },
  { title: "UI/UX Design", text: "Journeys, wireframes and prototypes you can click through and challenge." },
  { title: "Development & Engineering", text: "Iterative builds with regular demos and visible progress." },
  { title: "Testing & Quality Assurance", text: "Functional, performance and security checks before anything ships." },
  { title: "Deployment", text: "Planned releases to cloud or on-premise environments, with rollback ready." },
  { title: "Maintenance & Continuous Improvement", text: "Monitoring, updates and new features as your business changes." },
];

export const legalLinks = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms-and-conditions" },
];

export const values = [
  { title: "Strategic partnership", detail: "We act as a technology partner, not just a supplier." },
  { title: "Industry understanding", detail: "Solutions start from how your sector really works." },
  { title: "Innovative problem-solving", detail: "New technology where it earns its place." },
  { title: "Business alignment", detail: "Technology decisions follow business objectives." },
  { title: "Continuous evolution", detail: "We keep learning, and keep your systems current." },
];

export const teamRoles = [
  { title: "Software Engineers", detail: "Back-end, front-end and mobile development." },
  { title: "UX/UI Designers", detail: "Research, prototypes and interface design." },
  { title: "Cloud & Infrastructure Experts", detail: "Architecture, deployment and operations." },
  { title: "Quality Assurance Specialists", detail: "Testing and release confidence." },
  { title: "Project Managers", detail: "Planning, communication and delivery." },
  { title: "Business Analysts", detail: "Turning goals into clear requirements." },
];

export const journey = [
  { when: "2019", text: "YAA Creations is established and begins delivering custom software." },
  { when: "Our products", text: "Alongside client work, we build and run software under our own product names." },
  { when: "Today", text: "100+ successful projects, with a development centre in Rasipuram and clients across India, Singapore and Canada." },
];

export const pressFigures = [
  { value: "₹1.5 Cr", label: "Worth of projects in 2025" },
  { value: "26", label: "People on the team" },
  { value: "7", label: "Countries with clients" },
  { value: "2", label: "Laptops it started with, on ₹1 lakh" },
];

export const pressArticles = [
  {
    outlet: "YourStory", date: "16 September 2026", title: "From a Namakkal village to seven countries",
    text: "An interview with the founder about building a software company outside the big IT cities.",
    image: "/images/press/yourstory.webp", alt: "YourStory cover with the Yaa Creations logo",
    href: "https://yourstory.com/2026/09/yaa-creations-namakkal-software-startup-rs-1-5-crore-revenue",
  },
  {
    outlet: "The Times of India", date: "11 November 2026", title: "A farmer’s son and a software company in Namakkal",
    text: "The route from a nine-year career in Chennai to a team working from Rasipuram.",
    image: "/images/press/times-of-india.webp", alt: "Eswaran Arumugam speaking at a lectern",
    href: "https://timesofindia.indiatimes.com/life-style/people/a-farmers-son-watched-his-villages-fortunes-depend-on-farming-today-his-namakkal-software-company-has-26-employees-clients-in-seven-countries-and-rs-1-5-crore-in-annual-project-revenue/articleshow/135701684.cms",
  },
  {
    outlet: "The Economic Times", date: "11 November 2026", title: "From two laptops to a Rs 1.5-crore software business",
    text: "How the company restarted near the founder’s village and grew its project work year on year.",
    image: "/images/press/economic-times.webp", alt: "Eswaran Arumugam among coconut palms",
    href: "https://m.economictimes.com/news/new-updates/farmers-son-from-small-tamil-nadu-village-builds-rs-1-5-crore-software-business-after-quitting-nine-year-chennai-it-career-starting-with-just-two-laptops/articleshow/135726070.cms",
  },
];

export const publicSectorWork = [
  { client: "Tiruppur Municipal Corporation", text: "A survey of Class 10 and 12 government school students, covering results, subject preferences and higher-education plans." },
  { client: "Salem Medical College Hospital", text: "A QR-code identification system for patient attendants, recording who enters and leaves the hospital." },
];

export const faqs = [
  {
    "q": "What does YAA Creations do?",
    "a": "YAA Creations is a software engineering company that builds AI and machine learning solutions, custom software, web and mobile applications, UI/UX design and business process automation, and provides maintenance, support and staff augmentation."
  },
  {
    "q": "Where is YAA Creations located?",
    "a": "The registered office is in Urapakkam, Chennai, and the development centre is in Rasipuram, Namakkal, both in Tamil Nadu, India. Sales contacts are available in Canada and Singapore."
  },
  {
    "q": "When was YAA Creations founded?",
    "a": "YAA Creations was established in 2019."
  },
  {
    "q": "Which industries does YAA Creations serve?",
    "a": "Healthcare, finance and banking, retail and e-commerce, education, logistics, hospitality and real estate."
  },
  {
    "q": "What products does YAA Creations offer?",
    "a": "Yaa Connect (HRMS), DocMotez (healthcare management), Doc DentQ (dental clinics), TurfyLock (sports turf booking) and AARUDAM AI (astrology). Each is described on our Products page."
  },
  {
    "q": "How much does a software project cost?",
    "a": "Cost depends on scope, integrations, platforms and timeline. Share your requirements through the contact form and we will scope the work before quoting."
  },
  {
    "q": "Who owns the code you build for us?",
    "a": "Under our terms, the client owns the intellectual property in custom deliverables once fees are paid in full, as set out in the project agreement. Third-party and open-source components, and our pre-existing tools, remain with their owners."
  },
  {
    "q": "Do you support software after launch?",
    "a": "Yes. Maintenance and support covers monitoring, technical support, patch management, security maintenance and ongoing improvements."
  },
  {
    "q": "Can you add developers to our existing team?",
    "a": "Yes. Staff augmentation covers software development, design and UX, QA, cloud and infrastructure, and data and analytics roles."
  }
];
