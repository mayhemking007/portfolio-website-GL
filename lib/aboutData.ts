import { contentPathToHref } from "./pathUtils";
import { currentlyReadingBooks } from "./bookshelfData";
import type { Book } from "./bookshelf";

export type CurrentActivity = {
  label: "Building" | "Reading" | "Writing";
  title: string;
  description: string;
  href?: string;
  cover?: { src: string; alt: string };
  readingBooks?: readonly Pick<Book, "id" | "title" | "author">[];
};

export const currentActivities: readonly CurrentActivity[] = [
  {
    label: "Building",
    title: "MemoGrafter",
    description: "An open-source conversational memory framework for LLM applications.",
    href: contentPathToHref("projects/memo-grafter.md"),
  },
  {
    label: "Reading",
    title: currentlyReadingBooks.length ? "Currently reading" : "Fiction",
    description: "I enjoy stories that make me think differently.",
    href: contentPathToHref("reading.md"),
    readingBooks: currentlyReadingBooks.slice(0, 2).map(({ id, title, author }) => ({ id, title, author })),
  },
  {
    label: "Writing",
    title: "Technical articles & short fiction",
    description: "Two ways I explore ideas and put what I’m learning into words.",
  },
];
