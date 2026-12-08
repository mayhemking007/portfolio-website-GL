"use client";

export default function MobileFilesButton() {
  return (
    <button
      type="button"
      aria-label="Open file tree"
      aria-haspopup="dialog"
      aria-controls="sidebar-drawer"
      onClick={() => {
        const drawer = document.getElementById("sidebar-drawer");
        if (drawer instanceof HTMLDialogElement && !drawer.open) drawer.showModal();
      }}
      className="grid size-9 shrink-0 place-items-center rounded-md text-[var(--foreground-muted)] hover:bg-[var(--background)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] md:hidden"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  );
}
