export type PullRequest = {
  number: number;
  title: string;
  description: string | readonly (string | { code: string })[];
  url: string;
  status: "merged" | "open" | "closed";
};

export type OpenSourceRepository = {
  name: string;
  description: string;
  logo: string;
  logoOnLight?: boolean;
  url: string;
  stars: string;
  contributions: readonly PullRequest[];
};

export type MaintainedProject = {
  name: string;
  role: string;
  description: string;
  responsibilities: string;
  logo: string;
  repositoryUrl: string;
  websiteUrl: string;
  contentPath: string;
  stars: number;
  commits: string;
  releaseVersion: string;
  language: string;
};

export const MAINTAINED_PROJECTS: readonly MaintainedProject[] = [
  {
    name: "MemoGrafter",
    role: "Creator & Maintainer",
    description: "An open-source conversational memory framework for LLM applications.",
    responsibilities: "I maintain its core architecture, developer tooling, documentation, and package releases.",
    logo: "/photos/memografter-logo.png",
    repositoryUrl: "https://github.com/mayhemking007/memo-grafter",
    websiteUrl: "https://memografter.com",
    contentPath: "projects/memo-grafter.md",
    stars: 7,
    commits: "170+",
    releaseVersion: "v0.5.3",
    language: "TypeScript",
  },
];

export const OPEN_SOURCE_REPOSITORIES: readonly OpenSourceRepository[] = [
  {
    name: "Letta Code",
    description: "Open-source AI agent development environment.",
    logo: "https://avatars.githubusercontent.com/u/177780362?v=4",
    url: "https://github.com/letta-ai/letta-code",
    stars: "4k+",
    contributions: [
      {
        number: 2512,
        title: "Clarify local agent selection in headless mode",
        description: [
          "Added a warning when the local backend selects a persisted agent that differs from the configured ",
          { code: "AGENT_ID" },
          ", making agent selection behaviour explicit.",
        ],
        url: "https://github.com/letta-ai/letta-code/pull/2512",
        status: "merged",
      },
    ],
  },
  {
    name: "Docmost",
    description: "Open-source collaborative documentation platform.",
    logo: "https://avatars.githubusercontent.com/u/150462874?v=4",
    logoOnLight: true,
    url: "https://github.com/docmost/docmost",
    stars: "20k+",
    contributions: [
      {
        number: 2146,
        title: "Fix unintended code block deletion in read mode",
        description: "Fixed inline comment handling in read mode to prevent accidental deletion of code blocks.",
        url: "https://github.com/docmost/docmost/pull/2146",
        status: "merged",
      },
      {
        number: 2131,
        title: "Fix German localization rendering",
        description: "Corrected ICU message formatting for column counts in German localization.",
        url: "https://github.com/docmost/docmost/pull/2131",
        status: "merged",
      },
    ],
  },
];
