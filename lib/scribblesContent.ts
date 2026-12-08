import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";
import { JSON_SCHEMA, load } from "js-yaml";
import { getContent } from "./content";
import { writingStatuses, writingTypes, type Writing, type WritingStatus, type WritingType } from "./scribbles";

const directory = "scribbles";
const filenamePattern = /^[a-z0-9]+(?:[-_][a-z0-9]+)*\.md$/;
const frontmatterPattern = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;

type WritingPiece = { metadata: Writing; body: string };

function optionalText(value: unknown) {
  return typeof value === "string" ? value.trim() || undefined : undefined;
}

function normalizeDate(value: unknown) {
  const date = typeof value === "number" ? String(value) : optionalText(value);
  if (!date || !/^\d{4}(?:-\d{2}-\d{2})?$/.test(date)) return undefined;
  const parsed = new Date(date);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().startsWith(date) ? date : undefined;
}

function parsePiece(filename: string, source: string): WritingPiece {
  const header = frontmatterPattern.exec(source);
  const data = header && load(header[1], { schema: JSON_SCHEMA });
  if (!header || !data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Expected YAML frontmatter.");
  }
  const metadata = data as Record<string, unknown>;
  const title = optionalText(metadata.title);
  const type = optionalText(metadata.type);
  if (!title || !type || !Object.hasOwn(writingTypes, type)) {
    throw new Error("Provide a title and a supported writing type.");
  }

  const body = source.slice(header[0].length).replace(/^(?:[ \t]*\r?\n)+/, "").trimEnd();
  const status = optionalText(metadata.status);
  const manuscript = type === "manuscript" ? optionalText(metadata.manuscript) : undefined;
  const chapter = manuscript && typeof metadata.chapter === "number" && Number.isSafeInteger(metadata.chapter) && metadata.chapter > 0
    ? metadata.chapter
    : undefined;
  const words = body.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  const readingTime = words && type !== "poetry" && (type !== "fragment" || words >= 100) ? Math.ceil(words / 220) : undefined;

  return {
    metadata: {
      slug: filename.slice(0, -3),
      title,
      type: type as WritingType,
      status: status && Object.hasOwn(writingStatuses, status) ? status as WritingStatus : undefined,
      writtenAt: normalizeDate(metadata.writtenAt),
      description: optionalText(metadata.description),
      manuscript,
      chapter,
      readingTime,
    },
    body,
  };
}

export const getWritingPieces = cache(async () => {
  const entries = await readdir(join(process.cwd(), "content", directory), { withFileTypes: true });
  const pieces = await Promise.all(entries.filter((entry) => entry.isFile() && filenamePattern.test(entry.name)).map(async ({ name }) => {
    try {
      const source = await getContent(`${directory}/${name}`);
      if (source === null) throw new Error("Could not read file.");
      return parsePiece(name, source);
    } catch (error) {
      throw new Error(`Invalid Scribbles file: ${name}`, { cause: error });
    }
  }));
  return pieces.sort(({ metadata: a }, { metadata: b }) =>
    (b.writtenAt ?? "").localeCompare(a.writtenAt ?? "") || a.title.localeCompare(b.title),
  );
});

export async function getWritingIndex(): Promise<Writing[]> {
  const pieces = (await getWritingPieces()).map(({ metadata }) => metadata);
  const manuscriptStarts = new Map<string, Writing>();

  for (const piece of pieces) {
    if (!piece.manuscript) continue;
    const start = manuscriptStarts.get(piece.manuscript);
    if (!start || (piece.chapter ?? Infinity) < (start.chapter ?? Infinity)) {
      manuscriptStarts.set(piece.manuscript, piece);
    }
  }

  return pieces
    .filter((piece) => !piece.manuscript || manuscriptStarts.get(piece.manuscript) === piece)
    .map((piece) => piece.chapter === undefined ? piece : { ...piece, chapter: undefined, readingTime: undefined });
}
