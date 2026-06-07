import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

describe('useIntersectionObserver', () => {
  let mockObserve;
  let mockUnobserve;
  let mockDisconnect;
  let observerCallback;

  beforeEach(() => {
    mockObserve = vi.fn();
    mockUnobserve = vi.fn();
    mockDisconnect = vi.fn();

    global.IntersectionObserver = vi.fn(function (callback) {
      observerCallback = callback;
      this.observe = mockObserve;
      this.unobserve = mockUnobserve;
      this.disconnect = mockDisconnect;
    });

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({ matches: false }),
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns a ref and isIntersecting state', () => {
    const { result } = renderHook(() => useIntersectionObserver());
    expect(result.current.ref).toBeDefined();
    expect(result.current.isIntersecting).toBe(false);
  });

  it('creates an IntersectionObserver with threshold 0.25 by default', () => {
    const element = document.createElement('div');

    const { result } = renderHook(() => useIntersectionObserver());

    // The ref starts as null, so observer won't be created yet
    // We need to simulate the ref being attached
    act(() => {
      result.current.ref.current = element;
    });

    // Re-render to trigger effect with ref set
    const { result: result2 } = renderHook(() => {
      const hook = useIntersectionObserver();
      hook.ref.current = element;
      return hook;
    });

    expect(global.IntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({ threshold: 0.25 })
    );
  });

  it('observes the element when ref is set', () => {
    const element = document.createElement('div');

    renderHook(() => {
      const hook = useIntersectionObserver();
      hook.ref.current = element;
      return hook;
    });

    expect(mockObserve).toHaveBeenCalledWith(element);
  });

  it('sets isIntersecting to true when element enters viewport', () => {
    const element = document.createElement('div');

    const { result } = renderHook(() => {
      const hook = useIntersectionObserver();
      hook.ref.current = element;
      return hook;
    });

    // Simulate intersection
    act(() => {
      observerCallback([{ isIntersecting: true, target: element }]);
    });

    expect(result.current.isIntersecting).toBe(true);
  });

  it('unobserves element after it becomes visible (one-time trigger)', () => {
    const element = document.createElement('div');

    renderHook(() => {
      const hook = useIntersectionObserver();
      hook.ref.current = element;
      return hook;
    });

    act(() => {
      observerCallback([{ isIntersecting: true, target: element }]);
    });

    expect(mockUnobserve).toHaveBeenCalledWith(element);
  });

  it('sets isIntersecting to true immediately when prefers-reduced-motion is reduce', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({ matches: true }),
    });

    const { result } = renderHook(() => useIntersectionObserver());

    expect(result.current.isIntersecting).toBe(true);
    expect(mockObserve).not.toHaveBeenCalled();
  });

  it('accepts custom threshold option', () => {
    const element = document.createElement('div');

    renderHook(() => {
      const hook = useIntersectionObserver({ threshold: 0.5 });
      hook.ref.current = element;
      return hook;
    });

    expect(global.IntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({ threshold: 0.5 })
    );
  });

  it('disconnects observer on unmount', () => {
    const element = document.createElement('div');

    const { unmount } = renderHook(() => {
      const hook = useIntersectionObserver();
      hook.ref.current = element;
      return hook;
    });

    unmount();
    expect(mockDisconnect).toHaveBeenCalled();
  });
});
