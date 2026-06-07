import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import fc from 'fast-check';
import ServiceCard from '../../components/ServicesSection/ServiceCard.jsx';
import TestimonialCard from '../../components/TestimonialsSection/TestimonialCard.jsx';
import PricingCard from '../../components/PricingSection/PricingCard.jsx';

// Mock useSmoothScroll hook used by PricingCard
vi.mock('../../hooks/useSmoothScroll', () => ({
  useSmoothScroll: () => vi.fn(),
}));

/**
 * Property-based tests for component rendering.
 * These tests verify universal correctness properties across
 * randomly generated inputs using fast-check.
 *
 * Feature: petpal-sa-website
 */

describe('Rendering Property Tests', () => {
  /**
   * Property 1: ServiceCard renders all required fields
   *
   * For any valid Service object (with a non-empty name and icon path),
   * the rendered ServiceCard component shall contain both the service name
   * as visible text and an icon/image element referencing the provided icon.
   *
   * Validates: Requirements 2.2
   */
  it('Property 1: ServiceCard renders all required fields', () => {
    // Arbitrary for valid service name: non-empty string
    const validName = fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0);

    // Arbitrary for valid icon path: non-empty path-like string
    const validIcon = fc.tuple(
      fc.constantFrom('/icons/', '/images/', '/assets/', '/public/'),
      fc.string({ minLength: 1, maxLength: 30 }).filter(s => s.trim().length > 0 && /^[a-zA-Z0-9_-]+$/.test(s)),
      fc.constantFrom('.svg', '.png', '.jpg', '.webp')
    ).map(([dir, filename, ext]) => `${dir}${filename}${ext}`);

    // Arbitrary for description (not tested in this property but required as prop)
    const validDescription = fc.string({ minLength: 1, maxLength: 150 }).filter(s => s.trim().length > 0);

    fc.assert(
      fc.property(validName, validIcon, validDescription, (name, icon, description) => {
        const { container, unmount } = render(
          <ServiceCard name={name} icon={icon} description={description} />
        );

        // Assert the service name is rendered as visible text in the heading
        const heading = container.querySelector('h3');
        expect(heading).not.toBeNull();
        expect(heading.textContent).toBe(name);

        // Assert an img element is rendered with the correct icon src
        const img = container.querySelector('img');
        expect(img).not.toBeNull();
        expect(img).toHaveAttribute('src', icon);
        expect(img).toHaveAttribute('alt', `${name} icon`);

        // Clean up after each iteration to avoid DOM pollution
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: TestimonialCard renders provided fields without empty placeholders
   *
   * For any valid Testimonial object, the rendered TestimonialCard shall contain
   * the quote text and customer name as visible elements, and when petName is
   * undefined or null, the card shall not render any empty placeholder element
   * for the pet name.
   *
   * Validates: Requirements 4.1, 4.3
   */
  it('Property 2: TestimonialCard renders provided fields without empty placeholders', () => {
    // Arbitrary for valid quote: non-empty string, 1-300 characters
    const validQuote = fc.string({ minLength: 1, maxLength: 300 }).filter(s => s.trim().length > 0);

    // Arbitrary for valid customer name: non-empty string, 1-50 characters
    const validCustomerName = fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0);

    // Arbitrary for optional pet name: either undefined or a valid non-empty string
    const optionalPetName = fc.oneof(
      fc.constant(undefined),
      fc.constant(null),
      fc.string({ minLength: 1, maxLength: 30 }).filter(s => s.trim().length > 0)
    );

    fc.assert(
      fc.property(validQuote, validCustomerName, optionalPetName, (quote, customerName, petName) => {
        const { container, unmount } = render(
          <TestimonialCard quote={quote} customerName={customerName} petName={petName} />
        );

        // Assert the quote text is rendered inside the blockquote paragraph
        const blockquote = container.querySelector('blockquote');
        expect(blockquote).not.toBeNull();
        expect(blockquote.textContent).toContain(quote);

        // Assert the customer name is rendered inside the article
        const article = container.querySelector('article');
        expect(article).not.toBeNull();
        expect(article.textContent).toContain(customerName);

        if (petName) {
          // When petName is provided, it should be visible with "Pet:" prefix
          expect(article.textContent).toContain(`Pet: ${petName}`);
        } else {
          // When petName is undefined or null, no element with "Pet:" text should exist
          expect(article.textContent).not.toContain('Pet:');
        }

        // Clean up after each iteration to avoid DOM pollution
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: PricingCard renders all required fields for its type
   *
   * For any valid PricingPackage, the rendered PricingCard shall contain the
   * package name, the price prefixed with "R", and — if type is 'grooming' —
   * all listed services, or — if type is 'sitting' — the duration string.
   *
   * Validates: Requirements 6.1, 6.2
   */
  it('Property 3: PricingCard renders all required fields for its type', () => {
    // Arbitrary for valid package name: alphanumeric non-empty string, 1-50 characters
    const validName = fc.string({ minLength: 1, maxLength: 50, unit: fc.constantFrom(
      ...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 '.split('')
    ) }).filter(s => s.trim().length > 0);

    // Arbitrary for valid price: positive integer
    const validPrice = fc.integer({ min: 1, max: 10000 });

    // Arbitrary for grooming services: array of 1-6 non-empty alphanumeric strings
    const validServiceItem = fc.string({ minLength: 1, maxLength: 50, unit: fc.constantFrom(
      ...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 '.split('')
    ) }).filter(s => s.trim().length > 0);

    const validServices = fc.array(validServiceItem, { minLength: 1, maxLength: 6 });

    // Arbitrary for sitting duration: non-empty alphanumeric string
    const validDuration = fc.string({ minLength: 1, maxLength: 50, unit: fc.constantFrom(
      ...'abcdefghijklmnopqrstuvwxyz0123456789 '.split('')
    ) }).filter(s => s.trim().length > 0);

    // Test grooming type packages
    fc.assert(
      fc.property(validName, validPrice, validServices, (name, price, services) => {
        const { container, unmount } = render(
          <PricingCard name={name} price={price} services={services} type="grooming" />
        );

        // Assert the package name is rendered in the heading
        const heading = container.querySelector('h3');
        expect(heading).not.toBeNull();
        expect(heading.textContent).toContain(name.trim());

        // Assert the price is rendered with "R" prefix
        const article = container.querySelector('article');
        expect(article.textContent).toContain(`R${price}`);

        // Assert all services are rendered
        const listItems = container.querySelectorAll('li');
        expect(listItems.length).toBe(services.length);
        services.forEach((service, index) => {
          expect(listItems[index].textContent).toContain(service);
        });

        unmount();
      }),
      { numRuns: 50 }
    );

    // Test sitting type packages
    fc.assert(
      fc.property(validName, validPrice, validDuration, (name, price, duration) => {
        const { container, unmount } = render(
          <PricingCard name={name} price={price} duration={duration} type="sitting" />
        );

        // Assert the package name is rendered in the heading
        const heading = container.querySelector('h3');
        expect(heading).not.toBeNull();
        expect(heading.textContent).toContain(name.trim());

        // Assert the price is rendered with "R" prefix
        const article = container.querySelector('article');
        expect(article.textContent).toContain(`R${price}`);

        // Assert the duration string is rendered
        expect(article.textContent).toContain(duration);

        unmount();
      }),
      { numRuns: 50 }
    );
  });
});
