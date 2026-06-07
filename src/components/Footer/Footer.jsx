import { siteConfig } from '../../data/siteConfig';
import styles from './Footer.module.css';

/**
 * Footer Component
 *
 * Displays the site footer with social media links, contact details
 * (phone and email), and copyright information. Uses semantic <footer>
 * element for accessibility and SEO.
 *
 * Social media links open in a new tab with rel="noopener noreferrer"
 * for security. The phone number uses a tel: href and the email uses
 * a mailto: href to trigger native device actions when clicked.
 *
 * Data is sourced from src/data/siteConfig.js for consistency.
 */
function Footer() {
  const { siteName, social, contact } = siteConfig;

  // Format phone number for tel: href by removing spaces
  const phoneHref = `tel:${contact.phone.replace(/\s/g, '')}`;

  return (
    <footer className={styles.footer} aria-label="Site footer">
      <div className={styles.container}>
        <div className={styles.content}>
          {/* Social Media Links */}
          <div className={styles.socialSection}>
            <h3 className={styles.sectionTitle}>Follow Us</h3>
            <ul className={styles.socialList} aria-label="Social media links">
              {social.map((item) => (
                <li key={item.platform} className={styles.socialItem}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                    aria-label={`Visit PetPal SA on ${item.platform}`}
                  >
                    <img
                      src={item.icon}
                      alt={`${item.platform} icon`}
                      className={styles.socialIcon}
                    />
                    <span>{item.platform}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className={styles.contactSection}>
            <h3 className={styles.sectionTitle}>Contact Us</h3>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <a href={phoneHref} className={styles.contactLink}>
                  {contact.phone}
                </a>
              </li>
              <li className={styles.contactItem}>
                <a
                  href={`mailto:${contact.email}`}
                  className={styles.contactLink}
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.copyright}>
          <p>&copy; {new Date().getFullYear()} {siteName}. All rights reserved.</p>
          <p className={styles.credit}>Designed with ♥ by SitesByKamo</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
