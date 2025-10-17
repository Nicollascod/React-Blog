import { createContext, useContext } from 'react';

type ToastType = 'success' | 'error';

export type ToastContextShape = {
  show: (msg: string, type?: ToastType) => void;
};

export const ToastContext = createContext<ToastContextShape | undefined>(undefined);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
