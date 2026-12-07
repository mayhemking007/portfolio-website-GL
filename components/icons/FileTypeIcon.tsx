import Image from "next/image";
import FileIcon from "./FileIcon";

// Material Icon Theme artwork and its license live in public/icons/material-file-types.
const fileTypes = {
  html: "html.svg",
  rb: "ruby.svg",
  cpp: "cpp.svg",
  yml: "yaml.svg",
  yaml: "yaml.svg",
  ts: "typescript.svg",
  md: "markdown.svg",
  json: "json.svg",
};

export default function FileTypeIcon({ name }: { name: string }) {
  const extension = name.split(".").at(-1)?.toLowerCase();
  if (!extension || !Object.hasOwn(fileTypes, extension)) {
    return <FileIcon className="size-4 shrink-0 text-[var(--foreground-muted)]" />;
  }

  return (
    <Image
      src={`/icons/material-file-types/${fileTypes[extension as keyof typeof fileTypes]}`}
      alt=""
      width={18}
      height={18}
      className="size-[18px] shrink-0"
    />
  );
}
