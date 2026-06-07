/**
 * PricingSection Component
 *
 * Displays grooming and pet sitting pricing packages in a responsive grid.
 * Each package is rendered as a PricingCard with the package name, price in
 * South African Rand, and type-specific details (services list or duration).
 *
 * Uses the useIntersectionObserver hook for scroll-triggered fade-in animation.
 * Data is imported from src/data/pricing.js.
 */

import { pricingPackages } from '../../data/pricing';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import PricingCard from './PricingCard';
import styles from './PricingSection.module.css';

function PricingSection() {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.25 });

  const groomingPackages = pricingPackages.filter((pkg) => pkg.type === 'grooming');
  const sittingPackages = pricingPackages.filter((pkg) => pkg.type === 'sitting');

  return (
    <section
      id="pricing"
      className={styles.pricing}
      ref={ref}
      aria-label="Pricing Packages"
    >
      <div className={`${styles.container} ${isIntersecting ? styles.visible : ''}`}>
        <h2 className={styles.heading}>Our Packages</h2>
        <p className={styles.subheading}>
          Affordable care packages for every pet and budget
        </p>

        <div className={styles.categoryGroup}>
          <h3 className={styles.categoryHeading}>Grooming Packages</h3>
          <div className={styles.grid}>
            {groomingPackages.map((pkg) => (
              <PricingCard
                key={pkg.id}
                name={pkg.name}
                price={pkg.price}
                services={pkg.services}
                type={pkg.type}
              />
            ))}
          </div>
        </div>

        <div className={styles.categoryGroup}>
          <h3 className={styles.categoryHeading}>Pet Sitting Packages</h3>
          <div className={styles.grid}>
            {sittingPackages.map((pkg) => (
              <PricingCard
                key={pkg.id}
                name={pkg.name}
                price={pkg.price}
                duration={pkg.duration}
                type={pkg.type}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
