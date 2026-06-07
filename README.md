# PetPal SA

A modern, responsive website for a pet grooming and pet care business based in South Africa. Built as a portfolio piece for **SitesByKamo**, demonstrating professional front-end development with React and Vite.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-Private-lightgrey)

## Features

- Engaging hero section with call-to-action
- Services showcase (Grooming, Bathing, Nail Trimming, Pet Sitting, Pet Walking)
- Trust signals and customer testimonials
- Before/after grooming gallery with lightbox modal
- Pricing packages for grooming and pet sitting
- Contact form with client-side validation
- Sticky navigation with smooth scrolling
- Fully responsive (mobile, tablet, desktop)
- Scroll-triggered animations respecting `prefers-reduced-motion`
- SEO-optimized with semantic HTML and Open Graph meta tags

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [React](https://react.dev) | Component-based UI |
| [Vite](https://vite.dev) | Build tool and dev server |
| CSS Modules | Scoped component styling |
| [Vitest](https://vitest.dev) | Unit and integration testing |
| [React Testing Library](https://testing-library.com/docs/react-testing-library/intro) | Component testing |
| [fast-check](https://github.com/dubzzz/fast-check) | Property-based testing |

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (included with Node.js)

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/SitesByKamo/petpal-sa.git
   cd petpal-sa
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   The site will be available at `http://localhost:5173` (default Vite port).

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot module replacement |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint on the codebase |
| `npm run test` | Run all tests (Vitest) |

## Testing

Run the full test suite:

```bash
npx vitest --run
```

Run tests in watch mode during development:

```bash
npx vitest
```

The project includes:
- **Unit tests** — component rendering, form validation, accessibility
- **Property-based tests** — universal correctness properties verified across generated inputs using fast-check

## Build

Create a production build:

```bash
npm run build
```

This outputs optimized static assets (HTML, CSS, JS, images) to the `dist/` directory. No server-side runtime is required.

## Deployment

PetPal SA is a fully static site — deploy the `dist/` folder to any static hosting platform.

### Netlify

**Option A: Drag and drop**
1. Run `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist/` folder onto the page
4. Your site is live

**Option B: Connect Git repository**
1. Push your code to GitHub/GitLab
2. Log in to [Netlify](https://www.netlify.com) and click "Add new site" → "Import an existing project"
3. Connect your repository
4. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click "Deploy site"

Netlify will automatically redeploy on every push to your main branch.

### Vercel

**Option A: Vercel CLI**
1. Install the Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root
3. Follow the prompts (framework will be auto-detected as Vite)

**Option B: Connect Git repository**
1. Push your code to GitHub/GitLab/Bitbucket
2. Log in to [Vercel](https://vercel.com) and click "Add New Project"
3. Import your repository
4. Vercel auto-detects Vite — confirm the settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
5. Click "Deploy"

Vercel will automatically redeploy on every push to your main branch.

## Project Structure

```
petpal-sa/
├── public/                  # Static assets (images, icons, favicon)
├── src/
│   ├── components/          # React components (one folder per section)
│   │   ├── Navigation/
│   │   ├── HeroSection/
│   │   ├── ServicesSection/
│   │   ├── WhyChooseUsSection/
│   │   ├── TestimonialsSection/
│   │   ├── GallerySection/
│   │   ├── PricingSection/
│   │   ├── ContactSection/
│   │   └── Footer/
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions (validation)
│   ├── data/                # Static data (services, pricing, etc.)
│   ├── styles/              # Global styles and CSS variables
│   ├── __tests__/           # Test files (unit + property-based)
│   ├── App.jsx              # Root component
│   └── main.jsx             # Application entry point
├── index.html               # HTML template with meta tags
├── vite.config.js           # Vite + Vitest configuration
└── package.json
```

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| White | `#FFFFFF` | Backgrounds |
| Soft Pink | `#F8B4C8` | Accents, highlights |
| Light Beige | `#FDF6F0` | Section backgrounds |
| Warm Charcoal | `#2E2E2E` | Body text |

## License

This project is a portfolio piece for SitesByKamo. All rights reserved.

---

Built with ♥ by [SitesByKamo](https://sitesbykamo.co.za)
