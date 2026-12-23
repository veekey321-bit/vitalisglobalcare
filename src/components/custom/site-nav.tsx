// @polsia:user-owned — public navigation is provided by the branded site frame.
'use client';

import { usePathname } from 'next/navigation';

function hasOwnNavigation(pathname: string) {
  return pathname === '/admin' || pathname.startsWith('/admin/') || pathname === '/dashboard' || pathname.startsWith('/dashboard/');
}

export function SiteNav() {
  const pathname = usePathname();
  if (hasOwnNavigation(pathname)) return null;
  return null;
}

export function SiteFooter() {
  const pathname = usePathname();
  if (hasOwnNavigation(pathname)) return null;
  return null;
}
