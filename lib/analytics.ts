export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-0J7GXW0JB9';

export const GTM_ID =
  process.env.NEXT_PUBLIC_GTM_ID || 'GTM-PHZ3F37F';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Send a GA4 page_view event on client-side App Router navigation.
 */
export function pageview(url: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', 'page_view', {
    page_path: url,
    page_location: window.location.href,
    page_title: document.title,
  });
}
