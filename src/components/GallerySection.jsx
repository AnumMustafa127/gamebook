import { useState } from 'react';
import { homeContent } from '../content/home';
import SmartImage from './SmartImage';
import Lightbox from './Lightbox';
import './GallerySection.css';

export default function GallerySection() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section id="gallery" className="section" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="section-header centered">
          <span className="eyebrow">Gallery</span>
          <h2 id="gallery-heading">{homeContent.gallery.title}</h2>
          <hr className="gold-divider centered" />
          <p className="section-lead">{homeContent.gallery.subtitle}</p>
        </div>

        <div className="gallery-grid">
          {homeContent.gallery.items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card"
              onClick={() => setSelectedItem(item)}
              aria-label={`View larger: ${item.caption}`}
            >
              <div className="gallery-media">
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  fallbackType={item.fallbackType}
                  className="gallery-img"
                />
              </div>
              <span className="gallery-caption">{item.caption}</span>
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </section>
  );
}
