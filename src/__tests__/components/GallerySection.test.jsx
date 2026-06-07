import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

// Mock the useIntersectionObserver hook
vi.mock('../../hooks/useIntersectionObserver', () => ({
  useIntersectionObserver: () => ({ ref: { current: null }, isIntersecting: true }),
}));

import GallerySection from '../../components/GallerySection/GallerySection';
import GalleryImage from '../../components/GallerySection/GalleryImage';

describe('GallerySection', () => {
  it('renders a minimum of 6 gallery images', () => {
    render(<GallerySection />);

    const images = screen.getAllByRole('button');
    expect(images.length).toBeGreaterThanOrEqual(6);
  });

  it('renders before/after pairs with "Before" and "After" labels', () => {
    render(<GallerySection />);

    const beforeLabels = screen.getAllByText('Before');
    const afterLabels = screen.getAllByText('After');

    expect(beforeLabels.length).toBeGreaterThanOrEqual(3);
    expect(afterLabels.length).toBeGreaterThanOrEqual(3);
  });

  it('groups before/after pairs in a group role', () => {
    render(<GallerySection />);

    const groups = screen.getAllByRole('group');
    expect(groups.length).toBeGreaterThanOrEqual(3);

    groups.forEach((group) => {
      expect(group).toHaveAttribute('aria-label', 'Before and after grooming comparison');
    });
  });
});

describe('GalleryImage - error fallback', () => {
  it('shows "Image unavailable" placeholder when image fails to load', () => {
    render(<GalleryImage src="/broken-image.jpg" alt="Test image" onClick={() => {}} />);

    const img = screen.getByRole('img');
    fireEvent.error(img);

    expect(screen.getByText('Image unavailable')).toBeInTheDocument();
  });
});

describe('GallerySection - Modal', () => {
  it('opens modal when an image is clicked', () => {
    render(<GallerySection />);

    // Click the first gallery image button
    const imageButtons = screen.getAllByRole('button');
    fireEvent.click(imageButtons[0]);

    // Modal should appear with dialog role
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('closes modal when close button is clicked', () => {
    render(<GallerySection />);

    // Open modal
    const imageButtons = screen.getAllByRole('button');
    fireEvent.click(imageButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Click close button
    const closeButton = screen.getByLabelText('Close image modal');
    fireEvent.click(closeButton);

    // Modal should be gone
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes modal on Escape key press', () => {
    render(<GallerySection />);

    // Open modal
    const imageButtons = screen.getAllByRole('button');
    fireEvent.click(imageButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Press Escape
    fireEvent.keyDown(document, { key: 'Escape' });

    // Modal should be gone
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('traps focus - close button receives focus when modal opens', async () => {
    render(<GallerySection />);

    // Open modal
    const imageButtons = screen.getAllByRole('button');
    fireEvent.click(imageButtons[0]);

    // Wait for the focus to be set (there's a 50ms timeout in the component)
    await waitFor(() => {
      const closeButton = screen.getByLabelText('Close image modal');
      expect(document.activeElement).toBe(closeButton);
    });
  });
});
