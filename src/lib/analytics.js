// Thin wrapper around GA4 (gtag is loaded in index.html).
export function track(name, params = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
}

export function pageView(path) {
  track('page_view', { page_path: path, page_location: window.location.href, page_title: document.title });
}

// Same custom events as the old site, so GA4 reports stay comparable.
export const trackResume = (linkText) => track('resume_click', { link_text: linkText, page: window.location.pathname });
export const trackEmail = (linkText) => track('email_click', { link_text: linkText, page: window.location.pathname });
