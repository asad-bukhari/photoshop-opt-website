'use client';

import { usePathname } from 'next/navigation';
import { isPublicAnalyticsPath } from '@/lib/auth/privacy';

export function PublicAnalyticsHead() {
  if (!isPublicAnalyticsPath(usePathname())) return null;
  return <script async src="https://analytics.ahrefs.com/analytics.js" data-key="nYIfq1Sq01WsE2PF+Z6tzw" />;
}

export function PublicAnalyticsBody() {
  if (!isPublicAnalyticsPath(usePathname())) return null;
  return <>
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-3QKCPR8SR3" />
    <script dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-3QKCPR8SR3');" }} />
  </>;
}
