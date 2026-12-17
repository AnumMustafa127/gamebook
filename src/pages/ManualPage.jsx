import { Link } from 'react-router-dom';
import { manualContent } from '../content/manual';
import { siteConfig } from '../config/site';
import SeoHead from '../components/SeoHead';

export default function ManualPage() {
  return (
    <section className="section">
      <SeoHead
        title="User Manual"
        description={`Download the A5 reading copy user manual for ${siteConfig.brandName}.`}
        path="/manual"
      />

      <div className="container" style={{ maxWidth: '820px' }}>
        <div className="section-header">
          <span className="eyebrow">Documentation</span>
          <h1>{manualContent.title}</h1>
          <hr className="gold-divider" />
          <p className="section-lead">{manualContent.description}</p>
        </div>

        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2>Download A5 Reading Copy (PDF)</h2>
          <p>
            Keep a printable copy of the setup, rules for all four games, and care instructions handy.
          </p>
          <a
            href={manualContent.pdfPath}
            download={manualContent.pdfFilename}
            className="btn btn-primary"
          >
            Download User Manual (PDF)
          </a>
        </div>

        <div className="card">
          <h2>What’s inside the manual</h2>
          <hr className="gold-divider" />
          <ol style={{ margin: 0, paddingLeft: '1.3rem', display: 'grid', gap: '0.65rem' }}>
            {manualContent.sections.map((section) => (
              <li key={section}>{section}</li>
            ))}
          </ol>
          <div style={{ marginTop: '1.75rem' }}>
            <Link to="/games" className="btn btn-secondary">
              Read game rules online
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
