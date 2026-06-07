/**
 * ServiceCard Component
 *
 * Renders an individual service card with an icon, service name,
 * and description. Applies a scale transform on hover (pointer devices)
 * and tap (touch devices) with a transition completing within 300ms.
 *
 * Props:
 * - name (string): The service name displayed as the card heading
 * - icon (string): Path to the icon/illustration for the service
 * - description (string): Brief description of the service
 */

import styles from './ServicesSection.module.css';

function ServiceCard({ name, icon, description }) {
  return (
    <article className={styles.card} tabIndex={0}>
      <div className={styles.iconWrapper}>
        <img
          src={icon}
          alt={`${name} icon`}
          className={styles.icon}
          loading="lazy"
        />
      </div>
      <h3 className={styles.cardName}>{name}</h3>
      <p className={styles.cardDescription}>{description}</p>
    </article>
  );
}

export default ServiceCard;
