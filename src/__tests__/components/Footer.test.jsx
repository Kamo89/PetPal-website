import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import Footer from '../../components/Footer/Footer';

describe('Footer', () => {
  it('renders at least 2 social media links (Facebook, Instagram)', () => {
    render(<Footer />);

    expect(screen.getByText('Facebook')).toBeInTheDocument();
    expect(screen.getByText('Instagram')).toBeInTheDocument();
  });

  it('social links have target="_blank" attribute', () => {
    render(<Footer />);

    const facebookLink = screen.getByLabelText(/visit petpal sa on facebook/i);
    const instagramLink = screen.getByLabelText(/visit petpal sa on instagram/i);

    expect(facebookLink).toHaveAttribute('target', '_blank');
    expect(instagramLink).toHaveAttribute('target', '_blank');
  });

  it('social links have rel="noopener noreferrer" attribute', () => {
    render(<Footer />);

    const facebookLink = screen.getByLabelText(/visit petpal sa on facebook/i);
    const instagramLink = screen.getByLabelText(/visit petpal sa on instagram/i);

    expect(facebookLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(instagramLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('email link has mailto: href', () => {
    render(<Footer />);

    const emailLink = screen.getByText('hello@petpalsa.co.za');
    expect(emailLink).toHaveAttribute('href', 'mailto:hello@petpalsa.co.za');
  });

  it('phone link has tel: href', () => {
    render(<Footer />);

    const phoneLink = screen.getByText('+27 12 345 6789');
    expect(phoneLink).toHaveAttribute('href', 'tel:+27123456789');
  });

  it('uses semantic footer element', () => {
    render(<Footer />);

    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
    expect(footer.tagName).toBe('FOOTER');
  });
});
