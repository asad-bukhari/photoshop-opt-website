'use client';

import { createContext, useContext, useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

const ActionSlot = createContext<HTMLDivElement | null>(null);

export function ToolWorkspace({ children }: { children: ReactNode }) {
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 639px)');
    const sync = () => setMobile(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  return (
    <div className="tool-editor min-w-0">
      <ActionSlot.Provider value={mobile ? slot : null}>{children}</ActionSlot.Provider>
      <div ref={setSlot} className="tool-action-bar empty:hidden" />
    </div>
  );
}

export function PrimaryAction({ dock = true, ...props }: ComponentProps<'button'> & { dock?: boolean }) {
  const slot = useContext(ActionSlot);
  if (props.hidden) return null;
  const button = <button data-primary-action {...props} />;
  return slot && dock ? createPortal(button, slot) : button;
}
