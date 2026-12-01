import { createContext, useContext, useRef, useState, useCallback } from 'react';

const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);
  const outTimer = useRef(null);
  const flash = useCallback((msg) => {
    clearTimeout(timer.current);
    clearTimeout(outTimer.current);
    setToast({ msg, id: Date.now(), out: false });
    timer.current = setTimeout(() => setToast((t) => (t ? { ...t, out: true } : t)), 2400);
    outTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);
  return (
    <ToastCtx.Provider value={flash}>
      {children}
      {toast && (
        <div className={'toast' + (toast.out ? ' out' : '')} role="status" key={toast.id}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 8h.01" /><path d="M11 12h1v4h1" /></svg>
          {toast.msg}
        </div>
      )}
    </ToastCtx.Provider>
  );
}