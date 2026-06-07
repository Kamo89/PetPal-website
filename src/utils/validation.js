/**
 * Contact form validation utility for PetPal SA.
 *
 * Validates name, phone, email, and message fields according to
 * business rules: all required, character limits enforced, phone
 * format restricted to digits/spaces/optional leading "+", and
 * email must contain "@" followed by a valid domain.
 */

/**
 * Validates contact form data and returns an array of validation errors.
 * An empty array indicates all fields are valid.
 *
 * @param {Object} data - The form data to validate
 * @param {string} data.name - Customer name (required, max 50 chars)
 * @param {string} data.phone - Phone number (required, max 15 chars, digits/spaces/optional leading "+")
 * @param {string} data.email - Email address (required, max 254 chars, must contain "@" + domain)
 * @param {string} data.message - Message body (required, max 500 chars)
 * @returns {Array<{field: string, message: string}>} Array of validation error objects
 */
export function validateContactForm(data) {
  const errors = [];

  // Name validation
  if (!data.name || data.name.trim() === '') {
    errors.push({ field: 'name', message: 'Name is required' });
  } else if (data.name.length > 50) {
    errors.push({ field: 'name', message: 'Name must be 50 characters or less' });
  }

  // Phone validation
  if (!data.phone || data.phone.trim() === '') {
    errors.push({ field: 'phone', message: 'Phone is required' });
  } else if (data.phone.length > 15) {
    errors.push({ field: 'phone', message: 'Phone must be 15 characters or less' });
  } else if (!/^\+?[\d\s]*$/.test(data.phone)) {
    errors.push({ field: 'phone', message: 'Phone may only contain digits, spaces, and an optional leading +' });
  }

  // Email validation
  if (!data.email || data.email.trim() === '') {
    errors.push({ field: 'email', message: 'Email is required' });
  } else if (data.email.length > 254) {
    errors.push({ field: 'email', message: 'Email must be 254 characters or less' });
  } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(data.email)) {
    errors.push({ field: 'email', message: 'Email must contain @ followed by a domain' });
  }

  // Message validation
  if (!data.message || data.message.trim() === '') {
    errors.push({ field: 'message', message: 'Message is required' });
  } else if (data.message.length > 500) {
    errors.push({ field: 'message', message: 'Message must be 500 characters or less' });
  }

  return errors;
}
