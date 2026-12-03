"use client";

import { useHydrated, useStore } from "@/lib/store";
import { X } from "lucide-react";

export function AnnouncementBar() {
  const hydrated = useHydrated();
  const dismissed = useStore((state) => state.announcementDismissed);
  const dismiss = useStore((state) => state.dismissAnnouncement);
  if (!hydrated || dismissed) return null;

  return (
    <div className="bg-footer text-white">
      <div className="mx-auto flex w-full max-w-7xl items-start justify-between gap-4 px-4 py-2 text-sm sm:items-center sm:px-6 lg:px-8">
        <p>Complimentary standard shipping on orders over $150. Demo checkout does not charge a card.</p>
        <button type="button" className="grid h-8 w-8 shrink-0 place-items-center hover:bg-white/10" onClick={dismiss} aria-label="Dismiss announcement">
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
