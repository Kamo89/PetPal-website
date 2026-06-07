/**
 * ContactForm Component
 *
 * Renders a contact form with Name, Phone, Email, and Message fields.
 * Integrates client-side validation via validateContactForm utility.
 *
 * Behavior:
 * - Validation runs on form submit (not on blur)
 * - Field-specific error messages display below each input
 * - Errors clear when the user modifies the corresponding field
 * - On valid submission: attempts Formspree POST, falls back to mailto
 * - Shows success message and clears form on valid submission
 * - Shows generic error on network failure
 */

import { useState } from 'react';
import { validateContactForm } from '../../utils/validation';
import { siteConfig } from '../../data/siteConfig';
import styles from './ContactSection.module.css';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpzvqrwl';

const initialFormData = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

function ContactForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Returns the error message for a specific field, or empty string if none.
   */
  function getFieldError(field) {
    const error = errors.find((e) => e.field === field);
    return error ? error.message : '';
  }

  /**
   * Handles input changes — updates form data and clears the
   * corresponding field error when the user modifies a field.
   */
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field when user modifies it
    setErrors((prev) => prev.filter((err) => err.field !== name));
    // Clear submit-level messages on any change
    if (submitError) setSubmitError('');
    if (isSubmitted) setIsSubmitted(false);
  }

  /**
   * Handles form submission:
   * 1. Validates all fields
   * 2. If invalid, displays field-specific errors
   * 3. If valid, attempts Formspree submission
   * 4. On network failure, shows generic error
   * 5. On success, shows success message and clears form
   */
  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateContactForm(formData);

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData(initialFormData);
        setErrors([]);
      } else {
        // Formspree returned an error — fall back to mailto
        openMailtoFallback();
      }
    } catch {
      // Network failure — show generic error
      setSubmitError(
        'Something went wrong. Please try again or contact us directly at ' +
          siteConfig.contact.phone +
          ' or ' +
          siteConfig.contact.email +
          '.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  /**
   * Opens a mailto link as a fallback when Formspree is unavailable.
   */
  function openMailtoFallback() {
    const subject = encodeURIComponent(`Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
    // Still show success since the mailto client will open
    setIsSubmitted(true);
    setFormData(initialFormData);
    setErrors([]);
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact form"
    >
      {/* Success message */}
      {isSubmitted && (
        <div className={styles.successMessage} role="alert">
          Thank you for your message! We'll get back to you soon.
        </div>
      )}

      {/* Generic submission error */}
      {submitError && (
        <div className={styles.errorBanner} role="alert">
          {submitError}
        </div>
      )}

      {/* Name field */}
      <div className={styles.fieldGroup}>
        <label htmlFor="contact-name" className={styles.label}>
          Name
        </label>
        <input
          type="text"
          id="contact-name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          maxLength={50}
          className={`${styles.input} ${getFieldError('name') ? styles.inputError : ''}`}
          placeholder="Your full name"
          aria-describedby={getFieldError('name') ? 'name-error' : undefined}
          aria-invalid={!!getFieldError('name')}
        />
        {getFieldError('name') && (
          <span id="name-error" className={styles.fieldError} role="alert">
            {getFieldError('name')}
          </span>
        )}
      </div>

      {/* Phone field */}
      <div className={styles.fieldGroup}>
        <label htmlFor="contact-phone" className={styles.label}>
          Phone
        </label>
        <input
          type="tel"
          id="contact-phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          maxLength={15}
          className={`${styles.input} ${getFieldError('phone') ? styles.inputError : ''}`}
          placeholder="+27 12 345 6789"
          aria-describedby={getFieldError('phone') ? 'phone-error' : undefined}
          aria-invalid={!!getFieldError('phone')}
        />
        {getFieldError('phone') && (
          <span id="phone-error" className={styles.fieldError} role="alert">
            {getFieldError('phone')}
          </span>
        )}
      </div>

      {/* Email field */}
      <div className={styles.fieldGroup}>
        <label htmlFor="contact-email" className={styles.label}>
          Email
        </label>
        <input
          type="email"
          id="contact-email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          maxLength={254}
          className={`${styles.input} ${getFieldError('email') ? styles.inputError : ''}`}
          placeholder="you@example.com"
          aria-describedby={getFieldError('email') ? 'email-error' : undefined}
          aria-invalid={!!getFieldError('email')}
        />
        {getFieldError('email') && (
          <span id="email-error" className={styles.fieldError} role="alert">
            {getFieldError('email')}
          </span>
        )}
      </div>

      {/* Message field */}
      <div className={styles.fieldGroup}>
        <label htmlFor="contact-message" className={styles.label}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          maxLength={500}
          rows={5}
          className={`${styles.textarea} ${getFieldError('message') ? styles.inputError : ''}`}
          placeholder="Tell us how we can help..."
          aria-describedby={getFieldError('message') ? 'message-error' : undefined}
          aria-invalid={!!getFieldError('message')}
        />
        {getFieldError('message') && (
          <span id="message-error" className={styles.fieldError} role="alert">
            {getFieldError('message')}
          </span>
        )}
      </div>

      {/* Submit button */}
      <button
        type="submit"
        className={styles.submitButton}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}

export default ContactForm;
