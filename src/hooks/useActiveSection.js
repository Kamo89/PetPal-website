import { useState, useEffect } from 'react';

/**
 * Custom hook that monitors which section is currently visible in the viewport.
 * Returns the ID of the active section for navigation link highlighting.
 *
 * Uses Intersection Observer to track multiple sections simultaneously and
 * determines which one is most prominently in view.
 *
 * @param {string[]} sectionIds - Array of section element IDs to monitor
 * @returns {string} The ID of the currently active (most visible) section
 */
export function useActiveSection(sectionIds = []) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || '');

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const observers = [];
    const visibleSections = new Map();

    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleSections.set(entry.target.id, entry.intersectionRatio);
        } else {
          visibleSections.delete(entry.target.id);
        }
      });

      // Find the section with the highest intersection ratio
      if (visibleSections.size > 0) {
        let maxRatio = 0;
        let mostVisible = activeSection;

        visibleSections.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio;
            mostVisible = id;
          }
        });

        setActiveSection(mostVisible);
      }
    };

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: [0, 0.25, 0.5, 0.75, 1],
      rootMargin: '0px',
    });

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
        observers.push(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [sectionIds]);

  return activeSection;
}

export default useActiveSection;
