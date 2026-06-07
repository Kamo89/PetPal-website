/**
 * PricingCard Component
 *
 * Renders an individual pricing package card with visual hierarchy:
 * - Package name as the most prominent text element
 * - Price prefixed with "R" as the second most prominent element
 * - Supporting details (services list for grooming, duration for sitting) in smaller text
 * - CTA button that scrolls to the Contact section for booking
 *
 * Props:
 * - name (string): Package name displayed as the card heading
 * - price (string|number): Price in South African Rand
 * - services (string[]): List of included services (grooming packages)
 * - duration (string): Duration description (sitting packages)
 * - type ('grooming' | 'sitting'): Package type determining which details to show
 */

import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import styles from './PricingSection.module.css';

function PricingCard({ name, price, services, duration, type }) {
  const scrollToSection = useSmoothScroll();

  const handleCtaClick = () => {
    scrollToSection('contact');
  };

  return (
    <article className={styles.card}>
      <h3 className={styles.cardName}>{name}</h3>
      <p className={styles.cardPrice}>R{price}</p>

      <div className={styles.cardDetails}>
        {type === 'grooming' && services && services.length > 0 && (
          <ul className={styles.servicesList}>
            {services.map((service, index) => (
              <li key={index} className={styles.serviceItem}>
                {service}
              </li>
            ))}
          </ul>
        )}

        {type === 'sitting' && duration && (
          <p className={styles.duration}>{duration}</p>
        )}
      </div>

      <button
        className={styles.ctaButton}
        onClick={handleCtaClick}
        aria-label={`Book ${name}`}
      >
        Book Now
      </button>
    </article>
  );
}

export default PricingCard;
