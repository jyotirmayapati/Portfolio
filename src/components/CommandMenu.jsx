import { Suspense, createContext, lazy, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

// The ⌘K command menu. This file is the small always-loaded part: the keyboard shortcut and
// the open() function other components call. The dialog itself (CommandMenuDialog.jsx) is
// fetched when the browser is idle, or on first use, whichever comes first.
const loadDialog = () => import("./CommandMenuDialog");
const CommandMenuDialog = lazy(loadDialog);

const CommandMenuContext = createContext({ open: () => {}, preload: () => {} });
export const useCommandMenu = () => useContext(CommandMenuContext);

export const CommandMenuProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  // Mounted from the first time it is opened, so its closing animation can still play
  const [wanted, setWanted] = useState(false);
  const { pathname } = useLocation();
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const preload = useCallback(() => {
    loadDialog().catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (isOpen) setWanted(true);
  }, [isOpen]);

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1500));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const handle = idle(preload);
    return () => cancel(handle);
  }, [preload]);

  // Close if the route changes underneath (e.g. browser back)
  useEffect(() => setIsOpen(false), [pathname]);

  const value = useMemo(() => ({ open, preload }), [open, preload]);

  return (
    <CommandMenuContext.Provider value={value}>
      {children}
      {wanted && (
        <Suspense fallback={null}>
          <CommandMenuDialog isOpen={isOpen} onClose={close} />
        </Suspense>
      )}
    </CommandMenuContext.Provider>
  );
};
