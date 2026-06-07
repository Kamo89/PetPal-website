/**
 * ImageModal Component
 *
 * Displays a gallery image in a full-screen overlay modal. Provides
 * multiple ways to close: backdrop click, close button, and Escape key.
 * Implements focus trapping for accessibility — focus cycles between
 * the close button and the modal content while open.
 *
 * Props:
 * - src (string): Image source URL for the enlarged view
 * - alt (string): Descriptive alt text for the image
 * - isOpen (boolean): Whether the modal is currently visible
 * - onClose (function): Handler called to close the modal
 */

import { useEffect, useRef, useCallback } from 'react';
import styles from './GallerySection.module.css';

function ImageModal({ src, alt, isOpen, onClose }) {
  const overlayRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Store the previously focused element and focus the close button on open
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      // Small delay to ensure the modal is rendered before focusing
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  // Handle Escape key press
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      // Focus trapping: Tab and Shift+Tab cycle within the modal
      if (e.key === 'Tab') {
        const focusableElements = overlayRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        if (!focusableElements || focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    },
    [onClose]
  );

  // Attach keydown listener when modal is open
  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      // Prevent body scroll while modal is open
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    }
  }, [isOpen, handleKeyDown]);

  // Handle backdrop click (close only when clicking the overlay itself)
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={styles.modalOverlay}
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={`Enlarged view of ${alt}`}
    >
      <div className={styles.modalContent}>
        <button
          className={styles.modalClose}
          onClick={onClose}
          ref={closeButtonRef}
          aria-label="Close image modal"
          type="button"
        >
          ✕
        </button>
        <img src={src} alt={alt} className={styles.modalImage} />
        <p className={styles.modalAlt}>{alt}</p>
      </div>
    </div>
  );
}

export default ImageModal;
