import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import styles from './WhyChooseUsSection.module.css';

/**
 * TrustSignalCard Component
 *
 * Renders an individual trust signal with an icon, title, and description.
 * Uses the Intersection Observer hook to animate into view when the card
 * enters the viewport (25% threshold). Respects prefers-reduced-motion
 * via the hook (which returns isIntersecting=true immediately when
 * reduced motion is preferred, skipping the animation trigger).
 *
 * @param {Object} props
 * @param {string} props.icon - Path to the icon image (e.g., /images/icons/certified.svg)
 * @param {string} props.title - Trust signal title text
 * @param {string} props.description - Descriptive text (10-150 characters)
 */
function TrustSignalCard({ icon, title, description }) {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.25 });

  return (
    <div
      ref={ref}
      className={`${styles.card} ${isIntersecting ? styles.cardVisible : ''}`}
    >
      <img
        src={icon}
        alt={`${title} icon`}
        className={styles.cardIcon}
        aria-hidden="true"
      />
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
    </div>
  );
}

export default TrustSignalCard;
