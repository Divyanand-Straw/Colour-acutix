'use client';

import { Suspense, useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { pageview } from '@/lib/analytics';

function RouteChangeTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const query = searchParams?.toString();
    const url = query ? `${pathname}?${query}` : pathname;

    // Initial page load is tracked once by the gtag('config', ...) snippet.
    // Recording the initial URL avoids duplicate page_view hits (including in StrictMode).
    if (lastTrackedUrlRef.current === null) {
      lastTrackedUrlRef.current = url;
      return;
    }

    if (lastTrackedUrlRef.current === url) {
      return;
    }

    lastTrackedUrlRef.current = url;

    const rafId = window.requestAnimationFrame(() => {
      pageview(url);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [pathname, searchParams]);

  return null;
}

export default function GoogleAnalyticsTracker() {
  return (
    <Suspense fallback={null}>
      <RouteChangeTracker />
    </Suspense>
  );
}
