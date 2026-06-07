/**
 * GallerySection Component
 *
 * Displays pet photos and before/after grooming examples in a responsive
 * grid layout. Before/after pairs are visually grouped side by side with
 * labels. Single images fill remaining grid slots.
 *
 * Grid breakpoints:
 * - <576px: 1 column
 * - 576px-991px: 2 columns
 * - ≥992px: 3+ columns
 *
 * Features:
 * - Hover zoom animation on images (scale 1.05-1.1, ≤300ms)
 * - Tap to open image in full-screen modal overlay
 * - Error placeholder for failed image loads
 * - Intersection Observer for scroll-triggered fade-in
 * - Minimum 6 images with at least 3 before/after pairs
 */

import { useState } from 'react';
import { galleryItems } from '../../data/gallery';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import GalleryImage from './GalleryImage';
import ImageModal from './ImageModal';
import styles from './GallerySection.module.css';

function GallerySection() {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.25 });
  const [modalImage, setModalImage] = useState(null);

  // Group before/after pairs by pairId
  const pairs = [];
  const singles = [];
  const processedPairIds = new Set();

  galleryItems.forEach((item) => {
    if (item.type === 'before' || item.type === 'after') {
      if (!processedPairIds.has(item.pairId)) {
        const beforeItem = galleryItems.find(
          (i) => i.pairId === item.pairId && i.type === 'before'
        );
        const afterItem = galleryItems.find(
          (i) => i.pairId === item.pairId && i.type === 'after'
        );
        if (beforeItem && afterItem) {
          pairs.push({ before: beforeItem, after: afterItem, pairId: item.pairId });
          processedPairIds.add(item.pairId);
        }
      }
    } else {
      singles.push(item);
    }
  });

  const openModal = (item) => {
    setModalImage(item);
  };

  const closeModal = () => {
    setModalImage(null);
  };

  return (
    <section
      id="gallery"
      className={styles.gallery}
      ref={ref}
      aria-label="Pet Gallery"
    >
      <div className={`${styles.container} ${isIntersecting ? styles.visible : ''}`}>
        <h2 className={styles.heading}>Our Gallery</h2>
        <p className={styles.subheading}>
          See the amazing grooming transformations and happy pets we care for
        </p>
        <div className={styles.grid}>
          {/* Before/After Pairs */}
          {pairs.map((pair) => (
            <div key={pair.pairId} className={styles.pairGroup} role="group" aria-label={`Before and after grooming comparison`}>
              <div className={styles.pairImageWrapper}>
                <span className={styles.pairLabel}>Before</span>
                <GalleryImage
                  src={pair.before.src}
                  alt={pair.before.alt}
                  isBefore
                  pairId={pair.pairId}
                  onClick={() => openModal(pair.before)}
                />
              </div>
              <div className={styles.pairImageWrapper}>
                <span className={styles.pairLabel}>After</span>
                <GalleryImage
                  src={pair.after.src}
                  alt={pair.after.alt}
                  isAfter
                  pairId={pair.pairId}
                  onClick={() => openModal(pair.after)}
                />
              </div>
            </div>
          ))}

          {/* Single Images */}
          {singles.map((item) => (
            <GalleryImage
              key={item.id}
              src={item.src}
              alt={item.alt}
              onClick={() => openModal(item)}
            />
          ))}
        </div>
      </div>

      {/* Image Modal */}
      <ImageModal
        src={modalImage?.src || ''}
        alt={modalImage?.alt || ''}
        isOpen={modalImage !== null}
        onClose={closeModal}
      />
    </section>
  );
}

export default GallerySection;
