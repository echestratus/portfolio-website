"use client";

import Link from "next/link";
import { Download, Files, FileText, PanelsTopLeft, X } from "lucide-react";
import { pdfDownloads } from "@/data/site";
import { cn } from "@/lib/utils";

const icons = { combined: Files, resume: FileText, portfolio: PanelsTopLeft };

export function DownloadTrigger({
  compact = false,
  onOpen,
}: {
  compact?: boolean;
  onOpen?: () => void;
}) {
  return (
    <Link
      prefetch={false}
      href="/#downloads"
      aria-label="Download resume & portfolio PDFs"
      aria-haspopup="dialog"
      aria-controls="pdf-dialog"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const dialog = document.getElementById("pdf-dialog");
        if (!(dialog instanceof HTMLDialogElement) || !dialog.showModal) return;
        event.preventDefault();
        onOpen?.();
        dialog.showModal();
      }}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full font-medium transition-colors",
        compact
          ? "bg-accent px-4 text-[13px] text-accent-contrast hover:bg-accent-hover sm:h-9"
          : "border border-line-strong bg-surface px-2 text-[13px] hover:border-accent/60 max-[390px]:gap-1.5 min-[390px]:px-3.5 min-[390px]:text-sm sm:px-5",
      )}
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      {compact ? "Download" : "Resume & portfolio"}
    </Link>
  );
}

export function DownloadOptions() {
  return (
    <ul className="grid gap-2.5">
      {pdfDownloads.map((file) => {
        const Icon = icons[file.id];
        const combined = file.id === "combined";
        return (
          <li key={file.id}>
            <a
              href={file.href}
              download={file.filename}
              onClick={(event) => event.currentTarget.closest("dialog")?.close()}
              className={cn(
                "group flex items-center gap-3 rounded-xl border p-3 transition-colors hover:border-accent/70 sm:p-4",
                combined ? "border-accent/40 bg-accent-soft" : "border-line bg-surface",
              )}
            >
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-lg",
                  combined ? "bg-accent text-accent-contrast" : "bg-surface-2 text-muted",
                )}
              >
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="@container min-w-0 flex-1">
                <span className="block text-sm font-semibold tracking-tight">{file.title}</span>
                <span className="mt-1 block text-xs leading-relaxed text-muted">
                  <span className="hidden @min-[11.5rem]:inline">{file.description} · </span>
                  {file.pages} pages · <span className="whitespace-nowrap">{file.size}</span>
                </span>
              </span>
              <Download
                className={cn("size-4 shrink-0 group-hover:text-accent", combined ? "text-accent" : "text-muted")}
                aria-hidden="true"
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function DownloadDialog() {
  return (
    <dialog
      id="pdf-dialog"
      aria-labelledby="pdf-title"
      aria-describedby="pdf-description"
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-bg text-fg shadow-[var(--shadow)] backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 id="pdf-title" className="text-xl font-semibold tracking-tight">Download PDFs</h2>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close downloads"
              className="-mr-2 grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </form>
        </div>
        <p id="pdf-description" className="mt-1 mb-5 text-sm leading-relaxed text-muted">
          Get both documents in one PDF, or download them separately.
        </p>
        <DownloadOptions />
      </div>
    </dialog>
  );
}
