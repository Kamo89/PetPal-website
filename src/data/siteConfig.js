/**
 * Site Configuration for PetPal SA
 * 
 * Central configuration file containing site identity, branding colors,
 * social media links, contact details, and SEO meta tag values.
 * Components import from this file to maintain consistency across the site.
 */

export const siteConfig = {
  siteName: 'PetPal SA',
  headline: 'Because Every Pet Deserves the Best Care',
  ctaText: 'Book a Grooming Session',

  colors: {
    white: '#FFFFFF',
    softPink: '#F8B4C8',
    lightBeige: '#FDF6F0',
    warmCharcoal: '#2E2E2E',
  },

  social: [
    {
      platform: 'Facebook',
      url: 'https://www.facebook.com/petpalsa',
      icon: '/images/icons/facebook.svg',
    },
    {
      platform: 'Instagram',
      url: 'https://www.instagram.com/petpalsa',
      icon: '/images/icons/instagram.svg',
    },
  ],

  contact: {
    phone: '081 960 8879',
    email: 'petpal09@gmail.com',
  },

  meta: {
    title: 'PetPal SA – Pet Grooming & Care Services',
    description: 'Professional pet grooming, bathing, nail trimming, and pet sitting services in South Africa. Book your session today.',
    ogImage: '/images/og-image.jpg',
    ogUrl: 'https://www.petpalsa.co.za',
  },
};
