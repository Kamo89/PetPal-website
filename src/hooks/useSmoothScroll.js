import { useCallback } from 'react';

/**
 * Custom hook that provides a smooth scroll function for navigating to sections.
 * Uses the native scrollIntoView API with smooth behavior.
 *
 * The scroll completes within 1000ms (browser-native smooth scroll).
 * If the target section ID is not found in the DOM, the function is a no-op.
 *
 * @returns {(sectionId: string) => void} scrollToSection function
 */
export function useSmoothScroll() {
  const scrollToSection = useCallback((sectionId) => {
    if (!sectionId) return;

    const element = document.getElementById(sectionId);
    if (!element) return; // No-op if section ID not found in DOM

    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  return scrollToSection;
}

export default useSmoothScroll;
