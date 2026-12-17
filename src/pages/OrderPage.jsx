import { useState } from 'react';
import {
  siteConfig,
  isConfigured,
  getDisplayPrice,
  getWhatsAppUrl,
} from '../config/site';
import { homeContent } from '../content/home';
import SeoHead from '../components/SeoHead';
import SmartImage from '../components/SmartImage';
import './OrderPage.css';

export default function OrderPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    address: '',
    quantity: 1,
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const hasPrice = isConfigured(siteConfig.price);
  const displayPrice = getDisplayPrice();

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const adjustQty = (delta) => {
    const next = Math.max(1, Math.min(20, Number(form.quantity || 1) + delta));
    updateField('quantity', next);
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.replace(/[^\d]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.city.trim()) nextErrors.city = 'Please enter your city.';
    if (!form.address.trim() || form.address.trim().length < 6) {
      nextErrors.address = 'Please enter your full delivery address.';
    }
    if (!form.quantity || form.quantity < 1) {
      nextErrors.quantity = 'Quantity must be at least 1.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const lines = [
      `New Order — ${siteConfig.brandName}`,
      `Quantity: ${form.quantity}`,
      hasPrice ? `Listed Price: ${displayPrice} each` : null,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `City: ${form.city.trim()}`,
      `Address: ${form.address.trim()}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : null,
    ].filter(Boolean);

    const message = lines.join('\n');
    const waUrl = getWhatsAppUrl(message);

    setSubmittedUrl(waUrl);
    setSubmitted(true);

    if (waUrl) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section className="section">
      <SeoHead
        title="Order"
        description={`Order the ${siteConfig.brandName} with delivery across Pakistan.`}
        path="/order"
      />

      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Place an order</span>
          <h1>Order {siteConfig.brandName}</h1>
          <hr className="gold-divider" />
          <p className="section-lead">
            Fill in your delivery details below to send your order directly via WhatsApp.
          </p>
        </div>

        <div className="order-layout">
          {/* Product Summary */}
          <aside className="card order-summary">
            <div className="order-summary-media">
              <SmartImage
                src="/images/hero.jpg"
                alt={siteConfig.brandName}
                fallbackType="hero"
                className="order-thumb"
                loading="eager"
              />
            </div>

            <h2>{siteConfig.brandName}</h2>
            <p className="order-tagline">{siteConfig.tagline}</p>

            <div className="order-price-row">
              <span className="price-label">Price</span>
              <span className="price-value">{displayPrice}</span>
            </div>

            {(siteConfig.cashOnDelivery || siteConfig.deliveryAcrossPakistan) && (
              <div className="order-badges">
                {siteConfig.cashOnDelivery && (
                  <span className="meta-pill">Cash on delivery</span>
                )}
                {siteConfig.deliveryAcrossPakistan && (
                  <span className="meta-pill">{siteConfig.deliveryText}</span>
                )}
              </div>
            )}

            <hr className="gold-divider" />
            <h3>Includes</h3>
            <ul className="summary-list">
              {homeContent.whatsInTheBox.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>

          {/* Order Form */}
          <div className="card order-form-card">
            {submitted ? (
              <div className="order-confirmation" role="status" aria-live="polite">
                <span className="eyebrow">Order ready</span>
                <h2>Thank you, {form.name.trim()}!</h2>
                <p>
                  Your order details for <strong>{form.quantity}</strong> &times;{' '}
                  <strong>{siteConfig.brandName}</strong> ({form.city.trim()}) are ready.
                </p>
                {submittedUrl ? (
                  <>
                    <p>
                      If WhatsApp did not open automatically, click the button below to send your pre-filled order message.
                    </p>
                    <div className="confirm-actions">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        Open WhatsApp order
                      </a>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setSubmitted(false)}
                      >
                        Edit order
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p>
                      WhatsApp ordering is not connected yet. Please reach out using our contact details on the About &amp; Contact page.
                    </p>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setSubmitted(false)}
                    >
                      Back to form
                    </button>
                  </>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="order-form">
                <h2>Delivery details</h2>

                <div className="form-group">
                  <label htmlFor="order-qty">Quantity</label>
                  <div className="qty-control">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => adjustQty(-1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <input
                      id="order-qty"
                      type="number"
                      min="1"
                      max="20"
                      value={form.quantity}
                      onChange={(e) => updateField('quantity', Math.max(1, Number(e.target.value) || 1))}
                    />
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => adjustQty(1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  {errors.quantity && <p className="field-error">{errors.quantity}</p>}
                </div>

                <div className="form-group">
                  <label htmlFor="order-name">Full name *</label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="e.g. Ayesha Khan"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <p className="field-error">{errors.name}</p>}
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="order-phone">Phone / WhatsApp *</label>
                    <input
                      id="order-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="e.g. 0300 1234567"
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <p className="field-error">{errors.phone}</p>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="order-city">City *</label>
                    <input
                      id="order-city"
                      type="text"
                      required
                      value={form.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      placeholder="e.g. Lahore, Karachi, Islamabad"
                      aria-invalid={Boolean(errors.city)}
                    />
                    {errors.city && <p className="field-error">{errors.city}</p>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="order-address">Full delivery address *</label>
                  <textarea
                    id="order-address"
                    rows="3"
                    required
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="House/flat number, street, sector or area"
                    aria-invalid={Boolean(errors.address)}
                  />
                  {errors.address && <p className="field-error">{errors.address}</p>}
                </div>

                <div className="form-group">
                  <label htmlFor="order-notes">Notes (optional)</label>
                  <textarea
                    id="order-notes"
                    rows="2"
                    value={form.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="Any delivery instructions or questions"
                  />
                </div>

                <button type="submit" className="btn btn-primary submit-order-btn">
                  Send order via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
