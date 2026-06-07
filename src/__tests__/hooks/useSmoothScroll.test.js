import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

describe('useSmoothScroll', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns a scrollToSection function', () => {
    const { result } = renderHook(() => useSmoothScroll());
    expect(typeof result.current).toBe('function');
  });

  it('calls scrollIntoView with smooth behavior on the target element', () => {
    const section = document.createElement('section');
    section.id = 'contact';
    section.scrollIntoView = vi.fn();
    document.body.appendChild(section);

    const { result } = renderHook(() => useSmoothScroll());
    result.current('contact');

    expect(section.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    });
  });

  it('is a no-op when section ID is not found in the DOM', () => {
    const { result } = renderHook(() => useSmoothScroll());

    // Should not throw when section doesn't exist
    expect(() => result.current('nonexistent-section')).not.toThrow();
  });

  it('is a no-op when sectionId is empty string', () => {
    const { result } = renderHook(() => useSmoothScroll());
    expect(() => result.current('')).not.toThrow();
  });

  it('is a no-op when sectionId is null or undefined', () => {
    const { result } = renderHook(() => useSmoothScroll());
    expect(() => result.current(null)).not.toThrow();
    expect(() => result.current(undefined)).not.toThrow();
  });

  it('returns a stable function reference across re-renders', () => {
    const { result, rerender } = renderHook(() => useSmoothScroll());
    const firstRef = result.current;
    rerender();
    expect(result.current).toBe(firstRef);
  });
});
