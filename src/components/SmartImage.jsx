import { useState } from 'react';
import BookIllustration from './BookIllustration';

/**
 * Loads a real product photo if present in public/images/,
 * and falls back gracefully to the matching SVG illustration if missing.
 */
export default function SmartImage({
  src,
  alt,
  fallbackType = 'hero',
  className = '',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return <BookIllustration variant={fallbackType} className={className} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
