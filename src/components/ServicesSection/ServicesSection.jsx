/**
 * ServicesSection Component
 *
 * Displays all pet care services offered by PetPal SA in a responsive
 * grid layout. Each service is rendered as an individual ServiceCard
 * with an icon, name, and description. The section uses the
 * useIntersectionObserver hook for scroll-triggered fade-in animation.
 *
 * Services data is imported from src/data/services.js and includes:
 * Grooming, Bathing, Nail Trimming, Pet Sitting, and Pet Walking.
 */

import { services } from '../../data/services';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import ServiceCard from './ServiceCard';
import styles from './ServicesSection.module.css';

function ServicesSection() {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.25 });

  return (
    <section
      id="services"
      className={styles.services}
      ref={ref}
      aria-label="Our Services"
    >
      <div className={`${styles.container} ${isIntersecting ? styles.visible : ''}`}>
        <h2 className={styles.heading}>Our Services</h2>
        <p className={styles.subheading}>
          Professional pet care tailored to your furry friend's needs
        </p>
        <div className={styles.grid}>
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              name={service.name}
              icon={service.icon}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
