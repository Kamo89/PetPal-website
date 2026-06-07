import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useActiveSection } from '../../hooks/useActiveSection';

describe('useActiveSection', () => {
  let observerCallback;
  let mockObserve;
  let mockDisconnect;

  beforeEach(() => {
    mockObserve = vi.fn();
    mockDisconnect = vi.fn();

    global.IntersectionObserver = vi.fn(function (callback) {
      observerCallback = callback;
      this.observe = mockObserve;
      this.unobserve = vi.fn();
      this.disconnect = mockDisconnect;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('returns the first section ID as default active section', () => {
    const sectionIds = ['services', 'about', 'contact'];
    const { result } = renderHook(() => useActiveSection(sectionIds));
    expect(result.current).toBe('services');
  });

  it('returns empty string when no section IDs provided', () => {
    const { result } = renderHook(() => useActiveSection([]));
    expect(result.current).toBe('');
  });

  it('creates an IntersectionObserver with multiple thresholds', () => {
    const sectionIds = ['services', 'about'];

    // Add sections to DOM
    sectionIds.forEach((id) => {
      const el = document.createElement('section');
      el.id = id;
      document.body.appendChild(el);
    });

    renderHook(() => useActiveSection(sectionIds));

    expect(global.IntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({
        threshold: [0, 0.25, 0.5, 0.75, 1],
      })
    );
  });

  it('observes all section elements found in the DOM', () => {
    const sectionIds = ['services', 'about', 'contact'];

    // Add sections to DOM
    sectionIds.forEach((id) => {
      const el = document.createElement('section');
      el.id = id;
      document.body.appendChild(el);
    });

    renderHook(() => useActiveSection(sectionIds));

    expect(mockObserve).toHaveBeenCalledTimes(3);
  });

  it('updates active section when a section becomes visible', () => {
    const sectionIds = ['services', 'about', 'contact'];

    // Add sections to DOM
    sectionIds.forEach((id) => {
      const el = document.createElement('section');
      el.id = id;
      document.body.appendChild(el);
    });

    const { result } = renderHook(() => useActiveSection(sectionIds));

    // Simulate 'about' section becoming visible
    act(() => {
      observerCallback([
        {
          target: document.getElementById('about'),
          isIntersecting: true,
          intersectionRatio: 0.75,
        },
      ]);
    });

    expect(result.current).toBe('about');
  });

  it('tracks the most visible section when multiple are in view', () => {
    const sectionIds = ['services', 'about', 'contact'];

    sectionIds.forEach((id) => {
      const el = document.createElement('section');
      el.id = id;
      document.body.appendChild(el);
    });

    const { result } = renderHook(() => useActiveSection(sectionIds));

    // Simulate multiple sections visible with different ratios
    act(() => {
      observerCallback([
        {
          target: document.getElementById('services'),
          isIntersecting: true,
          intersectionRatio: 0.25,
        },
        {
          target: document.getElementById('about'),
          isIntersecting: true,
          intersectionRatio: 0.75,
        },
      ]);
    });

    expect(result.current).toBe('about');
  });

  it('disconnects observer on unmount', () => {
    const sectionIds = ['services'];
    const el = document.createElement('section');
    el.id = 'services';
    document.body.appendChild(el);

    const { unmount } = renderHook(() => useActiveSection(sectionIds));
    unmount();

    expect(mockDisconnect).toHaveBeenCalled();
  });
});
