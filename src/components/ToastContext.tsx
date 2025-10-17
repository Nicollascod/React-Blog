import React, { createContext, useState } from 'react';
type ReactNode = React.ReactNode;

type Toast = { id: number; message: string; type?: 'success' | 'error' };

const ToastContext = createContext<{ show: (msg: string, type?: Toast['type']) => void } | undefined>(undefined);



export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  function show(message: string, type: Toast['type'] = 'success') {
    const t = { id: Date.now(), message, type };
    setToasts((s) => [t, ...s]);
    setTimeout(() => setToasts((s) => s.filter((x) => x.id !== t.id)), 4000);
  }

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div style={{ position: 'fixed', right: 12, bottom: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {toasts.map((t) => (
          <div key={t.id} style={{ padding: '10px 12px', borderRadius: 8, background: t.type === 'error' ? '#ffe6e6' : '#e6fff3', color: '#102a12', boxShadow: '0 6px 18px rgba(2,6,23,0.4)' }}>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
