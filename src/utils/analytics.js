// Privacy-conscious GA4 conversion event helper (Phase 7 CRO).
// Never sends names, emails, phone numbers, WhatsApp text, or other PII.
// Uses existing window.gtag loaded in index.html without inventing new IDs.

const ALLOWED_PARAM_KEYS = new Set([
  'source',
  'product_name',
  'product_size',
  'load_class',
  'category',
  'file_name',
  'enquiry_type',
]);

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

  const safeParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (ALLOWED_PARAM_KEYS.has(key) && value !== undefined && value !== null && value !== '') {
      safeParams[key] = String(value).slice(0, 100);
    }
  }

  try {
    window.gtag('event', eventName, safeParams);
  } catch {
    // Non-blocking fallback
  }
}
