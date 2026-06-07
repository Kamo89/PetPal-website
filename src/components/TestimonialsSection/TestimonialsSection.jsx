import { testimonials } from '../../data/testimonials';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import TestimonialCard from './TestimonialCard';
import styles from './TestimonialsSection.module.css';

/**
 * TestimonialsSection Component
 *
 * Displays customer review cards in a responsive grid layout.
 * Renders a minimum of 3 testimonials from the data file (currently 4).
 * Each card shows a quote, customer name, and optional pet name.
 *
 * All cards are fully visible within the viewport or accessible via
 * scrolling — no content is clipped or hidden. Uses Intersection Observer
 * for a subtle fade-in animation when the section enters the viewport.
 *
 * Layout:
 * - Mobile (<768px): 1 column
 * - Tablet (768px-1023px): 2 columns
 * - Desktop (≥1024px): 2-3 columns
 */
function TestimonialsSection() {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.25 });

  return (
    <section id="testimonials" className={styles.section} aria-label="Testimonials">
      <div className={styles.container}>
        <h2 className={styles.heading}>What Our Customers Say</h2>
        <div
          ref={ref}
          className={`${styles.grid} ${isIntersecting ? styles.gridVisible : ''}`}
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              quote={testimonial.quote}
              customerName={testimonial.customerName}
              petName={testimonial.petName}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
