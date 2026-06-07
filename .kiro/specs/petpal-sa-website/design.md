# Design Document

## Overview

PetPal SA is a single-page, static website for a pet grooming and pet care business. The site is built as a portfolio piece for SitesByKamo, demonstrating modern front-end development skills. It uses React with Vite as the build tool, producing static assets deployable to any static hosting platform (Netlify, Vercel, GitHub Pages).

The website consists of a single scrollable page with distinct sections: Hero, Services, Why Choose Us, Testimonials, Gallery, Pricing, Contact, and Footer. A sticky navigation bar provides smooth-scroll links to each section. The visual design emphasizes warmth and friendliness through a soft color palette, gentle animations, and consistent iconography.

### Key Design Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | React + Vite | Component-based architecture enables modular code; Vite provides fast builds and optimized static output |
| Styling | CSS Modules | Scoped styles per component, no runtime overhead, easy to maintain |
| Animations | CSS transitions + Intersection Observer API | Lightweight, performant, no extra library needed |
| Form handling | Client-side validation only (no backend) | Static site constraint; form submission via mailto or third-party service like Formspree |
| Deployment | Static hosting (Netlify/Vercel) | No server-side dependencies required |

## Architecture

The application follows a component-based architecture with a flat hierarchy. Each visual section is a self-contained React component with its own styles.

```mermaid
graph TD
    A[App] --> B[Navigation]
    A --> C[HeroSection]
    A --> D[ServicesSection]
    A --> E[WhyChooseUsSection]
    A --> F[TestimonialsSection]
    A --> G[GallerySection]
    A --> H[PricingSection]
    A --> I[ContactSection]
    A --> J[Footer]
    
    B --> B1[NavLink]
    B --> B2[HamburgerMenu]
    D --> D1[ServiceCard]
    E --> E1[TrustSignalCard]
    F --> F1[TestimonialCard]
    G --> G1[GalleryImage]
    G --> G2[ImageModal]
    H --> H1[PricingCard]
    I --> I1[ContactForm]
    J --> J1[SocialLink]
```

### Project Structure

```
petpal-sa/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── gallery/
│   │   ├── icons/
│   │   └── illustrations/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navigation/
│   │   │   ├── Navigation.jsx
│   │   │   └── Navigation.module.css
│   │   ├── HeroSection/
│   │   │   ├── HeroSection.jsx
│   │   │   └── HeroSection.module.css
│   │   ├── ServicesSection/
│   │   │   ├── ServicesSection.jsx
│   │   │   ├── ServiceCard.jsx
│   │   │   └── ServicesSection.module.css
│   │   ├── WhyChooseUsSection/
│   │   │   ├── WhyChooseUsSection.jsx
│   │   │   ├── TrustSignalCard.jsx
│   │   │   └── WhyChooseUsSection.module.css
│   │   ├── TestimonialsSection/
│   │   │   ├── TestimonialsSection.jsx
│   │   │   ├── TestimonialCard.jsx
│   │   │   └── TestimonialsSection.module.css
│   │   ├── GallerySection/
│   │   │   ├── GallerySection.jsx
│   │   │   ├── GalleryImage.jsx
│   │   │   ├── ImageModal.jsx
│   │   │   └── GallerySection.module.css
│   │   ├── PricingSection/
│   │   │   ├── PricingSection.jsx
│   │   │   ├── PricingCard.jsx
│   │   │   └── PricingSection.module.css
│   │   ├── ContactSection/
│   │   │   ├── ContactSection.jsx
│   │   │   ├── ContactForm.jsx
│   │   │   └── ContactSection.module.css
│   │   └── Footer/
│   │       ├── Footer.jsx
│   │       └── Footer.module.css
│   ├── hooks/
│   │   ├── useIntersectionObserver.js
│   │   ├── useActiveSection.js
│   │   └── useSmoothScroll.js
│   ├── utils/
│   │   ├── validation.js
│   │   └── constants.js
│   ├── data/
│   │   ├── services.js
│   │   ├── testimonials.js
│   │   ├── gallery.js
│   │   ├── pricing.js
│   │   └── siteConfig.js
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Components and Interfaces

### Navigation Component

```jsx
// Props: none (reads section refs from context or DOM)
// State: isMenuOpen (boolean), activeSection (string)
Navigation {
  - Renders sticky nav bar with logo and section links
  - Collapses to hamburger menu below 768px viewport
  - Highlights active section link based on scroll position
  - Smooth scrolls to section on link click
}
```

### HeroSection Component

```jsx
// Props: none (reads from data/siteConfig.js)
HeroSection {
  - Displays full-width background image with fallback color
  - Renders headline text and CTA button
  - CTA button triggers smooth scroll to ContactSection
  - Image uses onError handler for fallback
}
```

### ServiceCard Component

```jsx
// Props: { name: string, icon: string, description: string }
ServiceCard {
  - Renders individual service with icon and name
  - Applies hover/tap animation via CSS transition
  - Uses transform: scale() for hover effect
}
```

### TrustSignalCard Component

```jsx
// Props: { icon: string, title: string, description: string }
TrustSignalCard {
  - Renders trust signal with icon and text
  - Animates into view using Intersection Observer
  - Respects prefers-reduced-motion media query
}
```

### TestimonialCard Component

```jsx
// Props: { quote: string, customerName: string, petName?: string }
TestimonialCard {
  - Renders quote, customer name, and optional pet name
  - Conditionally renders pet name only when provided
  - No empty placeholder when petName is absent
}
```

### GalleryImage Component

```jsx
// Props: { src: string, alt: string, isBefore?: boolean, isAfter?: boolean, pairId?: string }
GalleryImage {
  - Renders image with hover zoom effect (scale 1.05-1.1)
  - Shows placeholder on image load error
  - Opens modal on tap (touch devices)
}
```

### ImageModal Component

```jsx
// Props: { src: string, alt: string, isOpen: boolean, onClose: () => void }
ImageModal {
  - Full-screen overlay displaying enlarged image
  - Close on backdrop click or close button
  - Traps focus for accessibility
}
```

### PricingCard Component

```jsx
// Props: { name: string, price: string, services?: string[], duration?: string, type: 'grooming' | 'sitting' }
PricingCard {
  - Renders package name (most prominent), price (second), details below
  - Includes CTA button that scrolls to ContactSection
  - Styled card with consistent visual hierarchy
}
```

### ContactForm Component

```jsx
// Props: { onSubmit: (data) => void }
// State: formData, errors, isSubmitted
ContactForm {
  - Input fields: Name (max 50), Phone (max 15), Email (max 254), Message (max 500)
  - Client-side validation on submit
  - Displays field-specific error messages
  - Shows success message and clears form on valid submission
}
```

### Custom Hooks

```js
useIntersectionObserver(options) → { ref, isIntersecting }
// Triggers when element enters viewport (threshold: 0.25)
// Used for scroll-triggered animations

useActiveSection(sectionIds) → activeSection
// Monitors which section is currently in viewport
// Returns section ID for nav highlighting

useSmoothScroll() → scrollToSection(sectionId)
// Performs animated scroll to target section
// Duration: under 1000ms
```

## Data Models

### Service Data

```typescript
interface Service {
  id: string;
  name: 'Grooming' | 'Bathing' | 'Nail Trimming' | 'Pet Sitting' | 'Pet Walking';
  icon: string;        // path to icon/illustration
  description: string; // brief service description
}
```

### Testimonial Data

```typescript
interface Testimonial {
  id: string;
  quote: string;        // max 300 characters
  customerName: string;
  petName?: string;     // optional
}
```

### Gallery Item Data

```typescript
interface GalleryItem {
  id: string;
  src: string;          // image path
  alt: string;          // descriptive alt text
  type: 'single' | 'before' | 'after';
  pairId?: string;      // links before/after pairs
}
```

### Pricing Package Data

```typescript
interface PricingPackage {
  id: string;
  name: string;
  type: 'grooming' | 'sitting';
  price: number;        // in South African Rand
  currency: 'R';
  services?: string[];  // list of included services (grooming)
  duration?: string;    // e.g., "4 hours", "1 day" (sitting)
}
```

### Contact Form Data

```typescript
interface ContactFormData {
  name: string;    // required, max 50 chars
  phone: string;   // required, max 15 chars, numeric + optional leading "+" and spaces
  email: string;   // required, max 254 chars, must contain "@" + domain
  message: string; // required, max 500 chars
}

interface ValidationError {
  field: keyof ContactFormData;
  message: string;
}
```

### Site Configuration

```typescript
interface SiteConfig {
  siteName: string;
  headline: string;
  ctaText: string;
  colors: {
    white: '#FFFFFF';
    softPink: string;
    lightBeige: string;
    warmCharcoal: string;
  };
  social: {
    platform: string;
    url: string;
    icon: string;
  }[];
  contact: {
    phone: string;
    email: string;
  };
  meta: {
    title: string;       // max 60 chars
    description: string; // 50-160 chars
    ogImage: string;
    ogUrl: string;
  };
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: ServiceCard renders all required fields

*For any* valid Service object (with a non-empty name and icon path), the rendered ServiceCard component shall contain both the service name as visible text and an icon/image element referencing the provided icon.

**Validates: Requirements 2.2**

### Property 2: TestimonialCard renders provided fields without empty placeholders

*For any* valid Testimonial object, the rendered TestimonialCard shall contain the quote text and customer name as visible elements, and when petName is undefined or null, the card shall not render any empty placeholder element for the pet name.

**Validates: Requirements 4.1, 4.3**

### Property 3: PricingCard renders all required fields for its type

*For any* valid PricingPackage, the rendered PricingCard shall contain the package name, the price prefixed with "R", and — if type is 'grooming' — all listed services, or — if type is 'sitting' — the duration string.

**Validates: Requirements 6.1, 6.2**

### Property 4: Valid form data is accepted

*For any* ContactFormData where all fields are non-empty, name is ≤50 characters, phone is ≤15 characters containing only digits/spaces/optional leading "+", email is ≤254 characters containing "@" followed by a domain, and message is ≤500 characters, the validation function shall return no errors.

**Validates: Requirements 7.1, 7.2**

### Property 5: Empty required fields are rejected with specific errors

*For any* ContactFormData where at least one required field is an empty string, the validation function shall return an error object identifying each empty field by name.

**Validates: Requirements 7.3**

### Property 6: Invalid email format is rejected

*For any* string that does not contain an "@" character followed by at least one character, a ".", and at least one more character (i.e., does not match a basic email pattern), the email validation function shall return a validation error for the email field.

**Validates: Requirements 7.4**

### Property 7: Invalid phone format is rejected

*For any* string containing characters other than digits, spaces, and an optional leading "+" character, the phone validation function shall return a validation error for the phone field.

**Validates: Requirements 7.5**

### Property 8: Field length limits are enforced

*For any* field value exceeding its maximum character limit (name > 50, phone > 15, email > 254, message > 500), the validation function shall return a validation error for that specific field.

**Validates: Requirements 7.1**

## Error Handling

### Image Loading Failures

- **Hero image**: `onError` handler applies fallback background color from the site palette. The headline and CTA button remain visible and functional.
- **Gallery images**: `onError` handler swaps the `<img>` src to a placeholder SVG graphic. The grid layout is preserved using fixed aspect-ratio containers.

### Form Validation Errors

- Validation runs on form submit (not on blur, to avoid premature error display).
- Each field displays its own error message below the input when invalid.
- Error messages are specific: "Name is required", "Email must contain @ followed by a domain", "Phone may only contain digits, spaces, and an optional leading +".
- Errors clear when the user modifies the corresponding field.

### Form Submission

- Since this is a static site, form submission uses a third-party service (Formspree) or `mailto:` link.
- On successful submission: display a success toast/message, clear all form fields.
- On submission failure (network error with Formspree): display a generic error message suggesting the visitor try again or contact directly via phone/email.

### Navigation Edge Cases

- If a target section ID doesn't exist in the DOM, the smooth scroll function does nothing (no-op).
- If JavaScript fails to load, navigation links use standard `#anchor` hrefs as fallback for basic functionality.

### Responsive Breakpoint Handling

- CSS uses mobile-first approach with `min-width` media queries.
- Content never overflows horizontally — all containers use `max-width: 100%` and `overflow-x: hidden` on the body.
- Images use `max-width: 100%` and `height: auto` to prevent layout breaking.

### Accessibility Fallbacks

- All animations respect `prefers-reduced-motion: reduce` media query — animations are disabled entirely.
- Image modal traps focus and can be closed with Escape key.
- All interactive elements are keyboard-accessible with visible focus indicators.

## Testing Strategy

### Unit Tests (Vitest + React Testing Library)

Unit tests cover specific examples, edge cases, and component rendering:

- **Component rendering**: Each section component renders correct content from data files
- **Static content**: Hero headline, CTA text, service names, section headings
- **Conditional rendering**: TestimonialCard with/without pet name, image fallbacks
- **DOM structure**: Semantic HTML elements, link attributes (target, href patterns)
- **Accessibility**: ARIA labels, focus management, keyboard interactions

### Property-Based Tests (fast-check + Vitest)

Property tests verify universal correctness across generated inputs. Each test runs a minimum of 100 iterations.

- **Form validation logic**: All 5 validation properties (Properties 4-8) tested with generated strings
- **Component rendering**: Properties 1-3 tested with generated valid data objects
- **Tag format**: `Feature: petpal-sa-website, Property {number}: {property_text}`

Library: [fast-check](https://github.com/dubzzz/fast-check) — mature, well-maintained PBT library for JavaScript/TypeScript.

Configuration:
```javascript
fc.assert(fc.property(
  // arbitraries
  (input) => {
    // property assertion
  }
), { numRuns: 100 });
```

### Integration Tests

- Smooth scroll behavior on CTA/nav link clicks
- Intersection Observer triggering animations at correct thresholds
- Hamburger menu open/close on mobile viewport
- Image modal open/close lifecycle
- Form submission flow (success and error paths)

### Visual/Performance Tests

- Lighthouse CI for performance (< 3s load), SEO (≥ 90), and accessibility scores
- Image size verification (no file > 200KB) as a build step
- Responsive layout verification at 320px, 768px, 1024px, 1440px breakpoints

### Test File Structure

```
src/
├── __tests__/
│   ├── components/
│   │   ├── ServiceCard.test.jsx
│   │   ├── TestimonialCard.test.jsx
│   │   ├── PricingCard.test.jsx
│   │   ├── ContactForm.test.jsx
│   │   ├── Navigation.test.jsx
│   │   ├── GalleryImage.test.jsx
│   │   └── Footer.test.jsx
│   ├── properties/
│   │   ├── validation.property.test.js
│   │   └── rendering.property.test.js
│   └── utils/
│       └── validation.test.js
```

