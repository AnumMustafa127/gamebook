import { Link } from 'react-router-dom';
import { siteConfig, isConfigured, getWhatsAppUrl } from '../config/site';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  const waUrl = getWhatsAppUrl(`Hello, I have a question about ${siteConfig.brandName}.`);
  const hasInstagram = isConfigured(siteConfig.socials?.instagram);
  const hasFacebook = isConfigured(siteConfig.socials?.facebook);
  const hasYoutube = isConfigured(siteConfig.socials?.youtube);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3>{siteConfig.brandName}</h3>
          <p className="footer-tagline">{siteConfig.tagline}</p>
          {siteConfig.deliveryAcrossPakistan && (
            <p className="footer-delivery">{siteConfig.deliveryText}</p>
          )}
        </div>

        <div>
          <h4>Explore</h4>
          <ul className="footer-links">
            <li><Link to="/games">Games &amp; Rules</Link></li>
            <li><Link to="/order">Order</Link></li>
            <li><Link to="/manual">User Manual</Link></li>
            <li><Link to="/about">About &amp; Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className="footer-links">
            {isConfigured(siteConfig.city) && <li>{siteConfig.city}</li>}
            {isConfigured(siteConfig.phone) && (
              <li>
                <a href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}>{siteConfig.phone}</a>
              </li>
            )}
            {isConfigured(siteConfig.email) && (
              <li>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
            )}
            {waUrl && (
              <li>
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  Message on WhatsApp
                </a>
              </li>
            )}
            {!isConfigured(siteConfig.city) &&
              !isConfigured(siteConfig.phone) &&
              !isConfigured(siteConfig.email) &&
              !waUrl && (
                <li>
                  <Link to="/about">Contact page</Link>
                </li>
              )}
          </ul>
        </div>

        {(hasInstagram || hasFacebook || hasYoutube) && (
          <div>
            <h4>Follow</h4>
            <div className="social-row">
              {hasInstagram && (
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="social-link"
                >
                  Instagram
                </a>
              )}
              {hasFacebook && (
                <a
                  href={siteConfig.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="social-link"
                >
                  Facebook
                </a>
              )}
              {hasYoutube && (
                <a
                  href={siteConfig.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="social-link"
                >
                  YouTube
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="container footer-bottom">
        <p>&copy; {year} {siteConfig.brandName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
