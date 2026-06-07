# Implementation Plan: PetPal SA Website

## Overview

Build a single-page, static React + Vite website for PetPal SA (pet grooming business). The implementation follows a bottom-up approach: project scaffolding and shared utilities first, then individual section components, and finally integration/wiring. CSS Modules provide scoped styling, Intersection Observer drives scroll animations, and Vitest + React Testing Library + fast-check handle testing.

## Tasks

- [x] 1. Set up project structure, tooling, and shared foundations
  - [x] 1.1 Initialize Vite + React project and install dependencies
    - Run `npm create vite@latest` with React template
    - Install dev dependencies: vitest, @testing-library/react, @testing-library/jest-dom, jsdom, fast-check
    - Configure `vite.config.js` with test settings
    - Create directory structure: `src/components/`, `src/hooks/`, `src/utils/`, `src/data/`, `src/styles/`, `src/__tests__/`
    - _Requirements: 13.1, 13.3_

  - [x] 1.2 Create global styles, CSS variables, and site configuration data
    - Create `src/styles/variables.css` with color palette (white #FFFFFF, soft pink, light beige, warm charcoal)
    - Create `src/styles/global.css` with reset, base typography (min 16px body text), and responsive utilities
    - Create `src/data/siteConfig.js` with site name, headline, CTA text, colors, social links, contact info, and meta tags
    - Set up `index.html` with semantic structure, meta title (≤60 chars), meta description (50-160 chars), and Open Graph tags
    - _Requirements: 11.1, 12.1, 12.2, 13.1_

  - [x] 1.3 Implement custom hooks (useIntersectionObserver, useActiveSection, useSmoothScroll)
    - Create `src/hooks/useIntersectionObserver.js` — returns `{ ref, isIntersecting }`, threshold 0.25, respects `prefers-reduced-motion`
    - Create `src/hooks/useActiveSection.js` — monitors section visibility, returns active section ID
    - Create `src/hooks/useSmoothScroll.js` — returns `scrollToSection(sectionId)` function, completes within 1000ms, no-op if section ID not found
    - _Requirements: 9.3, 9.4, 11.3_

  - [x] 1.4 Implement form validation utility
    - Create `src/utils/validation.js` with `validateContactForm(data)` function
    - Validate: name required (max 50), phone required (max 15, digits/spaces/optional leading "+"), email required (max 254, must contain "@" + domain), message required (max 500)
    - Return array of `{ field, message }` error objects; empty array means valid
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

  - [x] 1.5 Write property tests for form validation (Properties 4-8)
    - **Property 4: Valid form data is accepted**
    - **Property 5: Empty required fields are rejected with specific errors**
    - **Property 6: Invalid email format is rejected**
    - **Property 7: Invalid phone format is rejected**
    - **Property 8: Field length limits are enforced**
    - Create `src/__tests__/properties/validation.property.test.js`
    - Use fast-check arbitraries to generate valid and invalid form data
    - Each property runs minimum 100 iterations
    - **Validates: Requirements 7.1, 7.2, 7.3, 7.4, 7.5**

  - [x] 1.6 Create static data files
    - Create `src/data/services.js` with 5 services (Grooming, Bathing, Nail Trimming, Pet Sitting, Pet Walking) each with id, name, icon path, description
    - Create `src/data/testimonials.js` with minimum 3 testimonials (quote ≤300 chars, customerName, optional petName)
    - Create `src/data/gallery.js` with minimum 6 gallery items including at least 3 before/after pairs
    - Create `src/data/pricing.js` with minimum 2 grooming packages and 2 pet sitting packages in ZAR
    - _Requirements: 2.1, 4.2, 5.1, 5.2, 6.1, 6.2_

- [x] 2. Checkpoint - Ensure foundation tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 3. Implement Navigation and Hero components
  - [x] 3.1 Implement Navigation component
    - Create `src/components/Navigation/Navigation.jsx` with sticky positioning, solid background, logo, and section links
    - Create `src/components/Navigation/Navigation.module.css` with fixed top positioning, active link highlighting, and hamburger menu styles
    - Implement hamburger menu for viewports below 768px with 44x44px tap target
    - Use `useActiveSection` hook for link highlighting and `useSmoothScroll` for navigation clicks
    - Include semantic `<nav>` element and ARIA labels for accessibility
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 10.2_

  - [x] 3.2 Implement HeroSection component
    - Create `src/components/HeroSection/HeroSection.jsx` with full-width background image, headline, and CTA button
    - Create `src/components/HeroSection/HeroSection.module.css` with full viewport width, min 50vh height, and responsive styles
    - Implement `onError` handler for image fallback to solid palette color
    - CTA button triggers smooth scroll to Contact section
    - Use semantic `<section>` element
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

  - [x] 3.3 Write unit tests for Navigation and HeroSection
    - Test Navigation renders all section links
    - Test hamburger menu toggle behavior
    - Test HeroSection renders headline and CTA button text
    - Test image fallback on error
    - _Requirements: 9.1, 9.2, 1.2, 1.3, 1.5_

- [x] 4. Implement Services and Why Choose Us components
  - [x] 4.1 Implement ServicesSection and ServiceCard components
    - Create `src/components/ServicesSection/ServicesSection.jsx` rendering all 5 services from data file
    - Create `src/components/ServicesSection/ServiceCard.jsx` with icon, name, description, and hover/tap animation (scale transform, ≤300ms)
    - Create `src/components/ServicesSection/ServicesSection.module.css` with responsive grid and hover transitions
    - Use semantic `<section>` element with illustration/icon per card
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 11.4_

  - [x] 4.2 Write property test for ServiceCard rendering (Property 1)
    - **Property 1: ServiceCard renders all required fields**
    - Create test in `src/__tests__/properties/rendering.property.test.js`
    - Generate valid Service objects with fast-check; assert rendered output contains name text and icon element
    - Minimum 100 iterations
    - **Validates: Requirements 2.2**

  - [x] 4.3 Implement WhyChooseUsSection and TrustSignalCard components
    - Create `src/components/WhyChooseUsSection/WhyChooseUsSection.jsx` with 4 trust signal cards in responsive grid
    - Create `src/components/WhyChooseUsSection/TrustSignalCard.jsx` with icon, title, description (10-150 chars), and Intersection Observer animation
    - Create `src/components/WhyChooseUsSection/WhyChooseUsSection.module.css` with grid layout and animation keyframes
    - Respect `prefers-reduced-motion` — disable animations when set to reduce
    - _Requirements: 3.1, 3.2, 3.3, 11.3_

  - [x] 4.4 Write unit tests for ServicesSection and WhyChooseUsSection
    - Test all 5 services render with names and icons
    - Test hover animation class application
    - Test 4 trust signal cards render with correct content
    - Test reduced-motion preference is respected
    - _Requirements: 2.1, 2.2, 3.1, 3.2, 3.3_

- [x] 5. Implement Testimonials and Gallery components
  - [x] 5.1 Implement TestimonialsSection and TestimonialCard components
    - Create `src/components/TestimonialsSection/TestimonialsSection.jsx` rendering minimum 3 testimonials from data
    - Create `src/components/TestimonialsSection/TestimonialCard.jsx` with quote, customer name, and conditional pet name rendering
    - Create `src/components/TestimonialsSection/TestimonialsSection.module.css` with card layout and responsive styles
    - No empty placeholder when petName is absent; all cards fully visible or scrollable
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

  - [x] 5.2 Write property test for TestimonialCard rendering (Property 2)
    - **Property 2: TestimonialCard renders provided fields without empty placeholders**
    - Add test to `src/__tests__/properties/rendering.property.test.js`
    - Generate valid Testimonial objects (with and without petName); assert quote and name visible, no empty placeholder for missing petName
    - Minimum 100 iterations
    - **Validates: Requirements 4.1, 4.3**

  - [x] 5.3 Implement GallerySection, GalleryImage, and ImageModal components
    - Create `src/components/GallerySection/GallerySection.jsx` with responsive grid (1 col <576px, 2 cols 576-991px, 3+ cols ≥992px)
    - Create `src/components/GallerySection/GalleryImage.jsx` with hover zoom (scale 1.05-1.1, ≤300ms) and error placeholder
    - Create `src/components/GallerySection/ImageModal.jsx` with full-screen overlay, close on backdrop click, Escape key, and focus trapping
    - Create `src/components/GallerySection/GallerySection.module.css` with grid, zoom transitions, and modal styles
    - Display minimum 6 images with at least 3 before/after pairs visually grouped and labeled
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  - [x] 5.4 Write unit tests for TestimonialsSection and GallerySection
    - Test minimum 3 testimonials render
    - Test conditional pet name rendering
    - Test gallery grid renders minimum 6 images
    - Test before/after pairs are labeled
    - Test image error fallback placeholder
    - Test modal open/close and focus trapping
    - _Requirements: 4.1, 4.2, 4.3, 5.1, 5.2, 5.5_

- [x] 6. Checkpoint - Ensure all component tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 7. Implement Pricing, Contact, and Footer components
  - [x] 7.1 Implement PricingSection and PricingCard components
    - Create `src/components/PricingSection/PricingSection.jsx` rendering grooming and sitting packages from data
    - Create `src/components/PricingSection/PricingCard.jsx` with package name (most prominent), price in "R" (second), services/duration details, and CTA button
    - Create `src/components/PricingSection/PricingSection.module.css` with card layout, visual hierarchy, and responsive grid
    - CTA button on each card scrolls to Contact section
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

  - [x] 7.2 Write property test for PricingCard rendering (Property 3)
    - **Property 3: PricingCard renders all required fields for its type**
    - Add test to `src/__tests__/properties/rendering.property.test.js`
    - Generate valid PricingPackage objects (grooming and sitting types); assert name, "R" prefix price, and type-specific details render
    - Minimum 100 iterations
    - **Validates: Requirements 6.1, 6.2**

  - [x] 7.3 Implement ContactSection and ContactForm components
    - Create `src/components/ContactSection/ContactSection.jsx` as wrapper section
    - Create `src/components/ContactSection/ContactForm.jsx` with Name, Phone, Email, Message fields and submit handler
    - Create `src/components/ContactSection/ContactSection.module.css` with form layout and error/success message styles
    - Integrate `validateContactForm` from utils; display field-specific errors on submit
    - Show success message and clear form on valid submission
    - Handle submission via Formspree or mailto fallback; show generic error on network failure
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

  - [x] 7.4 Write unit tests for ContactForm
    - Test all 4 input fields render with correct max lengths
    - Test validation error display for empty fields
    - Test validation error for invalid email
    - Test validation error for invalid phone
    - Test success message display and form clearing on valid submit
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

  - [x] 7.5 Implement Footer component
    - Create `src/components/Footer/Footer.jsx` with social media links (min 2), phone number, and email address
    - Create `src/components/Footer/Footer.module.css` with layout and link styles
    - Social links open in new tab (`target="_blank"`, `rel="noopener noreferrer"`)
    - Email uses `mailto:` href; phone uses `tel:` href
    - Use semantic `<footer>` element
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

  - [x] 7.6 Write unit tests for PricingSection and Footer
    - Test minimum 2 grooming and 2 sitting packages render
    - Test pricing card visual hierarchy (name, price, details)
    - Test footer social links have target="_blank"
    - Test footer email has mailto: href
    - Test footer phone has tel: href
    - _Requirements: 6.1, 6.2, 8.1, 8.2, 8.3, 8.4, 8.5_

- [x] 8. Wire all components together in App and finalize
  - [x] 8.1 Assemble App component with all sections
    - Update `src/App.jsx` to import and render all section components in order: Navigation, HeroSection, ServicesSection, WhyChooseUsSection, TestimonialsSection, GallerySection, PricingSection, ContactSection, Footer
    - Add section IDs for navigation targeting
    - Apply gradient backgrounds between sections per design
    - Ensure semantic HTML structure (header, nav, main, section, footer)
    - _Requirements: 11.2, 12.1, 13.1_

  - [x] 8.2 Add responsive layout and animation polish
    - Verify mobile-first CSS with `min-width` media queries at 320px, 768px, 1024px breakpoints
    - Ensure no horizontal overflow (`max-width: 100%`, `overflow-x: hidden` on body)
    - Ensure all images use `max-width: 100%` and `height: auto`
    - Ensure all interactive elements have minimum 44x44px tap targets
    - Verify animations use Intersection Observer with 0.25 threshold and 300-600ms duration
    - Verify `prefers-reduced-motion` disables all animations
    - _Requirements: 10.1, 10.3, 10.4, 11.3, 11.5_

  - [x] 8.3 Add placeholder images and optimize assets
    - Add placeholder images to `public/images/` (hero, gallery, icons, illustrations)
    - Ensure all images are WebP or compressed JPEG/PNG, each under 200KB
    - Add descriptive alt text to all images
    - Add favicon to `public/favicon.ico`
    - _Requirements: 12.3, 11.4_

  - [x] 8.4 Create README with project documentation
    - Create `README.md` with project description, prerequisites (Node.js, npm), setup instructions (`npm install`, `npm run dev`), build command (`npm run build`), and deployment guide for static hosting (Netlify/Vercel)
    - Add descriptive code comments to each component file explaining purpose and non-obvious logic
    - _Requirements: 13.2, 13.4_

  - [x] 8.5 Write integration tests for full-page interactions
    - Test smooth scroll from CTA button to Contact section
    - Test navigation link scrolling to correct sections
    - Test hamburger menu open/close on mobile viewport
    - Test image modal lifecycle (open, close, focus trap)
    - Test form submission flow end-to-end
    - _Requirements: 1.4, 9.3, 10.2, 5.4, 7.2_

- [x] 9. Final checkpoint - Ensure all tests pass and build succeeds
  - Run `npm run build` to verify static output with no errors
  - Run `npx vitest --run` to verify all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- The project produces only static assets (HTML, CSS, JS, images) — no server-side runtime required
- All images should be placeholder/stock images; the client can replace them later

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "1.6"] },
    { "id": 2, "tasks": ["1.3", "1.4"] },
    { "id": 3, "tasks": ["1.5", "3.1", "3.2"] },
    { "id": 4, "tasks": ["3.3", "4.1", "4.3"] },
    { "id": 5, "tasks": ["4.2", "4.4", "5.1", "5.3"] },
    { "id": 6, "tasks": ["5.2", "5.4", "7.1", "7.3", "7.5"] },
    { "id": 7, "tasks": ["7.2", "7.4", "7.6"] },
    { "id": 8, "tasks": ["8.1"] },
    { "id": 9, "tasks": ["8.2", "8.3", "8.4"] },
    { "id": 10, "tasks": ["8.5"] }
  ]
}
```
