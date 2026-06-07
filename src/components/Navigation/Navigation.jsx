/**
 * Navigation Component
 *
 * Renders a sticky navigation bar fixed at the top of the viewport.
 * Contains the site logo/name and links to all major sections.
 * Collapses into a hamburger menu on viewports below 768px.
 *
 * Uses useActiveSection hook to highlight the currently visible section link,
 * and useSmoothScroll hook to animate scrolling when a link is clicked.
 */

import { useState, useCallback } from 'react';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { siteConfig } from '../../data/siteConfig';
import styles from './Navigation.module.css';

const NAV_LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'why-choose-us', label: 'Why Choose Us' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const scrollToSection = useSmoothScroll();

  const handleLinkClick = useCallback(
    (sectionId) => {
      scrollToSection(sectionId);
      setIsMenuOpen(false);
    },
    [scrollToSection]
  );

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <div className={styles.container}>
        <a href="#" className={styles.logo} aria-label={`${siteConfig.siteName} home`}>
          {siteConfig.siteName}
        </a>

        <button
          className={styles.hamburger}
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="nav-menu"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          type="button"
        >
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
        </button>

        <ul
          id="nav-menu"
          className={`${styles.navLinks} ${isMenuOpen ? styles.navLinksOpen : ''}`}
          role="list"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.id} className={styles.navItem}>
              <a
                href={`#${link.id}`}
                className={`${styles.navLink} ${
                  activeSection === link.id ? styles.navLinkActive : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                aria-current={activeSection === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
