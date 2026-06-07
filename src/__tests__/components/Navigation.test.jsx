/**
 * Unit tests for the Navigation component.
 *
 * Verifies that the navigation renders all section links, uses semantic HTML,
 * includes ARIA labels, and toggles the hamburger menu correctly.
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Navigation } from '../../components/Navigation/Navigation';

// Mock the hooks
vi.mock('../../hooks/useActiveSection', () => ({
  useActiveSection: () => 'services',
}));

vi.mock('../../hooks/useSmoothScroll', () => ({
  useSmoothScroll: () => vi.fn(),
}));

describe('Navigation', () => {
  it('renders a semantic nav element with aria-label', () => {
    render(<Navigation />);
    const nav = screen.getByRole('navigation', { name: /main navigation/i });
    expect(nav).toBeInTheDocument();
  });

  it('renders the site logo text', () => {
    render(<Navigation />);
    expect(screen.getByText('PetPal SA')).toBeInTheDocument();
  });

  it('renders all section links', () => {
    render(<Navigation />);
    expect(screen.getByText('Services')).toBeInTheDocument();
    expect(screen.getByText('Why Choose Us')).toBeInTheDocument();
    expect(screen.getByText('Testimonials')).toBeInTheDocument();
    expect(screen.getByText('Gallery')).toBeInTheDocument();
    expect(screen.getByText('Pricing')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('renders exactly 6 navigation links', () => {
    render(<Navigation />);
    const links = screen.getAllByRole('link').filter(
      (link) => link.getAttribute('href')?.startsWith('#') && link.getAttribute('href') !== '#'
    );
    expect(links).toHaveLength(6);
  });

  it('renders a hamburger menu button with aria attributes', () => {
    render(<Navigation />);
    const button = screen.getByRole('button', { name: /open navigation menu/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-controls', 'nav-menu');
  });

  it('toggles hamburger menu open state on click', () => {
    render(<Navigation />);
    const button = screen.getByRole('button', { name: /open navigation menu/i });

    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(button).toHaveAttribute('aria-label', 'Close navigation menu');

    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-label', 'Open navigation menu');
  });

  it('highlights the active section link', () => {
    render(<Navigation />);
    const servicesLink = screen.getByText('Services');
    expect(servicesLink).toHaveAttribute('aria-current', 'true');
  });

  it('does not highlight non-active section links', () => {
    render(<Navigation />);
    const galleryLink = screen.getByText('Gallery');
    expect(galleryLink).not.toHaveAttribute('aria-current');
  });

  it('navigation links have correct href attributes', () => {
    render(<Navigation />);
    const servicesLink = screen.getByText('Services');
    expect(servicesLink).toHaveAttribute('href', '#services');

    const contactLink = screen.getByText('Contact');
    expect(contactLink).toHaveAttribute('href', '#contact');
  });
});
