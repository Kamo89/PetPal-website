import { describe, it, expect } from 'vitest';
import { validateContactForm } from '../../utils/validation.js';

describe('validateContactForm', () => {
  const validData = {
    name: 'John Doe',
    phone: '+27 82 123 4567',
    email: 'john@example.com',
    message: 'I would like to book a grooming session.',
  };

  it('returns empty array for valid data', () => {
    const errors = validateContactForm(validData);
    expect(errors).toEqual([]);
  });

  describe('name validation', () => {
    it('returns error when name is empty', () => {
      const errors = validateContactForm({ ...validData, name: '' });
      expect(errors).toContainEqual({ field: 'name', message: 'Name is required' });
    });

    it('returns error when name is only whitespace', () => {
      const errors = validateContactForm({ ...validData, name: '   ' });
      expect(errors).toContainEqual({ field: 'name', message: 'Name is required' });
    });

    it('returns error when name exceeds 50 characters', () => {
      const errors = validateContactForm({ ...validData, name: 'A'.repeat(51) });
      expect(errors).toContainEqual({ field: 'name', message: 'Name must be 50 characters or less' });
    });

    it('accepts name with exactly 50 characters', () => {
      const errors = validateContactForm({ ...validData, name: 'A'.repeat(50) });
      const nameErrors = errors.filter(e => e.field === 'name');
      expect(nameErrors).toHaveLength(0);
    });
  });

  describe('phone validation', () => {
    it('returns error when phone is empty', () => {
      const errors = validateContactForm({ ...validData, phone: '' });
      expect(errors).toContainEqual({ field: 'phone', message: 'Phone is required' });
    });

    it('returns error when phone is only whitespace', () => {
      const errors = validateContactForm({ ...validData, phone: '   ' });
      expect(errors).toContainEqual({ field: 'phone', message: 'Phone is required' });
    });

    it('returns error when phone exceeds 15 characters', () => {
      const errors = validateContactForm({ ...validData, phone: '1234567890123456' });
      expect(errors).toContainEqual({ field: 'phone', message: 'Phone must be 15 characters or less' });
    });

    it('returns error when phone contains invalid characters', () => {
      const errors = validateContactForm({ ...validData, phone: '082-123-4567' });
      expect(errors).toContainEqual({
        field: 'phone',
        message: 'Phone may only contain digits, spaces, and an optional leading +',
      });
    });

    it('returns error when + is not at the start', () => {
      const errors = validateContactForm({ ...validData, phone: '082+123' });
      expect(errors).toContainEqual({
        field: 'phone',
        message: 'Phone may only contain digits, spaces, and an optional leading +',
      });
    });

    it('accepts phone with leading + and digits', () => {
      const errors = validateContactForm({ ...validData, phone: '+27821234567' });
      const phoneErrors = errors.filter(e => e.field === 'phone');
      expect(phoneErrors).toHaveLength(0);
    });

    it('accepts phone with digits and spaces', () => {
      const errors = validateContactForm({ ...validData, phone: '082 123 4567' });
      const phoneErrors = errors.filter(e => e.field === 'phone');
      expect(phoneErrors).toHaveLength(0);
    });
  });

  describe('email validation', () => {
    it('returns error when email is empty', () => {
      const errors = validateContactForm({ ...validData, email: '' });
      expect(errors).toContainEqual({ field: 'email', message: 'Email is required' });
    });

    it('returns error when email is only whitespace', () => {
      const errors = validateContactForm({ ...validData, email: '   ' });
      expect(errors).toContainEqual({ field: 'email', message: 'Email is required' });
    });

    it('returns error when email exceeds 254 characters', () => {
      const longEmail = 'a'.repeat(250) + '@b.co';
      const errors = validateContactForm({ ...validData, email: longEmail });
      expect(errors).toContainEqual({ field: 'email', message: 'Email must be 254 characters or less' });
    });

    it('returns error when email has no @', () => {
      const errors = validateContactForm({ ...validData, email: 'johnexample.com' });
      expect(errors).toContainEqual({ field: 'email', message: 'Email must contain @ followed by a domain' });
    });

    it('returns error when email has no domain after @', () => {
      const errors = validateContactForm({ ...validData, email: 'john@' });
      expect(errors).toContainEqual({ field: 'email', message: 'Email must contain @ followed by a domain' });
    });

    it('returns error when email domain has no dot', () => {
      const errors = validateContactForm({ ...validData, email: 'john@example' });
      expect(errors).toContainEqual({ field: 'email', message: 'Email must contain @ followed by a domain' });
    });

    it('accepts valid email with @ and domain', () => {
      const errors = validateContactForm({ ...validData, email: 'user@domain.co.za' });
      const emailErrors = errors.filter(e => e.field === 'email');
      expect(emailErrors).toHaveLength(0);
    });
  });

  describe('message validation', () => {
    it('returns error when message is empty', () => {
      const errors = validateContactForm({ ...validData, message: '' });
      expect(errors).toContainEqual({ field: 'message', message: 'Message is required' });
    });

    it('returns error when message is only whitespace', () => {
      const errors = validateContactForm({ ...validData, message: '   ' });
      expect(errors).toContainEqual({ field: 'message', message: 'Message is required' });
    });

    it('returns error when message exceeds 500 characters', () => {
      const errors = validateContactForm({ ...validData, message: 'A'.repeat(501) });
      expect(errors).toContainEqual({ field: 'message', message: 'Message must be 500 characters or less' });
    });

    it('accepts message with exactly 500 characters', () => {
      const errors = validateContactForm({ ...validData, message: 'A'.repeat(500) });
      const msgErrors = errors.filter(e => e.field === 'message');
      expect(msgErrors).toHaveLength(0);
    });
  });

  describe('multiple errors', () => {
    it('returns errors for all empty fields', () => {
      const errors = validateContactForm({ name: '', phone: '', email: '', message: '' });
      expect(errors).toHaveLength(4);
      expect(errors.map(e => e.field)).toEqual(['name', 'phone', 'email', 'message']);
    });
  });
});
