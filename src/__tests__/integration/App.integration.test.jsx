/**
 * Integration Tests for PetPal SA — Full-Page Interactions
 *
 * These tests render the full App component and verify user interactions
 * that span multiple components: smooth scrolling, navigation, hamburger
 * menu, image modal lifecycle, and form submission flow.
 *
 * Validates: Requirements 1.4, 9.3, 10.2, 5.4, 7.2
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock useIntersectionObserver so all sections are visible
vi.mock('../../hooks/useIntersectionObserver', () => ({
  useIntersectionObserver: () => ({ ref: { current: null }, isIntersecting: true }),
  default: () => ({ ref: { current: null }, isIntersecting: true }),
}));

// Mock useActiveSection to return a default active section
vi.mock('../../hooks/useActiveSection', () => ({
  useActiveSection: () => 'services',
  default: () => 'services',
}));

import App from '../../App';

describe('App Integration Tests', () => {
  let scrollIntoViewMock;

  beforeEach(() => {
    // Mock scrollIntoView on all elements
    scrollIntoViewMock = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('CTA smooth scroll (Requirement 1.4)', () => {
    it('scrolls to contact section when CTA button is clicked', () => {
      render(<App />);

      const ctaButton = screen.getByRole('button', { name: /book a grooming session/i });
      fireEvent.click(ctaButton);

      expect(scrollIntoViewMock).toHaveBeenCalledWith({
        behavior: 'smooth',
        block: 'start',
      });
    });
  });

  describe('Navigation link scroll (Requirement 9.3)', () => {
    it('scrolls to the services section when Services nav link is clicked', () => {
      render(<App />);

      const servicesLink = screen.getByRole('link', { name: /services/i });
      fireEvent.click(servicesLink);

      expect(scrollIntoViewMock).toHaveBeenCalledWith({
        behavior: 'smooth',
        block: 'start',
      });
    });

    it('scrolls to the contact section when Contact nav link is clicked', () => {
      render(<App />);

      const contactLink = screen.getByRole('link', { name: /^contact$/i });
      fireEvent.click(contactLink);

      expect(scrollIntoViewMock).toHaveBeenCalledWith({
        behavior: 'smooth',
        block: 'start',
      });
    });
  });

  describe('Hamburger menu (Requirement 10.2)', () => {
    it('opens and closes the hamburger menu on click', () => {
      render(<App />);

      const hamburgerButton = screen.getByRole('button', { name: /open navigation menu/i });

      // Initially closed
      expect(hamburgerButton).toHaveAttribute('aria-expanded', 'false');

      // Open menu
      fireEvent.click(hamburgerButton);
      expect(hamburgerButton).toHaveAttribute('aria-expanded', 'true');

      // Close menu
      fireEvent.click(hamburgerButton);
      expect(hamburgerButton).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes the hamburger menu when a nav link is clicked', () => {
      render(<App />);

      const hamburgerButton = screen.getByRole('button', { name: /open navigation menu/i });

      // Open menu
      fireEvent.click(hamburgerButton);
      expect(hamburgerButton).toHaveAttribute('aria-expanded', 'true');

      // Click a nav link
      const galleryLink = screen.getByRole('link', { name: /gallery/i });
      fireEvent.click(galleryLink);

      // Menu should close
      expect(hamburgerButton).toHaveAttribute('aria-expanded', 'false');
    });
  });

  describe('Image modal lifecycle (Requirement 5.4)', () => {
    it('opens modal when a gallery image is clicked', () => {
      render(<App />);

      // Find gallery image buttons and click the first one
      const gallerySection = screen.getByLabelText(/pet gallery/i);
      const imageButtons = gallerySection.querySelectorAll('[role="button"]');
      fireEvent.click(imageButtons[0]);

      // Modal should appear
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('closes modal when close button is clicked', () => {
      render(<App />);

      // Open modal
      const gallerySection = screen.getByLabelText(/pet gallery/i);
      const imageButtons = gallerySection.querySelectorAll('[role="button"]');
      fireEvent.click(imageButtons[0]);

      expect(screen.getByRole('dialog')).toBeInTheDocument();

      // Close modal
      const closeButton = screen.getByLabelText(/close image modal/i);
      fireEvent.click(closeButton);

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('closes modal when Escape key is pressed', () => {
      render(<App />);

      // Open modal
      const gallerySection = screen.getByLabelText(/pet gallery/i);
      const imageButtons = gallerySection.querySelectorAll('[role="button"]');
      fireEvent.click(imageButtons[0]);

      expect(screen.getByRole('dialog')).toBeInTheDocument();

      // Press Escape
      fireEvent.keyDown(document, { key: 'Escape' });

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('traps focus within the modal when open', async () => {
      render(<App />);

      // Open modal
      const gallerySection = screen.getByLabelText(/pet gallery/i);
      const imageButtons = gallerySection.querySelectorAll('[role="button"]');
      fireEvent.click(imageButtons[0]);

      // Wait for focus to be set on close button (50ms timeout in component)
      await waitFor(() => {
        const closeButton = screen.getByLabelText(/close image modal/i);
        expect(document.activeElement).toBe(closeButton);
      });
    });
  });

  describe('Form submission flow (Requirement 7.2)', () => {
    it('shows success message and clears form on valid submission', async () => {
      // Mock fetch for successful form submission
      const fetchMock = vi.fn().mockResolvedValue({ ok: true });
      global.fetch = fetchMock;

      render(<App />);

      // Fill in form fields
      const nameInput = screen.getByLabelText(/name/i);
      const phoneInput = screen.getByLabelText(/phone/i);
      const emailInput = screen.getByLabelText(/email/i);
      const messageInput = screen.getByLabelText(/message/i);

      fireEvent.change(nameInput, { target: { value: 'John Doe', name: 'name' } });
      fireEvent.change(phoneInput, { target: { value: '+27 123 456 789', name: 'phone' } });
      fireEvent.change(emailInput, { target: { value: 'john@example.com', name: 'email' } });
      fireEvent.change(messageInput, { target: { value: 'I would like to book a grooming session for my dog.', name: 'message' } });

      // Submit the form
      const submitButton = screen.getByRole('button', { name: /send message/i });
      fireEvent.click(submitButton);

      // Wait for success message
      await waitFor(() => {
        expect(screen.getByText(/thank you for your message/i)).toBeInTheDocument();
      });

      // Verify form fields are cleared
      expect(nameInput).toHaveValue('');
      expect(phoneInput).toHaveValue('');
      expect(emailInput).toHaveValue('');
      expect(messageInput).toHaveValue('');

      // Verify fetch was called
      expect(fetchMock).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'John Doe',
            phone: '+27 123 456 789',
            email: 'john@example.com',
            message: 'I would like to book a grooming session for my dog.',
          }),
        })
      );

      // Clean up
      delete global.fetch;
    });
  });
});
