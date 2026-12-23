// @polsia:user-owned — native disclosure menu that resets after navigation.
'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';

export function MobileNavDetails({ label, children }: { label: string; children: ReactNode }) {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    menuRef.current?.querySelectorAll('details').forEach((item) => { item.open = false; });
    if (menuRef.current) menuRef.current.open = false;
  }, [pathname]);

  return (
    <details className="mobile-menu" ref={menuRef}>
      <summary aria-label={label}><span></span><span></span></summary>
      <nav aria-label={label}>{children}</nav>
    </details>
  );
}
