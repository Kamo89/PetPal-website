import styles from './TestimonialsSection.module.css';

/**
 * TestimonialCard Component
 *
 * Renders an individual customer testimonial with a quote, customer name,
 * and an optional pet name. When petName is not provided, the component
 * does not render any placeholder element — it simply omits the pet name
 * line entirely.
 *
 * @param {Object} props
 * @param {string} props.quote - Customer review text (max 300 characters)
 * @param {string} props.customerName - Name of the customer
 * @param {string} [props.petName] - Optional name of the customer's pet
 */
function TestimonialCard({ quote, customerName, petName }) {
  return (
    <article className={styles.card}>
      <blockquote className={styles.quote}>
        <p>{quote}</p>
      </blockquote>
      <div className={styles.customerInfo}>
        <span className={styles.customerName}>{customerName}</span>
        {petName && (
          <span className={styles.petName}>Pet: {petName}</span>
        )}
      </div>
    </article>
  );
}

export default TestimonialCard;
