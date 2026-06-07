import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { validateContactForm } from '../../utils/validation.js';

/**
 * Property-based tests for contact form validation.
 * These tests verify universal correctness properties across
 * randomly generated inputs using fast-check.
 *
 * Feature: petpal-sa-website
 */

describe('Form Validation Property Tests', () => {
  /**
   * Property 4: Valid form data is accepted
   *
   * For any ContactFormData where all fields are non-empty, name ≤50 chars,
   * phone ≤15 chars containing only digits/spaces/optional leading "+",
   * email ≤254 chars containing "@" followed by a domain, and message ≤500 chars,
   * the validation function shall return no errors.
   *
   * Validates: Requirements 7.1, 7.2
   */
  it('Property 4: Valid form data is accepted', () => {
    // Arbitrary for valid name: non-empty, max 50 chars, not all whitespace
    const validName = fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0);

    // Arbitrary for valid phone: optional leading "+", then digits and spaces, max 15 chars total
    const validPhone = fc.tuple(
      fc.boolean(), // whether to include leading "+"
      fc.array(
        fc.oneof(
          fc.constantFrom('0', '1', '2', '3', '4', '5', '6', '7', '8', '9'),
          fc.constant(' ')
        ),
        { minLength: 1, maxLength: 14 }
      )
    ).map(([hasPlus, chars]) => {
      const base = chars.join('');
      const phone = hasPlus ? '+' + base : base;
      return phone.slice(0, 15);
    }).filter(p => p.trim().length > 0 && p.length <= 15);

    // Arbitrary for valid email: local@domain.tld, max 254 chars
    const validEmail = fc.tuple(
      fc.string({ minLength: 1, maxLength: 50 }).filter(s => !s.includes('@') && s.trim().length > 0),
      fc.string({ minLength: 1, maxLength: 30 }).filter(s => !s.includes('@') && !s.includes('.') && s.trim().length > 0),
      fc.string({ minLength: 1, maxLength: 10 }).filter(s => !s.includes('@') && !s.includes('.') && s.trim().length > 0)
    ).map(([local, domain, tld]) => `${local}@${domain}.${tld}`)
      .filter(e => e.length <= 254);

    // Arbitrary for valid message: non-empty, max 500 chars, not all whitespace
    const validMessage = fc.string({ minLength: 1, maxLength: 500 }).filter(s => s.trim().length > 0);

    fc.assert(
      fc.property(validName, validPhone, validEmail, validMessage, (name, phone, email, message) => {
        const errors = validateContactForm({ name, phone, email, message });
        expect(errors).toEqual([]);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Empty required fields are rejected with specific errors
   *
   * For any ContactFormData where at least one required field is an empty string,
   * the validation function shall return an error object identifying each empty field by name.
   *
   * Validates: Requirements 7.3
   */
  it('Property 5: Empty required fields are rejected with specific errors', () => {
    // Generate a subset of fields to make empty (at least one must be empty)
    const fieldsToEmpty = fc.subarray(['name', 'phone', 'email', 'message'], { minLength: 1 });

    // Valid base data for non-empty fields
    const validBase = {
      name: 'John Doe',
      phone: '+27 82 1234',
      email: 'john@example.com',
      message: 'Hello there',
    };

    fc.assert(
      fc.property(fieldsToEmpty, (emptyFields) => {
        const data = { ...validBase };
        for (const field of emptyFields) {
          data[field] = '';
        }

        const errors = validateContactForm(data);

        // Each empty field should have a corresponding error
        for (const field of emptyFields) {
          const fieldErrors = errors.filter(e => e.field === field);
          expect(fieldErrors.length).toBeGreaterThanOrEqual(1);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Invalid email format is rejected
   *
   * For any string that does not contain "@" followed by at least one char,
   * a ".", and at least one more char, the email validation shall return
   * a validation error for the email field.
   *
   * Validates: Requirements 7.4
   */
  it('Property 6: Invalid email format is rejected', () => {
    // Generate strings that do NOT match the valid email pattern /^[^@]+@[^@]+\.[^@]+$/
    const invalidEmail = fc.oneof(
      // No @ at all
      fc.string({ minLength: 1, maxLength: 100 }).filter(s => !s.includes('@') && s.trim().length > 0),
      // @ but nothing after it
      fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0).map(s => s.replace(/@/g, '') + '@'),
      // @ with domain but no dot
      fc.tuple(
        fc.string({ minLength: 1, maxLength: 50 }).filter(s => !s.includes('@') && s.trim().length > 0),
        fc.string({ minLength: 1, maxLength: 50 }).filter(s => !s.includes('@') && !s.includes('.') && s.trim().length > 0)
      ).map(([local, domain]) => `${local}@${domain}`),
      // @ with dot but nothing after dot
      fc.tuple(
        fc.string({ minLength: 1, maxLength: 50 }).filter(s => !s.includes('@') && s.trim().length > 0),
        fc.string({ minLength: 1, maxLength: 50 }).filter(s => !s.includes('@') && !s.includes('.') && s.trim().length > 0)
      ).map(([local, domain]) => `${local}@${domain}.`)
    ).filter(e => e.length <= 254); // Keep within max length to avoid length error instead of format error

    const validBase = {
      name: 'John Doe',
      phone: '+27 82 1234',
      email: 'placeholder@test.com',
      message: 'Hello there',
    };

    fc.assert(
      fc.property(invalidEmail, (email) => {
        const data = { ...validBase, email };
        const errors = validateContactForm(data);
        const emailErrors = errors.filter(e => e.field === 'email');
        expect(emailErrors.length).toBeGreaterThanOrEqual(1);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Invalid phone format is rejected
   *
   * For any string containing characters other than digits, spaces, and an
   * optional leading "+" character, the phone validation shall return a
   * validation error for the phone field.
   *
   * Validates: Requirements 7.5
   */
  it('Property 7: Invalid phone format is rejected', () => {
    // Characters that are invalid in phone numbers
    const invalidChars = 'abcdefghijklmnopqrstuvwxyz!@#$%^&*()-_=[]{}|;:\'",.<>?/\\~`';

    // Generate phone strings that contain at least one invalid character
    const invalidPhone = fc.tuple(
      fc.string({ minLength: 0, maxLength: 10 }).filter(s => /^[\d\s]*$/.test(s)),
      fc.constantFrom(...invalidChars.split('')),
      fc.string({ minLength: 0, maxLength: 3 }).filter(s => /^[\d\s]*$/.test(s))
    ).map(([before, invalid, after]) => before + invalid + after)
      .filter(p => p.trim().length > 0 && p.length <= 15);

    const validBase = {
      name: 'John Doe',
      phone: '+27 82 1234',
      email: 'john@example.com',
      message: 'Hello there',
    };

    fc.assert(
      fc.property(invalidPhone, (phone) => {
        const data = { ...validBase, phone };
        const errors = validateContactForm(data);
        const phoneErrors = errors.filter(e => e.field === 'phone');
        expect(phoneErrors.length).toBeGreaterThanOrEqual(1);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 8: Field length limits are enforced
   *
   * For any field value exceeding its maximum character limit
   * (name > 50, phone > 15, email > 254, message > 500),
   * the validation function shall return a validation error for that specific field.
   *
   * Validates: Requirements 7.1
   */
  it('Property 8: Field length limits are enforced', () => {
    const fieldConfigs = [
      { field: 'name', maxLength: 50 },
      { field: 'phone', maxLength: 15 },
      { field: 'email', maxLength: 254 },
      { field: 'message', maxLength: 500 },
    ];

    const validBase = {
      name: 'John Doe',
      phone: '+27 82 1234',
      email: 'john@example.com',
      message: 'Hello there',
    };

    // Test each field independently
    for (const { field, maxLength } of fieldConfigs) {
      // Generate strings that exceed the max length
      const overLengthValue = fc.string({ minLength: maxLength + 1, maxLength: maxLength + 100 })
        .filter(s => s.trim().length > 0);

      fc.assert(
        fc.property(overLengthValue, (value) => {
          const data = { ...validBase, [field]: value };
          const errors = validateContactForm(data);
          const fieldErrors = errors.filter(e => e.field === field);
          expect(fieldErrors.length).toBeGreaterThanOrEqual(1);
        }),
        { numRuns: 100 }
      );
    }
  });
});
