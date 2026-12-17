import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

export default function NotFoundPage() {
  return (
    <section className="section">
      <SeoHead title="Page Not Found" path="/404" />
      <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
        <div className="card">
          <span className="eyebrow">404</span>
          <h1>Page not found</h1>
          <hr className="gold-divider centered" />
          <p>
            The page you’re looking for doesn’t exist or may have moved. Let’s get you back to the game board.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
            <Link to="/games" className="btn btn-secondary">
              See the games
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
