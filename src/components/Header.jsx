import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { siteConfig } from '../config/site';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route/hash change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Close on Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navItems = [
    { label: 'Games', to: '/games' },
    { label: 'How it works', to: '/#how-it-works' },
    { label: 'Gallery', to: '/#gallery' },
    { label: 'FAQ', to: '/#faq' },
    { label: 'Order', to: '/order' },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-mark" aria-label={`${siteConfig.brandName} home`}>
          <svg width="32" height="32" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect x="6" y="10" width="52" height="44" rx="6" fill="#5A3A24" />
            <rect x="10" y="14" width="44" height="36" rx="3" fill="#FBF6EC" />
            <line x1="32" y1="14" x2="32" y2="50" stroke="#C29A3F" strokeWidth="2.5" />
            <rect x="15" y="21" width="6" height="6" fill="#B2573A" />
            <rect x="21" y="27" width="6" height="6" fill="#B2573A" />
            <circle cx="43" cy="26" r="4.5" fill="#5A3A24" />
            <circle cx="43" cy="39" r="4.5" fill="#B2573A" />
          </svg>
          <span className="brand-name">{siteConfig.brandName}</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                {item.to.startsWith('/#') ? (
                  <Link to={item.to} className="nav-link">
                    {item.label}
                  </Link>
                ) : (
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <Link to="/order" className="btn btn-primary btn-sm">
            Order now
          </Link>
        </nav>

        <button
          type="button"
          className="hamburger-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="container">
            <ul>
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/manual" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                  User Manual
                </Link>
              </li>
              <li>
                <Link to="/about" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                  About & Contact
                </Link>
              </li>
            </ul>
            <Link
              to="/order"
              className="btn btn-primary mobile-order-btn"
              onClick={() => setMenuOpen(false)}
            >
              Order now
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
