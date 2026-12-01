// @ts-nocheck
"use client";

import { cn } from "@/lib/utils";
import { CheckCircle2, FileText, Link2, UploadCloud, X } from "lucide-react";
import { useId, useRef, useState } from "react";

export const RESUME_ACCEPT = ".pdf,.doc,.docx";
export const RESUME_MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXT = /\.(pdf|docx?)$/i;

const formatSize = (bytes) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

/** Returns an error message, or "" when the file is acceptable. */
export function validateResumeFile(file) {
  if (!file) return "";
  if (!ALLOWED_EXT.test(file.name))
    return "Please upload a PDF, DOC or DOCX file.";
  if (file.size > RESUME_MAX_BYTES)
    return "That file is over 5 MB. Please upload a smaller one.";
  return "";
}

/**
 * Resume field with two modes: drag-and-drop a file, or paste a link.
 *
 * Controlled by the parent: `mode`, `file` and their setters. The link input
 * is uncontrolled and submitted with the form as `resumeUrl`.
 */
export function ResumeUploader({
  mode,
  onModeChange,
  file,
  onFileChange,
  error,
  inputClassName,
}) {
  const uid = useId();
  const fileInputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [fileError, setFileError] = useState("");

  const pick = (f) => {
    const err = validateResumeFile(f);
    setFileError(err);
    onFileChange(err ? null : f);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) pick(f);
  };

  const shownError = fileError || error;

  return (
    <div className="group space-y-1.5">
      <div className="flex items-center justify-between gap-3">
        <span
          id={`${uid}-label`}
          className="ml-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors group-focus-within:text-primary"
        >
          Resume / CV <span className="text-primary">*</span>
        </span>
        <div
          role="tablist"
          aria-label="How would you like to share your resume?"
          className="inline-flex rounded-lg bg-muted p-0.5 text-xs font-semibold"
        >
          {[
            ["upload", "Upload file", UploadCloud],
            ["link", "Paste link", Link2],
          ].map(([value, label, Icon]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={mode === value}
              onClick={() => onModeChange(value)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-all",
                mode === value
                  ? "bg-white text-forest shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {mode === "upload" ? (
        file ? (
          <div className="flex h-[68px] items-center gap-3 rounded-xl border-2 border-emerald-400 bg-emerald-50 px-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest text-white">
              <FileText className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">
                {file.name}
              </p>
              <p className="flex items-center gap-1 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" /> {formatSize(file.size)}{" "}
                · ready
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onFileChange(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
              aria-label="Remove file"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <label
            htmlFor={`${uid}-file`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            className={cn(
              "flex h-[68px] cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed px-4 transition-all duration-200",
              dragging
                ? "scale-[1.01] border-emerald-500 bg-emerald-100"
                : "border-emerald-300 bg-emerald-50/70 hover:border-emerald-500 hover:bg-emerald-50",
              shownError && "border-destructive/50 bg-destructive/5"
            )}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-600 shadow-sm ring-1 ring-emerald-200">
              <UploadCloud className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-foreground">
                {dragging ? "Drop it here" : "Drag & drop your resume"}
              </span>
              <span className="block text-xs text-muted-foreground">
                PDF, DOC or DOCX · up to 5 MB
              </span>
            </span>
            <span className="hidden shrink-0 rounded-lg bg-forest px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest/90 sm:inline-block">
              Browse
            </span>
            <input
              ref={fileInputRef}
              id={`${uid}-file`}
              type="file"
              accept={RESUME_ACCEPT}
              aria-labelledby={`${uid}-label`}
              className="sr-only"
              onChange={(e) => pick(e.target.files?.[0])}
            />
          </label>
        )
      ) : (
        <input
          name="resumeUrl"
          type="url"
          aria-labelledby={`${uid}-label`}
          placeholder="Google Drive, Dropbox or OneDrive link (viewable by anyone)"
          className={inputClassName}
        />
      )}

      {shownError && (
        <p role="alert" className="ml-1 text-xs font-medium text-destructive">
          {shownError}
        </p>
      )}
    </div>
  );
}
