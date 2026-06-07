import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

// Mock the useIntersectionObserver hook
vi.mock('../../hooks/useIntersectionObserver', () => ({
  useIntersectionObserver: () => ({ ref: { current: null }, isIntersecting: true }),
}));

import ServicesSection from '../../components/ServicesSection/ServicesSection';

describe('ServicesSection', () => {
  it('renders all 5 service names', () => {
    render(<ServicesSection />);

    expect(screen.getByText('Grooming')).toBeInTheDocument();
    expect(screen.getByText('Bathing')).toBeInTheDocument();
    expect(screen.getByText('Nail Trimming')).toBeInTheDocument();
    expect(screen.getByText('Pet Sitting')).toBeInTheDocument();
    expect(screen.getByText('Pet Walking')).toBeInTheDocument();
  });

  it('renders an icon image for each service card', () => {
    render(<ServicesSection />);

    const icons = screen.getAllByRole('img');
    expect(icons).toHaveLength(5);

    expect(icons[0]).toHaveAttribute('alt', 'Grooming icon');
    expect(icons[1]).toHaveAttribute('alt', 'Bathing icon');
    expect(icons[2]).toHaveAttribute('alt', 'Nail Trimming icon');
    expect(icons[3]).toHaveAttribute('alt', 'Pet Sitting icon');
    expect(icons[4]).toHaveAttribute('alt', 'Pet Walking icon');
  });

  it('uses a semantic section element with id="services"', () => {
    render(<ServicesSection />);

    const section = screen.getByRole('region', { name: /our services/i });
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('SECTION');
    expect(section).toHaveAttribute('id', 'services');
  });

  it('renders the section heading', () => {
    render(<ServicesSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Our Services' })
    ).toBeInTheDocument();
  });

  it('applies hover animation class on service cards', () => {
    render(<ServicesSection />);

    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(5);

    // Each card should have the card class which includes hover transition styles
    cards.forEach((card) => {
      expect(card.className).toContain('card');
    });
  });
});
