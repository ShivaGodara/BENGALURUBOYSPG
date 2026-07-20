/**
 * Centralized WhatsApp handoff. Every WhatsApp click on the site goes through
 * openWhatsApp() so the Meta Pixel `WhatsAppClick` event fires exactly once,
 * from one place, with a source tag.
 */

// International format, no '+', no spaces. Keep in sync with `whatsapp` in
// src/data/property.js.
export const WHATSAPP_NUMBER = '918088130029';

export const waMessages = {
  general: "Hi, I'd like to know more about Bangaluru Boys PG.",
  tour: "Hi, I'd like to book a tour of Bangaluru Boys PG.",
  room_double: "Hi, I'm interested in the Double Sharing room.",
  room_triple: "Hi, I'm interested in the Triple Sharing room.",
  pricing: 'Hi, could you share the current pricing and what’s included?',
  location: "Hi, I'd like to confirm the location and arrange a visit.",
  parent_enquiry:
    "Hi, I'm a parent of a prospective Alliance student. Could we discuss the residence?",
};

export function trackPixel(event, params = {}) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('trackCustom', event, params);
  }
}

export function trackStandardPixel(event, params = {}) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', event, params);
  }
}

/**
 * @param {keyof typeof waMessages} key  which prepared message to send
 * @param {string} [customMessage]       overrides the prepared message
 */
export function openWhatsApp(key = 'general', customMessage) {
  const text = customMessage || waMessages[key] || waMessages.general;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  trackPixel('WhatsAppClick', { source: key });

  window.open(url, '_blank', 'noopener,noreferrer');
}
