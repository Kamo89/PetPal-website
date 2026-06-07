/**
 * GalleryImage Component
 *
 * Renders a single gallery image with hover zoom effect (scale 1.05-1.1,
 * completing within 300ms). Shows a placeholder graphic when the image
 * fails to load, preserving the grid layout. On tap (touch devices) or
 * click, opens the image in a modal overlay.
 *
 * Props:
 * - src (string): Image source URL
 * - alt (string): Descriptive alt text for the image
 * - isBefore (boolean, optional): Whether this is a "before" image
 * - isAfter (boolean, optional): Whether this is an "after" image
 * - pairId (string, optional): ID linking before/after pairs
 * - onClick (function): Handler called when image is clicked/tapped
 */

import { useState } from 'react';
import styles from './GallerySection.module.css';

function GalleryImage({ src, alt, onClick }) {
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    setHasError(true);
  };

  const handleClick = () => {
    if (!hasError && onClick) {
      onClick();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      className={styles.imageContainer}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View ${alt} in full size`}
    >
      {hasError ? (
        <div className={styles.placeholder}>
          <svg
            className={styles.placeholderIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <p className={styles.placeholderText}>Image unavailable</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={styles.image}
          loading="lazy"
          onError={handleError}
        />
      )}
    </div>
  );
}

export default GalleryImage;
