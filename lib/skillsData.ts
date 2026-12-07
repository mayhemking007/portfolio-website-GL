type Skill = { name: string; logo?: string };

const simpleIcons = "https://cdn.simpleicons.org";
const devicon = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";

const SKILLS = {
  typescript: { name: "TypeScript", logo: `${simpleIcons}/typescript/3178c6/60a5fa` },
  javascript: { name: "JavaScript", logo: `${simpleIcons}/javascript/8a6800/f7df1e` },
  ruby: { name: "Ruby", logo: `${simpleIcons}/ruby/cc342d/f87171` },
  cpp: { name: "C++", logo: `${simpleIcons}/cplusplus/00599c/60a5fa` },
  node: { name: "Node.js", logo: `${simpleIcons}/nodedotjs/387b32/75bd64` },
  express: { name: "Express.js", logo: `${simpleIcons}/express/475569/cbd5e1` },
  rails: { name: "Ruby on Rails", logo: `${simpleIcons}/rubyonrails/cc0000/f87171` },
  nest: { name: "NestJS", logo: `${simpleIcons}/nestjs/ca204b/f47291` },
  postgres: { name: "PostgreSQL", logo: `${simpleIcons}/postgresql/336791/84b6df` },
  mysql: { name: "MySQL", logo: `${simpleIcons}/mysql/4479a1/7db6dc` },
  redis: { name: "Redis", logo: `${simpleIcons}/redis/b92e2a/f87171` },
  mongodb: { name: "MongoDB", logo: `${simpleIcons}/mongodb/237a42/69d391` },
  elasticsearch: { name: "Elasticsearch", logo: `${simpleIcons}/elasticsearch/007d78/53d6ca` },
  solr: { name: "Apache Solr", logo: `${simpleIcons}/apachesolr/b84328/f88b73` },
  pgvector: { name: "pgvector" },
  hybridSearch: { name: "Hybrid Search" },
  rag: { name: "Retrieval-Augmented Generation (RAG)" },
  embeddings: { name: "Embeddings" },
  memory: { name: "Conversational Memory" },
  evaluation: { name: "LLM Evaluation" },
  kafka: { name: "Apache Kafka", logo: `${simpleIcons}/apachekafka/475569/cbd5e1` },
  bullmq: { name: "BullMQ", logo: "https://bullmq.io/images/favicon.ico" },
  docker: { name: "Docker", logo: `${simpleIcons}/docker/146fba/60a5fa` },
  linux: { name: "Linux", logo: `${simpleIcons}/linux/8a6800/fcc624` },
  aws: { name: "AWS", logo: `${devicon}/amazonwebservices/amazonwebservices-original-wordmark.svg` },
  cicd: { name: "CI/CD", logo: `${simpleIcons}/githubactions/306cbe/79aef7` },
  prometheus: { name: "Prometheus", logo: `${simpleIcons}/prometheus/bc4227/f98b71` },
  grafana: { name: "Grafana", logo: `${simpleIcons}/grafana/a94d00/ff953f` },
  kibana: { name: "Kibana", logo: `${simpleIcons}/kibana/a92159/f477ac` },
  git: { name: "Git", logo: `${simpleIcons}/git/b6402b/ff8069` },
  react: { name: "React.js", logo: `${simpleIcons}/react/087d97/61dafb` },
  next: { name: "Next.js", logo: `${simpleIcons}/nextdotjs/475569/cbd5e1` },
  angularjs: { name: "AngularJS", logo: `${devicon}/angularjs/angularjs-original.svg` },
} satisfies Record<string, Skill>;

export type SkillKey = keyof typeof SKILLS;

export const SKILLS_SECTIONS = [
  { icon: "server", title: "Backend engineering", skills: ["node", "express", "rails", "nest"] },
  { icon: "code", title: "Languages", skills: ["typescript", "javascript", "ruby", "cpp"] },
  { icon: "database", title: "Databases & caching", skills: ["postgres", "mysql", "redis", "mongodb"] },
  { icon: "search", title: "Search & retrieval", skills: ["elasticsearch", "solr", "pgvector", "hybridSearch"] },
  { icon: "sparkles", title: "AI & LLM systems", skills: ["rag", "embeddings", "memory", "evaluation"] },
  { icon: "queue", title: "Messaging & queues", skills: ["kafka", "bullmq"] },
  { icon: "activity", title: "Infrastructure & observability", skills: ["docker", "linux", "aws", "cicd", "prometheus", "grafana", "kibana", "git"] },
  { icon: "browser", title: "Frontend", skills: ["react", "next", "angularjs"] },
] as const satisfies readonly { icon: string; title: string; skills: readonly SkillKey[] }[];

export const ENGINEERING_CONCEPTS = [
  "REST API Design",
  "Event-driven Architecture",
  "Idempotency",
  "Asynchronous Processing",
  "Caching Strategies",
  "Database Indexing",
];

export function getSkill(key: SkillKey): Skill {
  return SKILLS[key];
}
