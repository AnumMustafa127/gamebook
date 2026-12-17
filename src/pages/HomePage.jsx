import { Link } from 'react-router-dom';
import { siteConfig, isConfigured, getDisplayPrice } from '../config/site';
import { homeContent } from '../content/home';
import SeoHead from '../components/SeoHead';
import MotionSection from '../components/MotionSection';
import SmartImage from '../components/SmartImage';
import BoardSvg from '../components/BoardSvg';
import OneSetTwoGames from '../components/OneSetTwoGames';
import GallerySection from '../components/GallerySection';
import FaqAccordion from '../components/FaqAccordion';
import './HomePage.css';

function StepIcon({ index }) {
  const icons = [
    // Open book
    <svg key="0" viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
      <path d="M5 10C11 10 17 12 20 15C23 12 29 10 35 10V30C29 30 23 32 20 34C17 32 11 30 5 30V10Z" stroke="#B2573A" strokeWidth="2.2" fill="#FBF6EC" />
      <line x1="20" y1="15" x2="20" y2="34" stroke="#C29A3F" strokeWidth="2" />
    </svg>,
    // Drawer
    <svg key="1" viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
      <rect x="6" y="10" width="28" height="20" rx="4" stroke="#B2573A" strokeWidth="2.2" fill="#FBF6EC" />
      <line x1="20" y1="10" x2="20" y2="30" stroke="#C29A3F" strokeWidth="1.8" />
      <line x1="6" y1="20" x2="34" y2="20" stroke="#C29A3F" strokeWidth="1.8" />
    </svg>,
    // Turn page
    <svg key="2" viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
      <rect x="8" y="8" width="24" height="24" rx="4" stroke="#B2573A" strokeWidth="2.2" fill="#FBF6EC" />
      <rect x="13" y="13" width="7" height="7" fill="#5A3A24" />
      <rect x="20" y="20" width="7" height="7" fill="#5A3A24" />
    </svg>,
    // Play
    <svg key="3" viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
      <circle cx="15" cy="22" r="7" fill="#B2573A" />
      <circle cx="26" cy="18" r="7" fill="#5A3A24" stroke="#FBF6EC" strokeWidth="2" />
    </svg>,
  ];
  return icons[index % icons.length];
}

export default function HomePage() {
  const showPrice = isConfigured(siteConfig.price);
  const showDimensions = isConfigured(siteConfig.dimensions);
  const showWoodType = isConfigured(siteConfig.woodType);

  return (
    <>
      <SeoHead path="/" includeProductSchema />

      {/* Hero */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{homeContent.hero.eyebrow}</span>
            <h1>{siteConfig.tagline || homeContent.hero.headline}</h1>
            <p className="hero-desc">{homeContent.hero.description}</p>

            <div className="hero-meta">
              {showPrice && (
                <span className="meta-pill">
                  <strong>{getDisplayPrice()}</strong>
                </span>
              )}
              {siteConfig.deliveryAcrossPakistan && (
                <span className="meta-pill">{siteConfig.deliveryText}</span>
              )}
            </div>

            <div className="hero-actions">
              <Link to="/order" className="btn btn-primary">
                {homeContent.hero.primaryCta}
              </Link>
              <Link to="/games" className="btn btn-secondary">
                {homeContent.hero.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <SmartImage
              src="/images/hero.jpg"
              alt={`${siteConfig.brandName} open to the chessboard`}
              fallbackType="hero"
              className="hero-img"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Four games, three boards */}
      <section className="section" aria-labelledby="four-games-heading">
        <div className="container">
          <MotionSection>
            <div className="section-header centered">
              <span className="eyebrow">Inside the book</span>
              <h2 id="four-games-heading">{homeContent.fourGamesSection.title}</h2>
              <hr className="gold-divider centered" />
              <p className="section-lead">{homeContent.fourGamesSection.subtitle}</p>
            </div>

            <div className="games-cards-grid">
              {homeContent.fourGamesSection.cards.map((card) => (
                <article key={card.id} className="card game-overview-card">
                  <div className="game-card-board">
                    <BoardSvg gameId={card.id} />
                  </div>
                  <h3>{card.name}</h3>
                  <p className="game-card-meta">
                    <span>{card.players}</span> · <span>{card.boardPage}</span>
                  </p>
                  <p className="game-card-summary">{card.summary}</p>
                  <Link to={`/games?tab=${card.id}`} className="game-card-link">
                    Read rules &rarr;
                  </Link>
                </article>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* Signature Interaction: One set, two games */}
      <OneSetTwoGames />

      {/* How it works */}
      <section id="how-it-works" className="section" aria-labelledby="how-heading">
        <div className="container">
          <MotionSection>
            <div className="section-header centered">
              <span className="eyebrow">Simple setup</span>
              <h2 id="how-heading">{homeContent.howItWorks.title}</h2>
              <hr className="gold-divider centered" />
              <p className="section-lead">{homeContent.howItWorks.subtitle}</p>
            </div>

            <div className="steps-grid">
              {homeContent.howItWorks.steps.map((s, idx) => (
                <div key={s.step} className="card step-card">
                  <div className="step-top">
                    <StepIcon index={idx} />
                    <span className="step-num">{s.step}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* What's in the box & Features */}
      <section className="section section-soft" aria-labelledby="box-heading">
        <div className="container box-features-grid">
          <MotionSection className="card box-card">
            <span className="eyebrow">Complete set</span>
            <h2 id="box-heading">{homeContent.whatsInTheBox.title}</h2>
            <p className="section-lead">{homeContent.whatsInTheBox.subtitle}</p>
            <hr className="gold-divider" />
            <ul className="box-checklist">
              {homeContent.whatsInTheBox.items.map((item) => (
                <li key={item}>
                  <span className="check-badge" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {(showDimensions || showWoodType) && (
              <div className="specs-box">
                {showDimensions && (
                  <p>
                    <strong>Dimensions:</strong> {siteConfig.dimensions}
                  </p>
                )}
                {showWoodType && (
                  <p>
                    <strong>Material:</strong> {siteConfig.woodType}
                  </p>
                )}
              </div>
            )}
          </MotionSection>

          <MotionSection delay={0.08}>
            <span className="eyebrow">Craft &amp; design</span>
            <h2>{homeContent.features.title}</h2>
            <p className="section-lead">{homeContent.features.subtitle}</p>
            <hr className="gold-divider" />
            <div className="features-list">
              {homeContent.features.items.map((f) => (
                <div key={f.title} className="feature-row">
                  <h3>{f.title}</h3>
                  <p>{f.description}</p>
                </div>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* Gallery */}
      <GallerySection />

      {/* FAQ */}
      <section id="faq" className="section section-soft" aria-labelledby="faq-heading">
        <div className="container">
          <MotionSection>
            <div className="section-header centered">
              <span className="eyebrow">Questions</span>
              <h2 id="faq-heading">Frequently asked questions</h2>
              <hr className="gold-divider centered" />
            </div>
            <FaqAccordion />
          </MotionSection>
        </div>
      </section>

      {/* Final CTA Band */}
      <section className="section section-beige cta-band">
        <div className="container cta-band-inner">
          <div>
            <h2>{homeContent.ctaBand.title}</h2>
            <p>{homeContent.ctaBand.description}</p>
          </div>
          <div className="cta-band-actions">
            <Link to="/order" className="btn btn-primary">
              {homeContent.ctaBand.buttonText}
            </Link>
            <Link to="/manual" className="btn btn-secondary">
              Read user manual
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
