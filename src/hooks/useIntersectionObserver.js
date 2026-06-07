import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook that uses the Intersection Observer API to detect when an element
 * enters the viewport. Used for scroll-triggered animations throughout the site.
 *
 * Respects the user's prefers-reduced-motion preference — if set to 'reduce',
 * isIntersecting is immediately true (skipping animation triggers).
 *
 * @param {Object} options - Configuration options
 * @param {number} [options.threshold=0.25] - Percentage of element visible to trigger (0-1)
 * @param {string} [options.rootMargin='0px'] - Margin around the root
 * @returns {{ ref: React.RefObject, isIntersecting: boolean }}
 */
export function useIntersectionObserver(options = {}) {
  const { threshold = 0.25, rootMargin = '0px' } = options;
  const ref = useRef(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    // Respect prefers-reduced-motion: if reduce, mark as intersecting immediately
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsIntersecting(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          // Once visible, stop observing (animation only triggers once)
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin]);

  return { ref, isIntersecting };
}

export default useIntersectionObserver;
