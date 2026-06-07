import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

// Mock the useIntersectionObserver hook
vi.mock('../../hooks/useIntersectionObserver', () => ({
  useIntersectionObserver: () => ({ ref: { current: null }, isIntersecting: true }),
}));

// Mock the useSmoothScroll hook
vi.mock('../../hooks/useSmoothScroll', () => ({
  useSmoothScroll: () => vi.fn(),
}));

import PricingSection from '../../components/PricingSection/PricingSection';

describe('PricingSection', () => {
  it('renders minimum 2 grooming packages (Basic Groom, Full Groom)', () => {
    render(<PricingSection />);

    expect(screen.getByText('Basic Groom')).toBeInTheDocument();
    expect(screen.getByText('Full Groom')).toBeInTheDocument();
  });

  it('renders minimum 2 sitting packages (Half-Day Sitting, Full-Day Sitting)', () => {
    render(<PricingSection />);

    expect(screen.getByText('Half-Day Sitting')).toBeInTheDocument();
    expect(screen.getByText('Full-Day Sitting')).toBeInTheDocument();
  });

  it('pricing cards show package name as heading', () => {
    render(<PricingSection />);

    const headings = screen.getAllByRole('heading', { level: 3 });
    const headingTexts = headings.map((h) => h.textContent);

    expect(headingTexts).toContain('Basic Groom');
    expect(headingTexts).toContain('Full Groom');
    expect(headingTexts).toContain('Half-Day Sitting');
    expect(headingTexts).toContain('Full-Day Sitting');
  });

  it('pricing cards show price with "R" prefix', () => {
    render(<PricingSection />);

    expect(screen.getByText(/R\s*250/)).toBeInTheDocument();
    expect(screen.getByText(/R\s*450/)).toBeInTheDocument();
    expect(screen.getByText(/R\s*150/)).toBeInTheDocument();
    expect(screen.getByText(/R\s*350/)).toBeInTheDocument();
  });

  it('grooming cards show included services list', () => {
    render(<PricingSection />);

    // Services unique to Basic Groom
    expect(screen.getByText('Brush out')).toBeInTheDocument();

    // Services unique to Full Groom
    expect(screen.getByText('Full haircut & styling')).toBeInTheDocument();
    expect(screen.getByText('Teeth brushing')).toBeInTheDocument();
    expect(screen.getByText('Cologne spritz')).toBeInTheDocument();

    // Shared services appear in both packages
    expect(screen.getAllByText('Bath & blow-dry')).toHaveLength(2);
    expect(screen.getAllByText('Nail trim')).toHaveLength(2);
    expect(screen.getAllByText('Ear cleaning')).toHaveLength(2);
  });

  it('sitting cards show duration', () => {
    render(<PricingSection />);

    expect(screen.getByText('4 hours')).toBeInTheDocument();
    expect(screen.getByText('1 day')).toBeInTheDocument();
  });

  it('uses semantic section element with id="pricing"', () => {
    render(<PricingSection />);

    const section = screen.getByRole('region', { name: /pricing packages/i });
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('SECTION');
    expect(section).toHaveAttribute('id', 'pricing');
  });
});
