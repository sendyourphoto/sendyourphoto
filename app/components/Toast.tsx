"use client";

import { useEffect } from "react";

export type ToastType = "success" | "error" | "info";

export default function Toast({
  open,
  message,
  type = "info",
  onClose,
}: {
  open: boolean;
  message: string;
  type?: ToastType;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onClose, 2400);
    return () => clearTimeout(t);
  }, [open, onClose]);

  if (!open) return null;

  const base =
    "fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border px-4 py-2 text-sm shadow-xl backdrop-blur";
  const styles =
    type === "success"
      ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-100"
      : type === "error"
      ? "border-red-400/30 bg-red-500/10 text-red-100"
      : "border-white/15 bg-white/10 text-white";

  return (
    <div className={`${base} ${styles}`}>
      <div className="flex items-center gap-3">
        <span>{message}</span>
        <button onClick={onClose} className="rounded-lg px-2 py-1 text-xs hover:bg-white/10">
          Kapat
        </button>
      </div>
    </div>
  );
}
