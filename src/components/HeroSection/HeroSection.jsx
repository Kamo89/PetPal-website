import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { siteConfig } from '../../data/siteConfig';
import styles from './HeroSection.module.css';

/**
 * HeroSection Component
 *
 * Clean, image-free hero with a warm gradient background,
 * decorative shapes, and strong typography. Feels cute and
 * professional without relying on photos.
 */
function HeroSection() {
  const scrollToSection = useSmoothScroll();

  const handleCtaClick = () => {
    scrollToSection('contact');
  };

  return (
    <section className={styles.hero} aria-label="Hero">
      {/* Decorative elements */}
      <div className={styles.decorCircle1} aria-hidden="true" />
      <div className={styles.decorCircle2} aria-hidden="true" />
      <div className={styles.decorCircle3} aria-hidden="true" />

      <div className={styles.content}>
        <span className={styles.tagline}>🐾 Professional Pet Grooming</span>
        <h1 className={styles.headline}>{siteConfig.headline}</h1>
        <p className={styles.description}>
          Premium grooming, bathing, and pet care services in South Africa. 
          Your furry friend deserves to look and feel amazing.
        </p>
        <div className={styles.ctaGroup}>
          <button
            type="button"
            className={styles.ctaButton}
            onClick={handleCtaClick}
          >
            {siteConfig.ctaText}
          </button>
          <button
            type="button"
            className={styles.ctaSecondary}
            onClick={() => scrollToSection('services')}
          >
            View Services →
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
