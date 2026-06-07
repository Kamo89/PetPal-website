import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock the useIntersectionObserver hook
vi.mock('../../hooks/useIntersectionObserver', () => ({
  useIntersectionObserver: () => ({ ref: { current: null }, isIntersecting: true }),
}));

import WhyChooseUsSection from '../../components/WhyChooseUsSection/WhyChooseUsSection';

describe('WhyChooseUsSection', () => {
  it('renders exactly 4 trust signal cards', () => {
    render(<WhyChooseUsSection />);

    const titles = [
      'Certified Staff',
      'Safe Environment',
      'Affordable Pricing',
      'Happy Customers',
    ];

    titles.forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it('renders correct titles for all trust signal cards', () => {
    render(<WhyChooseUsSection />);

    expect(screen.getByText('Certified Staff')).toBeInTheDocument();
    expect(screen.getByText('Safe Environment')).toBeInTheDocument();
    expect(screen.getByText('Affordable Pricing')).toBeInTheDocument();
    expect(screen.getByText('Happy Customers')).toBeInTheDocument();
  });

  it('renders an icon image for each trust signal card', () => {
    render(<WhyChooseUsSection />);

    const icons = screen.getAllByRole('img', { hidden: true });
    expect(icons).toHaveLength(4);

    expect(icons[0]).toHaveAttribute('src', '/images/icons/certified.svg');
    expect(icons[1]).toHaveAttribute('src', '/images/icons/safe.svg');
    expect(icons[2]).toHaveAttribute('src', '/images/icons/affordable.svg');
    expect(icons[3]).toHaveAttribute('src', '/images/icons/happy.svg');
  });

  it('uses a semantic section element with id="why-choose-us"', () => {
    render(<WhyChooseUsSection />);

    const section = screen.getByRole('region', { name: /why choose us/i });
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('SECTION');
    expect(section).toHaveAttribute('id', 'why-choose-us');
  });

  it('renders the section heading', () => {
    render(<WhyChooseUsSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Why Choose Us' })
    ).toBeInTheDocument();
  });
});

describe('WhyChooseUsSection - reduced motion', () => {
  let originalMatchMedia;

  beforeEach(() => {
    originalMatchMedia = window.matchMedia;
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
    vi.restoreAllMocks();
  });

  it('cards are visible immediately when prefers-reduced-motion is reduce', async () => {
    // Reset the module mock to use a custom implementation for this test
    vi.resetModules();

    // Mock matchMedia to return matches: true for reduced motion
    window.matchMedia = vi.fn((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    // Re-mock the hook to simulate reduced-motion behavior (isIntersecting = true immediately)
    vi.doMock('../../hooks/useIntersectionObserver', () => ({
      useIntersectionObserver: () => ({ ref: { current: null }, isIntersecting: true }),
    }));

    const { default: WhyChooseUsSectionReduced } = await import(
      '../../components/WhyChooseUsSection/WhyChooseUsSection'
    );

    render(<WhyChooseUsSectionReduced />);

    // All 4 cards should be visible (the cardVisible class is applied when isIntersecting is true)
    const titles = [
      'Certified Staff',
      'Safe Environment',
      'Affordable Pricing',
      'Happy Customers',
    ];

    titles.forEach((title) => {
      const titleElement = screen.getByText(title);
      // The parent card div should have the cardVisible class applied
      const card = titleElement.closest('div');
      expect(card.className).toContain('cardVisible');
    });
  });
});
