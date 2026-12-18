// @ts-nocheck
"use client";

import { toast } from "sonner";

/**
 * Ask before deleting, in the admin panel's toast style.
 * @param {{ title: string, description: string, onConfirm: () => void }} options
 */
export function confirmDelete({ title, description, onConfirm }) {
  toast.custom(
    (t) => (
      <div
        role="alertdialog"
        aria-label={title}
        className="w-[350px] rounded-xl border border-white/10 bg-[#1a1a1a] p-4 shadow-2xl"
      >
        <p className="font-semibold text-white">{title}</p>
        <p className="mt-1 text-sm text-gray-400">{description}</p>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => toast.dismiss(t)}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              toast.dismiss(t);
              onConfirm();
            }}
            className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-500"
          >
            Delete
          </button>
        </div>
      </div>
    ),
    { duration: Infinity }
  );
}
