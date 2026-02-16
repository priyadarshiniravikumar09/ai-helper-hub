"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { Toast } from "./Toast";

type ToastType = "error" | "success";

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState("");
  const [type, setType] = useState<ToastType>("error");
  const [visible, setVisible] = useState(false);

  const showToast = useCallback((msg: string, t: ToastType = "error") => {
    setMessage(msg);
    setType(t);
    setVisible(true);
  }, []);

  const dismiss = useCallback(() => setVisible(false), []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <Toast message={message} type={type} visible={visible} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}
