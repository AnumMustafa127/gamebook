/**
 * Site Configuration
 * ------------------
 * Edit this single file to update your brand name, pricing, contact details,
 * product specifications, and social links across the entire website.
 *
 * Placeholders containing "TODO" or "____" are automatically hidden from
 * visitors and replaced with graceful fallbacks (e.g., "Contact us for price").
 */

export const siteConfig = {
  // Brand & Product Identity
  brandName: 'Wooden Game Book',
  tagline: 'Four classic games. One book.',
  domain: 'https://example.com', // TODO: replace with your live domain for SEO & sitemap

  // Pricing & Currency (e.g., 'PKR 4,500' or numeric 4500 with currency 'PKR')
  currency: 'PKR',
  price: 'TODO: add price (e.g. PKR ____)', // Example: '4,500'

  // Ordering & Delivery (Pakistan)
  deliveryText: 'Delivery across Pakistan',
  deliveryAcrossPakistan: true,
  cashOnDelivery: true,

  // Contact & WhatsApp (use international format without + for whatsappNumber, e.g. '923001234567')
  whatsappNumber: 'TODO: add WhatsApp number (e.g. 923001234567)',
  phone: 'TODO: add phone number (e.g. +92 300 1234567)',
  email: 'TODO: add email (e.g. hello@woodengamebook.pk)',
  city: 'TODO: add city (e.g. Lahore, Pakistan)',

  // Optional Product Specs (left as TODO until measured/confirmed; hidden when unset)
  dimensions: 'TODO: add dimensions (e.g. __ x __ x __ cm)',
  woodType: 'TODO: add wood type',

  // Social Links (leave as TODO or empty string to hide)
  socials: {
    instagram: 'TODO: add Instagram URL',
    facebook: 'TODO: add Facebook URL',
    youtube: '',
  },
};

/**
 * Returns true if a config value has been filled in (not empty and not a TODO/____ placeholder).
 */
export function isConfigured(value) {
  if (value === null || value === undefined) return false;
  const str = String(value).trim();
  if (!str) return false;
  if (/todo/i.test(str) || str.includes('____')) return false;
  return true;
}

/**
 * Formats the configured price or returns a visitor-friendly fallback.
 */
export function getDisplayPrice() {
  if (!isConfigured(siteConfig.price)) {
    return 'Contact us for price';
  }
  const raw = String(siteConfig.price).trim();
  if (raw.toUpperCase().startsWith(siteConfig.currency.toUpperCase())) {
    return raw;
  }
  return `${siteConfig.currency} ${raw}`;
}

/**
 * Builds a wa.me URL using the configured WhatsApp number, or null if not configured.
 */
export function getWhatsAppUrl(message = '') {
  if (!isConfigured(siteConfig.whatsappNumber)) return null;
  const digits = String(siteConfig.whatsappNumber).replace(/[^\d]/g, '');
  if (!digits) return null;
  const encoded = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${encoded}`;
}
