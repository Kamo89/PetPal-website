/**
 * ContactSection Component
 *
 * Wrapper section for the contact form area. Provides the semantic
 * <section> element with id="contact" for navigation targeting,
 * a heading, and renders the ContactForm child component.
 *
 * Uses the useIntersectionObserver hook for scroll-triggered
 * fade-in animation when the section enters the viewport.
 */

import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import ContactForm from './ContactForm';
import styles from './ContactSection.module.css';

function ContactSection() {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.25 });

  return (
    <section
      id="contact"
      className={styles.contact}
      ref={ref}
      aria-label="Contact Us"
    >
      <div className={`${styles.container} ${isIntersecting ? styles.visible : ''}`}>
        <h2 className={styles.heading}>Get In Touch</h2>
        <p className={styles.subheading}>
          Ready to book a session or have questions? Send us a message and we'll get back to you shortly.
        </p>
        <ContactForm />
      </div>
    </section>
  );
}

export default ContactSection;
