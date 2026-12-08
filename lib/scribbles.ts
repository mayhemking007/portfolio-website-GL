export const scribblesHref = "/writings/scribbles.md";

export const writingTypes = {
  "short-story": { label: "Short story", filter: "Short stories" },
  poetry: { label: "Poetry", filter: "Poetry" },
  manuscript: { label: "Manuscript", filter: "Manuscripts" },
  fragment: { label: "Fragment", filter: "Fragments" },
  essay: { label: "Essay", filter: "Essays" },
} as const;

export const writingStatuses = {
  draft: "Draft",
  "work-in-progress": "Work in progress",
  finished: "Finished",
} as const;

export type WritingType = keyof typeof writingTypes;
export type WritingStatus = keyof typeof writingStatuses;
export type Writing = {
  slug: string;
  title: string;
  type: WritingType;
  status?: WritingStatus;
  writtenAt?: string;
  description?: string;
  readingTime?: number;
  manuscript?: string;
  chapter?: number;
};

export function writingHref(slug: string) {
  return `${scribblesHref}/${slug}`;
}

export function writingMetadata(piece: Writing): string[] {
  const items: string[] = [writingTypes[piece.type].label];
  if (piece.status) items.push(writingStatuses[piece.status]);
  if (piece.chapter !== undefined) items.push(`Chapter ${piece.chapter}`);
  if (piece.writtenAt) {
    items.push(piece.writtenAt.length === 4 ? piece.writtenAt : new Intl.DateTimeFormat("en", {
      dateStyle: "medium",
      timeZone: "UTC",
    }).format(new Date(piece.writtenAt)));
  }
  if (piece.readingTime) items.push(`${piece.readingTime} min read`);
  return items;
}
