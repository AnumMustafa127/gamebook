import { useEffect, useRef } from 'react';
import SmartImage from './SmartImage';
import './Lightbox.css';

export default function Lightbox({ item, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeBtnRef}
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close image preview"
        >
          &times;
        </button>
        <div className="lightbox-media">
          <SmartImage
            src={item.src}
            alt={item.alt}
            fallbackType={item.fallbackType}
            className="lightbox-img"
            loading="eager"
          />
        </div>
        <p className="lightbox-caption">{item.caption}</p>
      </div>
    </div>
  );
}
