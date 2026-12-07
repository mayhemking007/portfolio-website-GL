export default function FolderIcon({ className, open = false }: { className?: string; open?: boolean }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d={open
          ? "M1.5 12.5v-9a1 1 0 0 1 1-1H6L8 4h4.5a1 1 0 0 1 1 1v1.5m-12 6 2.1-5.3a1 1 0 0 1 .9-.7h9.2a.8.8 0 0 1 .7 1.1L12.5 13a1 1 0 0 1-.9.5h-9a1 1 0 0 1-1.1-1Z"
          : "M1.5 3.5v9a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-5.5L6 2.5H2.5a1 1 0 0 0-1 1Z"}
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
