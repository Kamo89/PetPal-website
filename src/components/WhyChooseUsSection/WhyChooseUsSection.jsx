import TrustSignalCard from './TrustSignalCard';
import styles from './WhyChooseUsSection.module.css';

/**
 * WhyChooseUsSection Component
 *
 * Displays exactly 4 trust signal cards in a responsive grid layout,
 * highlighting PetPal SA's competitive advantages: certified staff,
 * safe environment, affordable pricing, and happy customers.
 *
 * Each card animates into view when it enters the viewport using
 * the Intersection Observer API. If the user prefers reduced motion,
 * cards are displayed without animation.
 *
 * Layout:
 * - Mobile (<768px): 1 column
 * - Tablet (768px-1023px): 2 columns
 * - Desktop (≥1024px): 4 columns
 */

const trustSignals = [
  {
    id: 'certified-staff',
    icon: '/images/icons/certified.svg',
    title: 'Certified Staff',
    description: 'Our team is fully trained and certified in professional pet care and grooming techniques.',
  },
  {
    id: 'safe-environment',
    icon: '/images/icons/safe.svg',
    title: 'Safe Environment',
    description: 'Clean, secure facilities designed to keep your pets comfortable and stress-free.',
  },
  {
    id: 'affordable-pricing',
    icon: '/images/icons/affordable.svg',
    title: 'Affordable Pricing',
    description: 'Quality pet care services at competitive prices that fit every budget.',
  },
  {
    id: 'happy-customers',
    icon: '/images/icons/happy.svg',
    title: 'Happy Customers',
    description: 'Hundreds of satisfied pet owners trust us with their beloved companions.',
  },
];

function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className={styles.section} aria-label="Why Choose Us">
      <div className={styles.container}>
        <h2 className={styles.heading}>Why Choose Us</h2>
        <div className={styles.grid}>
          {trustSignals.map((signal) => (
            <TrustSignalCard
              key={signal.id}
              icon={signal.icon}
              title={signal.title}
              description={signal.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
