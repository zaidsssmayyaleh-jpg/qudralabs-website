export const company = {
  name: "Qudra Labs",
  tagline: "Production AI, built by senior practitioners.",
  description:
    "Qudra Labs is a founder-led AI consultancy. We design, build, and ship production AI systems for enterprise and government across the United States and the Arab world.",
  email: "hello@qudralabs.ai",
  partnersEmail: "partners@qudralabs.ai",
  locations: ["Dallas, Texas"],
  linkedin: "https://www.linkedin.com/company/qudralabs",
};

/**
 * Honest descriptors only. A brand-new firm doesn't claim metrics it
 * hasn't earned. Founder credentials and approach replace the
 * fabricated "47 Fortune 500 engagements" of the template.
 */
export const stats = [
  { value: "Founder-led", label: "every engagement" },
  { value: "Senior bench", label: "no juniors on critical paths" },
  { value: "Production-first", label: "demos are not deliverables" },
  { value: "Bilingual", label: "English · Arabic native" },
];

export const pillars = [
  {
    id: "operations",
    eyebrow: "01",
    title: "AI in Business Operations",
    summary:
      "Deploy AI agents and copilots into the daily flow of marketing, sales, HR, finance, procurement, and industry-specific operations.",
    capabilities: [
      {
        group: "Domain-agnostic functions",
        items: [
          "Marketing content, sentiment, and image production",
          "Sales prospecting and customer support copilots",
          "Procurement, contracting, and knowledge management",
          "Recruiting, interviewing, and HR support",
          "Finance, planning, forecasting, and invoice processing",
        ],
      },
      {
        group: "Industry-specific applications",
        items: [
          "Financial services, KYC, KYB, new product development",
          "Retail merchandising, pricing, and assortment",
          "Healthcare clinical notes, drug development, claims",
          "Consumer goods product development and DRM",
          "Travel and transportation booking and assistance",
          "Quick-service restaurants, ordering, supply chain",
        ],
      },
    ],
    relatedCaseSlugs: [],
  },
  {
    id: "product",
    eyebrow: "02",
    title: "AI as a Product",
    summary:
      "Ship customer-facing AI products that become the brand. From shopping assistants to clinical copilots, we own the full build.",
    capabilities: [
      {
        group: "Domain-agnostic products",
        items: [
          "Marketing automation systems",
          "Sales and customer support copilots",
          "Procurement and contracting agents",
          "HR and recruitment platforms",
          "Finance and accounting workflow products",
        ],
      },
      {
        group: "Domain-specific products",
        items: [
          "Real-estate and insurance shopping agents",
          "Retail and healthcare assistants",
          "Beauty and CPG product stewards",
          "Consumer travel and booking systems",
          "Quick-service ordering and digital steward",
        ],
      },
    ],
    relatedCaseSlugs: [],
  },
  {
    id: "technology",
    eyebrow: "03",
    title: "AI in Technology",
    summary:
      "Modernize how your engineering org builds, ships, and operates software. We embed AI into the development lifecycle and across legacy estates.",
    capabilities: [
      {
        group: "Software development lifecycle",
        items: [
          "Project intake and requirements design",
          "Creative and software design copilots",
          "Development acceleration and pair programming",
          "Quality engineering and test automation",
          "DevSecOps and policy-as-code",
        ],
      },
      {
        group: "Application discovery and delivery intelligence",
        items: [
          "Knowledge base extraction",
          "Architecture documentation",
          "Incident and root-cause analysis",
        ],
      },
      {
        group: "Architecture modernization",
        items: [
          "Code conversion and remediation",
          "Configuration and data migration",
          "Mainframe and legacy modernization",
        ],
      },
    ],
    relatedCaseSlugs: [],
  },
] as const;

export const engagementModels = [
  {
    title: "Strategy Advisory",
    description:
      "Executive-level guidance on AI portfolio, operating model, governance, and capability roadmap. Engagements run 6 to 16 weeks.",
    duration: "6 to 16 weeks",
    pillars: ["Technology", "Operations", "Product"],
  },
  {
    title: "Custom AI Builds",
    description:
      "End-to-end design and engineering of production AI systems, from data architecture through model selection, evaluation, and deployment.",
    duration: "3 to 12 months",
    pillars: ["Technology", "Operations", "Product"],
  },
  {
    title: "Transformation Programs",
    description:
      "Multi-quarter programs that combine strategy, build, and change enablement to deploy AI at scale across business units.",
    duration: "12 to 36 months",
    pillars: ["Operations", "Product"],
  },
  {
    title: "Fractional CAIO",
    description:
      "Embedded AI leadership for organizations not yet ready for a full-time hire. Monthly retainer with dedicated principal.",
    duration: "Open-ended retainer",
    pillars: ["Strategy"],
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  pillar: string;
  title: string;
  summary: string;
  hero: string;
  metrics: { value: string; label: string }[];
  challenge: string;
  approach: string[];
  outcome: string;
  duration: string;
  stack: string[];
};

/**
 * Case studies are intentionally empty until we have a deployed,
 * client-approved engagement to publish. Active engagements are
 * referenced on the home page without fabricating outcomes.
 */
export const caseStudies: CaseStudy[] = [];

/**
 * Active engagement reference, surfaced on the home page in place of
 * fabricated client logos.
 */
export const activeEngagements = [
  {
    name: "Greater Amman Municipality",
    nameAr: "أمانة عمّان الكبرى",
    domain: "Government infrastructure",
    description:
      "Permit verification AI for building approvals. Native Arabic interface, local regulation engine.",
    status: "Active deployment",
  },
];

export const testimonials: { quote: string; author: string; org: string }[] = [];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  location: string;
  focus: string;
  linkedin?: string;
  image?: string;
};

export const team: TeamMember[] = [
  {
    name: "Alaa Inmair",
    role: "Founder",
    bio: "Alaa founded Qudra after more than a decade building and shipping production AI inside Fortune 500 companies. He leads strategy, engineering, and client partnership.",
    location: "Dallas, Texas",
    focus: "Strategy · Engineering · Client partnership",
    linkedin: "https://www.linkedin.com/in/alaainmair/",
    image: "/team/alaa.jpg",
  },
];

export const beliefs = [
  {
    title: "Capability, not slideware.",
    body: "Strategy without engineering produces shelfware. Every Qudra engagement leaves you with running systems your team owns and operates.",
  },
  {
    title: "Built with you, not for you.",
    body: "We embed alongside your people. Knowledge transfer is engineered into how we work. By the end of an engagement, your team is leading the next one.",
  },
  {
    title: "Production is the only proof.",
    body: "We measure ourselves by what runs in production and what shows up in your numbers. Demos and prototypes are starting points, never deliverables.",
  },
  {
    title: "Rigor at the speed of a startup.",
    body: "Enterprise AI lives or dies by evaluation, governance, and operational excellence. We bring all three, without the multi-year timelines those words usually imply.",
  },
];

/**
 * Long-form versions for the About page. Figures are honest
 * qualitative descriptors rather than fabricated metrics.
 */
export const beliefsLong = [
  {
    title: "Capability, not slideware.",
    body: "We have spent careers watching strategy decks pile up while production stayed broken. The point of an engagement is not to produce a deliverable, it is to leave behind a system that earns its keep, runs without us, and your team can hand to the next leader.",
    figure: { value: "Ship", label: "every engagement ends in production" },
  },
  {
    title: "Built with you, not for you.",
    body: "Qudra teams embed with yours. Standups, code reviews, design crit, evaluation review, all in one room. We document as we go and pair with your engineers so the institutional knowledge stays inside your walls when we leave.",
    figure: { value: "Pair", label: "with your team, not in parallel" },
  },
  {
    title: "Production is the only proof.",
    body: "We do not count demos. Each engagement defines what it means to be in production for your business, with metrics, on real traffic, under your governance. That is the bar we hold ourselves to.",
    figure: { value: "Measure", label: "what production actually does" },
  },
  {
    title: "Rigor at the speed of a startup.",
    body: "Enterprise AI demands evaluation harnesses, governance reviews, and observability. None of that requires a multi-year timeline. We bring the rigor a regulated client needs and the cadence a founder respects.",
    figure: { value: "Fast", label: "without sacrificing rigor" },
  },
];
