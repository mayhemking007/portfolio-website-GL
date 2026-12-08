import { MAINTAINED_PROJECTS } from "./openSourceData";

type ProjectLink = { label: string; url: string; kind: "github" | "site" | "package" | "docs" | "play" };
type ProjectImage = { src: string; width: number; height: number; alt: string; caption: string };
export type Flow = { title: string; steps: readonly string[]; topics?: readonly string[]; note?: string };

export type Project = {
  name: string;
  subtitle: string;
  type: string;
  role?: string;
  logo?: string;
  description: string;
  links: readonly ProjectLink[];
  highlights?: readonly { value: string; label: string }[];
  stack: readonly string[];
  overview: string;
  flows?: readonly Flow[];
  architectureImage?: ProjectImage;
  capabilities?: readonly string[];
  decisions?: readonly { title: string; description: string }[];
  screenshots?: readonly ProjectImage[];
  examples?: readonly { label: string; language: "bash" | "typescript"; code: string }[];
};

const memoGrafter = MAINTAINED_PROJECTS[0];

const projects: Readonly<Partial<Record<string, Project>>> = {
  [memoGrafter.contentPath]: {
    name: memoGrafter.name,
    subtitle: "Graph-backed conversational memory for TypeScript",
    type: "Open-source library",
    role: memoGrafter.role,
    logo: memoGrafter.logo,
    description: "MemoGrafter turns conversations and raw text into structured memory. Applications can recall relevant facts and transfer selected context between chatbots or sessions.",
    links: [
      { label: "GitHub", url: memoGrafter.repositoryUrl, kind: "github" },
      { label: "Website", url: memoGrafter.websiteUrl, kind: "site" },
      { label: "npm", url: "https://www.npmjs.com/package/memo-grafter", kind: "package" },
      { label: "Documentation", url: "https://memografter.com/docs", kind: "docs" },
      { label: "Playground", url: "https://mgplayground-green.vercel.app", kind: "play" },
    ],
    highlights: [
      { value: "3", label: "Built-in LLM providers" },
      { value: "5", label: "Structured memory types" },
      { value: "Graph-aware", label: "Recall and memory grafting" },
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "pgvector", "BullMQ", "Redis"],
    overview: "Long conversations can outgrow a model's context window. MemoGrafter keeps durable memory outside the prompt and retrieves the relevant portions at inference time. I maintain the library, its developer tooling, documentation, and releases.",
    flows: [
      { title: "Ingestion", steps: ["Conversation or raw text", "Topic segmentation", "Atomic memory extraction", "Graph persistence"], note: "PostgreSQL and pgvector persist messages, topic and memory nodes, embeddings, edges, lifecycle state, and graft provenance." },
      { title: "Recall and grafting", steps: ["Query or source session", "Semantic retrieval and graph context", "Relevant memory selection", "Prompt context or target session"] },
    ],
    architectureImage: { src: "/photos/memografter-flow.png", width: 1536, height: 520, alt: "MemoGrafter memory pipeline diagram", caption: "MemoGrafter memory pipeline reference" },
    capabilities: [
      "Incremental ingestion and topic drift detection for chats, documents, and transcripts",
      "Atomic facts, insights, questions, tasks, and references",
      "Local Studio for graph inspection, table browsing, and prompt preview",
      "OpenAI, Anthropic, and Gemini adapters, plus support for custom adapters",
      "Optional BullMQ ingestion and Redis recall caching",
    ],
    decisions: [
      { title: "Organize memory around topics", description: "Extracting atomic memories and grouping them by topic lets later turns attach to recurring subjects. Graph-aware retrieval adds related context around semantically matched memories." },
      { title: "Transfer memory selectively", description: "Grafting copies selected memory into a target session and tracks its provenance, which lets applications reuse context without combining entire histories." },
      { title: "Keep models and storage replaceable", description: "MemoGrafterAgent coordinates chat, memory, and session lifecycle. Provider adapters handle generation and embeddings, while GraphStore defines the persistence boundary implemented by PostgresGraphStore." },
    ],
    examples: [
      { label: "Install and initialize", language: "bash", code: `npm install memo-grafter
npx memo-grafter init
npx memo-grafter migrate` },
      { label: "Create a memory-aware chatbot", language: "typescript", code: `import { MemoGrafterAgent, OpenAILLMAdapter, OpenAIEmbedAdapter } from "memo-grafter";

const agent = new MemoGrafterAgent({
  db: { connectionString: process.env.DATABASE_URL! },
  llm: new OpenAILLMAdapter("gpt-4o"),
  embedder: new OpenAIEmbedAdapter("text-embedding-3-small"),
});

await agent.initialize();
await agent.invoke("I am planning a trip to Japan.");
await agent.invoke("I prefer quiet towns, bookstores, and local cafes.");
await agent.close();` },
    ],
  },
  "projects/searchify.md": {
    name: "Searchify",
    subtitle: "Hybrid retrieval and source-grounded answer generation",
    type: "Full-stack AI search application",
    description: "Searchify crawls and indexes web content, combines keyword and semantic retrieval, and generates answers with sources and a short critique.",
    links: [{ label: "GitHub", url: "https://github.com/mayhemking007/searchify", kind: "github" }],
    highlights: [
      { value: "2", label: "Retrieval strategies" },
      { value: "Asynchronous", label: "Crawling and indexing" },
      { value: "Source-grounded", label: "Answer generation" },
    ],
    stack: ["TypeScript", "Node.js", "Express.js", "React", "Vite", "Tailwind CSS", "Elasticsearch", "PostgreSQL", "Redis", "BullMQ", "Prometheus", "Grafana"],
    overview: "I built the search pipeline from seed URLs through the React results interface. Searchify prepares indexed content in background jobs, retrieves relevant passages on demand, and surfaces the evidence used to generate each answer.",
    flows: [
      { title: "Ingestion pipeline", steps: ["Seed URLs", "Crawler", "Clean and chunk content", "Background indexing workers", "Elasticsearch index"], note: "BullMQ handles background jobs on Redis. PostgreSQL serves as relational storage alongside the search index." },
      { title: "Query pipeline", steps: ["User query", "Keyword and semantic retrieval", "Relevant context", "RAG answer generation", "Answer, sources, and critical insight"], note: "Redis also provides caching. Prometheus and Grafana track request volume and API, search, and generation latency." },
    ],
    capabilities: ["Web crawling, content cleaning, and chunk-level indexing", "Hybrid retrieval with source attribution", "Answer critique surfaced alongside the generated response"],
    decisions: [
      { title: "Combine keyword and semantic retrieval", description: "Keyword search helps preserve exact terms and names. Semantic search can retrieve relevant passages that describe the same idea using different words." },
      { title: "Move indexing off the query path", description: "Background jobs handle crawling and index preparation independently of interactive requests. Redis provides caching alongside its role as BullMQ's backing store." },
      { title: "Show evidence and limitations", description: "Relevant chunks become context for generation. The UI presents sources alongside the answer and flags potential assumptions or gaps through a separate critical insight." },
    ],
    screenshots: [
      { src: "/photos/searchify-2.png", width: 2557, height: 1350, alt: "Searchify results page", caption: "Results with a generated answer, sources, and critical insight." },
      { src: "/photos/searchify-1.png", width: 2557, height: 1348, alt: "Searchify landing page", caption: "The search interface where users enter a question." },
    ],
  },
  "projects/ai-customer-support.md": {
    name: "AI Customer Support Pipeline",
    subtitle: "Kafka-based support automation with semantic retrieval",
    type: "Event-driven backend project",
    description: "A support pipeline that classifies customer questions, retrieves relevant knowledge base content, and generates responses through separate Kafka-connected services.",
    links: [{ label: "GitHub", url: "https://github.com/mayhemking007/AI-customer-support--pipeline", kind: "github" }],
    highlights: [
      { value: "Event-driven", label: "Service boundaries" },
      { value: "Asynchronous", label: "Kafka producers and consumers" },
    ],
    stack: ["Node.js", "Apache Kafka", "PostgreSQL", "pgvector", "OpenAI API", "Docker", "Docker Compose"],
    overview: "I split the support request lifecycle into independently handled steps. The gateway validates each incoming question and publishes it to Kafka. Downstream consumers classify the question, search the knowledge base, and generate an answer from the retrieved context.",
    flows: [
      { title: "Support request lifecycle", steps: ["API gateway", "Intent classification", "Knowledge base retrieval", "Response generation", "Response consumer"], topics: ["user_queries", "classified_queries", "retrieved_context", "generated_responses"], note: "The gateway receives the customer's question. The retrieval service searches PostgreSQL with pgvector. The final consumer returns or stores the generated response." },
    ],
    capabilities: ["Query classification by intent, priority, and category", "Semantic retrieval over internal knowledge base content", "Docker Compose environment for Kafka, PostgreSQL, and the services"],
    decisions: [
      { title: "Pass each stage through a Kafka topic", description: "The gateway publishes validated requests. The classification, retrieval, and generation services consume the preceding event and publish their results for the next stage to handle asynchronously." },
      { title: "Retrieve before generating", description: "The retrieval service embeds the question and searches the knowledge base with pgvector. The generation service receives the retrieved material as prompt context." },
    ],
  },
  "projects/team-track.md": {
    name: "Team Track",
    subtitle: "Issue tracking with sprint planning and role-based access",
    type: "Full-stack project management application",
    description: "A Jira-inspired application for organizing team projects, planning sprints, and assigning and tracking tasks.",
    links: [{ label: "GitHub", url: "https://github.com/mayhemking007/TeamTrack", kind: "github" }],
    stack: ["Node.js", "Express.js", "MongoDB", "JWT", "React", "Tailwind CSS"],
    overview: "I built the React interface and REST API around a team hierarchy. Users join or create a team, organize work into projects and sprints, and collaborate through task assignments, status updates, and comments.",
    flows: [
      { title: "Request flow", steps: ["React frontend", "Express REST API", "JWT and role checks", "Resource controllers", "MongoDB"] },
      { title: "Domain model", steps: ["Team", "Project", "Sprint", "Task"], note: "Tasks track an assignee, status, comments, and updates." },
    ],
    capabilities: ["Team, project, sprint, and task management", "Task assignment, status tracking, and comments", "Paginated and filtered task endpoints"],
    decisions: [
      { title: "Model work around the team hierarchy", description: "Keeping projects, sprints, and tasks in a defined hierarchy gives the API and interface a shared structure for navigating and organizing work." },
      { title: "Enforce permissions at the API boundary", description: "JWT middleware authenticates requests and role checks control who can manage team and project resources before controllers handle them." },
    ],
  },
};

export function getProject(contentPath: string): Project | undefined {
  return Object.hasOwn(projects, contentPath) ? projects[contentPath] : undefined;
}
