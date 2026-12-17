import { useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig, isConfigured, getWhatsAppUrl } from '../config/site';
import SeoHead from '../components/SeoHead';
import './AboutContactPage.css';

export default function AboutContactPage() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const directWa = getWhatsAppUrl(`Hello, I would like to know more about ${siteConfig.brandName}.`);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message.');
      return;
    }
    setError('');
    const url = getWhatsAppUrl(`Message from ${name.trim()}:\n${message.trim()}`);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section className="section">
      <SeoHead
        title="About & Contact"
        description={`Learn about ${siteConfig.brandName} and get in touch with us in Pakistan.`}
        path="/about"
      />

      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Our story</span>
          <h1>About {siteConfig.brandName}</h1>
          <hr className="gold-divider" />
          <p className="section-lead">
            A family board-game book designed to fit four classic games into one compact, shelf-ready wooden volume.
          </p>
        </div>

        <div className="about-grid">
          <div className="card">
            <h2>Four classic games in one book</h2>
            <p>
              {siteConfig.brandName} was created for homes where board games bring everyone around the table—without cluttering cupboards with four separate boxes.
            </p>
            <p>
              Open the wooden cover like a real book to find three inside board pages: Ludo, Chess, and Nine Men’s Morris. Using the 24 two-colour Morris discs, the chessboard also doubles as a full Draughts board.
            </p>
            <p>
              Every piece tucks neatly into the four-compartment drawer, and two wooden stand sticks let the book stand upright on a shelf between games.
            </p>

            <hr className="gold-divider" />
            <h3>Contact details</h3>
            <ul className="contact-details-list">
              {isConfigured(siteConfig.city) && (
                <li>
                  <strong>Location:</strong> {siteConfig.city}
                </li>
              )}
              {isConfigured(siteConfig.phone) && (
                <li>
                  <strong>Phone:</strong>{' '}
                  <a href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}>{siteConfig.phone}</a>
                </li>
              )}
              {isConfigured(siteConfig.email) && (
                <li>
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
              )}
              {siteConfig.deliveryAcrossPakistan && (
                <li>
                  <strong>Delivery:</strong> {siteConfig.deliveryText}
                </li>
              )}
            </ul>

            <div className="about-actions">
              {directWa && (
                <a href={directWa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Chat on WhatsApp
                </a>
              )}
              <Link to="/order" className="btn btn-secondary">
                Go to Order page
              </Link>
            </div>
          </div>

          <div className="card">
            <h2>Send us a message</h2>
            <p>Have a question about delivery, gifting, or game rules? Send a quick message via WhatsApp.</p>
            <form onSubmit={handleContactSubmit} className="contact-form" noValidate>
              <div className="form-group">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-msg">Message</label>
                <textarea
                  id="contact-msg"
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                />
              </div>

              {error && <p className="field-error">{error}</p>}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={!directWa}
                title={!directWa ? 'WhatsApp number not configured yet' : undefined}
              >
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
