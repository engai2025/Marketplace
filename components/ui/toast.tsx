"use client";

import { X } from "lucide-react";
import { useEffect } from "react";
import { create } from "zustand";

type ToastItem = { id: string; message: string };

type ToastState = {
  toasts: ToastItem[];
  push: (message: string) => void;
  dismiss: (id: string) => void;
};

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (message) => {
    const id = crypto.randomUUID();
    set((state) => ({ toasts: [...state.toasts, { id, message }].slice(-3) }));
    window.setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) }));
    }, 3200);
  },
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
}));

export function toast(message: string) {
  useToastStore.getState().push(message);
}

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);
  const dismiss = useToastStore((state) => state.dismiss);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        const last = toasts[toasts.length - 1];
        if (last) dismiss(last.id);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [toasts, dismiss]);

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col gap-2 sm:left-auto sm:right-4 sm:w-80" aria-live="polite" aria-atomic="true">
      {toasts.map((item) => (
        <div key={item.id} role="status" className="pointer-events-auto flex items-start justify-between gap-3 border border-line bg-ink px-4 py-3 text-sm text-white shadow-sm">
          <p>{item.message}</p>
          <button type="button" className="text-white/80 hover:text-white" aria-label="Dismiss notification" onClick={() => dismiss(item.id)}>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
