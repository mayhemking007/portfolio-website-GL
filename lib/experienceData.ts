type Contribution = {
  icon: "database" | "plug" | "search" | "shield" | "shieldCheck";
  title: string;
  description: string | { before: string; outcome: string; after: string };
};

type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  companyLogo: string;
  period: string;
  employmentType: string;
  current: boolean;
  project: { name: string; description: string };
  techStack: readonly { name: string; iconSlug?: string }[];
  impact: readonly { value: string; label: string }[];
  contributions: readonly Contribution[];
};

export const EXPERIENCE_ENTRIES: readonly ExperienceEntry[] = [
  {
    id: "tcs",
    role: "Web Developer",
    company: "Tata Consultancy Services",
    companyLogo: "/photos/tcs-logo.jpg",
    period: "February 2025 — Present",
    employmentType: "Full-time",
    current: true,
    project: {
      name: "Government e-Marketplace (GeM)",
      description:
        "I develop and maintain backend workflows across 350+ service categories on GeM, a government procurement platform handling millions of annual transactions. In a two-engineer team, I work with cross-functional teams to deliver business requirements, investigate production issues, identify root causes, and ship reliable releases.",
    },
    techStack: [
      { name: "Ruby on Rails", iconSlug: "rubyonrails" },
      { name: "AngularJS" },
      { name: "JavaScript", iconSlug: "javascript" },
      { name: "MySQL", iconSlug: "mysql" },
      { name: "Apache Solr", iconSlug: "apachesolr" },
      { name: "Docker", iconSlug: "docker" },
      { name: "Git", iconSlug: "git" },
      { name: "Linux", iconSlug: "linux" },
      { name: "Kibana", iconSlug: "kibana" },
    ],
    impact: [
      { value: "350+", label: "Service categories supported" },
      { value: "~70%", label: "Reduction in client-side manipulation cases" },
      { value: "100%", label: "Reduction in observed duplicate cases" },
    ],
    contributions: [
      {
        icon: "database",
        title: "Data Integrity & Idempotency",
        description: {
          before: "Built deterministic hash-based idempotency into certificate creation, improving data consistency and achieving a ",
          outcome: "100% reduction in observed duplicate cases",
          after: " since deployment.",
        },
      },
      {
        icon: "shieldCheck",
        title: "Backend Validation & Security",
        description: {
          before: "Redesigned server-side pricing, catalog, and checkout validation to enforce business rules and protect transaction integrity, ",
          outcome: "reducing client-side manipulation cases by approximately 70%",
          after: ".",
        },
      },
      {
        icon: "search",
        title: "Search & Discovery",
        description:
          "Built search and filtering workflows in Apache Solr with policy-driven seller eligibility filters and randomized tie-breaking for equally priced listings.",
      },
      {
        icon: "plug",
        title: "External API Integration",
        description:
          "Integrated a third-party certificate verification API with cross-system validation, response transformation, structured error handling, and persistent audit logging for reliable, traceable verification.",
      },
      {
        icon: "shield",
        title: "Procurement Policy Enforcement",
        description:
          "Enforced service-level weekly and monthly purchasing restrictions on the server to uphold procurement policies and prevent unauthorized transactions during purchasing workflows.",
      },
    ],
  },
];
