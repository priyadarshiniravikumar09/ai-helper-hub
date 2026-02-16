"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "error" | "success";
  onDismiss: () => void;
  visible: boolean;
}

export function Toast({ message, type = "error", onDismiss, visible }: ToastProps) {
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(onDismiss, 5000);
    return () => clearTimeout(t);
  }, [visible, onDismiss]);

  if (!visible) return null;

  return (
    <div
      role="alert"
      className="fixed bottom-6 right-6 z-[100] flex max-w-sm items-start gap-3 rounded-lg border px-4 py-3 shadow-lg"
      style={{
        backgroundColor: type === "error" ? "rgb(254 226 226)" : "rgb(220 252 231)",
        borderColor: type === "error" ? "rgb(248 113 113)" : "rgb(74 222 128)",
        color: type === "error" ? "rgb(185 28 28)" : "rgb(22 101 52)",
      }}
    >
      <AlertCircle
        className="h-5 w-5 shrink-0"
        style={{ color: type === "error" ? "rgb(185 28 28)" : "rgb(22 101 52)" }}
      />
      <p className="text-sm font-medium">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        className="ml-auto rounded p-1 opacity-70 hover:opacity-100"
        aria-label="Dismiss"
      >
        ×
      </button>
    </div>
  );
}
