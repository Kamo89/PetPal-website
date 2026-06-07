import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

// Mock the useIntersectionObserver hook
vi.mock('../../hooks/useIntersectionObserver', () => ({
  useIntersectionObserver: () => ({ ref: { current: null }, isIntersecting: true }),
}));

import TestimonialsSection from '../../components/TestimonialsSection/TestimonialsSection';
import TestimonialCard from '../../components/TestimonialsSection/TestimonialCard';

describe('TestimonialsSection', () => {
  it('renders a minimum of 3 testimonial cards', () => {
    render(<TestimonialsSection />);

    const cards = screen.getAllByRole('article');
    expect(cards.length).toBeGreaterThanOrEqual(3);
  });

  it('renders customer names for all testimonials', () => {
    render(<TestimonialsSection />);

    expect(screen.getByText('Thandi Mokoena')).toBeInTheDocument();
    expect(screen.getByText('James van der Merwe')).toBeInTheDocument();
    expect(screen.getByText('Naledi Dlamini')).toBeInTheDocument();
    expect(screen.getByText('Sipho Nkosi')).toBeInTheDocument();
  });

  it('renders quotes for all testimonials', () => {
    render(<TestimonialsSection />);

    expect(screen.getByText(/PetPal SA transformed my scruffy pup/)).toBeInTheDocument();
    expect(screen.getByText(/I was nervous leaving my cat/)).toBeInTheDocument();
    expect(screen.getByText(/Affordable, professional, and friendly/)).toBeInTheDocument();
    expect(screen.getByText(/Our dog Max used to hate grooming day/)).toBeInTheDocument();
  });

  it('uses a semantic section element with id="testimonials"', () => {
    render(<TestimonialsSection />);

    const section = screen.getByRole('region', { name: /testimonials/i });
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('SECTION');
    expect(section).toHaveAttribute('id', 'testimonials');
  });
});

describe('TestimonialCard - conditional pet name rendering', () => {
  it('renders pet name when provided', () => {
    render(
      <TestimonialCard
        quote="Great service!"
        customerName="John Doe"
        petName="Buddy"
      />
    );

    expect(screen.getByText(/Buddy/)).toBeInTheDocument();
  });

  it('does not render pet name placeholder when petName is absent', () => {
    const { container } = render(
      <TestimonialCard
        quote="Great service!"
        customerName="John Doe"
      />
    );

    // Should not have any element with "Pet:" text when petName is not provided
    expect(screen.queryByText(/Pet:/)).not.toBeInTheDocument();

    // Verify no empty placeholder element exists for pet name
    const petNameElements = container.querySelectorAll('[class*="petName"]');
    expect(petNameElements).toHaveLength(0);
  });

  it('does not render pet name placeholder when petName is undefined', () => {
    const { container } = render(
      <TestimonialCard
        quote="Wonderful experience"
        customerName="Jane Smith"
        petName={undefined}
      />
    );

    expect(screen.queryByText(/Pet:/)).not.toBeInTheDocument();
    const petNameElements = container.querySelectorAll('[class*="petName"]');
    expect(petNameElements).toHaveLength(0);
  });
});
