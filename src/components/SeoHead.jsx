import { useEffect } from 'react';
import { siteConfig, isConfigured } from '../config/site';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoHead({ title, description, path = '/', includeProductSchema = false }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.brandName}`
      : `${siteConfig.brandName} — ${siteConfig.tagline}`;
    document.title = fullTitle;

    const desc =
      description ||
      `${siteConfig.brandName}: ${siteConfig.tagline} Three inside pages hold Ludo, Chess, and Nine Men's Morris, plus Draughts on the chessboard.`;

    upsertMeta('name', 'description', desc);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', desc);
    upsertMeta('property', 'og:type', includeProductSchema ? 'product' : 'website');

    if (isConfigured(siteConfig.domain)) {
      upsertMeta('property', 'og:url', `${siteConfig.domain.replace(/\/$/, '')}${path}`);
    }

    const existingSchema = document.getElementById('product-json-ld');
    if (existingSchema) {
      existingSchema.remove();
    }

    if (includeProductSchema) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: siteConfig.brandName,
        description: desc,
        category: 'Board Games',
      };

      if (isConfigured(siteConfig.woodType)) {
        schema.material = siteConfig.woodType;
      }

      if (isConfigured(siteConfig.price)) {
        const numericPrice = String(siteConfig.price).replace(/[^\d.]/g, '');
        if (numericPrice) {
          schema.offers = {
            '@type': 'Offer',
            priceCurrency: siteConfig.currency || 'PKR',
            price: numericPrice,
            availability: 'https://schema.org/InStock',
          };
        }
      }

      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'product-json-ld';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const el = document.getElementById('product-json-ld');
      if (el) el.remove();
    };
  }, [title, description, path, includeProductSchema]);

  return null;
}
