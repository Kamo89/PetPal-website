import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

// Mock the useSmoothScroll hook
const mockScrollToSection = vi.fn();
vi.mock('../../hooks/useSmoothScroll', () => ({
  useSmoothScroll: () => mockScrollToSection,
}));

import HeroSection from '../../components/HeroSection/HeroSection';

describe('HeroSection', () => {
  beforeEach(() => {
    mockScrollToSection.mockClear();
  });

  it('renders the headline text', () => {
    render(<HeroSection />);
    expect(
      screen.getByText('Because Every Pet Deserves the Best Care')
    ).toBeInTheDocument();
  });

  it('renders the CTA button with correct text', () => {
    render(<HeroSection />);
    expect(
      screen.getByRole('button', { name: 'Book a Grooming Session' })
    ).toBeInTheDocument();
  });

  it('uses a semantic section element', () => {
    render(<HeroSection />);
    const section = screen.getByRole('region', { name: /hero/i });
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('SECTION');
  });

  it('renders the hero image', () => {
    render(<HeroSection />);
    const img = screen.getByAltText(
      'Happy pet enjoying grooming services at PetPal SA'
    );
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', '/images/hero/hero-pet.jpg');
  });

  it('applies fallback background color when image fails to load', () => {
    render(<HeroSection />);
    const img = screen.getByAltText(
      'Happy pet enjoying grooming services at PetPal SA'
    );

    // Simulate image load error
    fireEvent.error(img);

    // Image should no longer be in the document
    expect(
      screen.queryByAltText('Happy pet enjoying grooming services at PetPal SA')
    ).not.toBeInTheDocument();

    // Section should have fallback class applied
    const section = screen.getByRole('region', { name: /hero/i });
    expect(section.className).toContain('heroFallback');
  });

  it('keeps headline and CTA visible after image error', () => {
    render(<HeroSection />);
    const img = screen.getByAltText(
      'Happy pet enjoying grooming services at PetPal SA'
    );

    fireEvent.error(img);

    // Headline and CTA should still be visible
    expect(
      screen.getByText('Because Every Pet Deserves the Best Care')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Book a Grooming Session' })
    ).toBeInTheDocument();
  });

  it('CTA button calls scrollToSection with "contact" on click', () => {
    render(<HeroSection />);

    const ctaButton = screen.getByRole('button', {
      name: 'Book a Grooming Session',
    });
    fireEvent.click(ctaButton);

    expect(mockScrollToSection).toHaveBeenCalledWith('contact');
  });
});
