export type PublishingPlatform =
  | { kind: "medium" | "x" }
  | { kind: "personal" | "other"; name: string };

export type Article = {
  id: string;
  title: string;
  description: string;
  platform: PublishingPlatform;
  type: "article" | "thread" | "note";
  url: string;
  publishedAt: string | null;
  tags: readonly string[];
  readingTime?: number;
  thumbnail?: { src: string; alt: string; width: number; height: number };
};

const mediumArticleUrl = "https://medium.com/@mayhem-king/the-missing-administrative-layer-in-conversational-ai-0d7940001948";
export const mediumProfileUrl = "https://medium.com/@mayhem-king";

export const articles: readonly Article[] = [
  {
    id: "0d7940001948",
    title: "The Missing Administrative Layer in Conversational AI",
    description: "What should happen when an AI application's memories conflict? Drawing on MemoGrafter, this article explores how applications can decide which memories stay active and which make it back into the model's context.",
    platform: { kind: "medium" },
    type: "article",
    url: mediumArticleUrl,
    publishedAt: "2026-08-23",
    tags: ["AI memory", "Context engineering", "MemoGrafter"],
    thumbnail: {
      src: "https://cdn-images-1.medium.com/max/1024/1*sdPOK6Hj9vY-3D_nHGa2EA.png",
      alt: "",
      width: 1024,
      height: 683,
    },
  },
];
