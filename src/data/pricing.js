/**
 * Pricing data for PetPal SA.
 * Contains grooming and pet sitting packages displayed in the Pricing section.
 * All prices are in South African Rand (ZAR).
 */

export const pricingPackages = [
  // Grooming packages
  {
    id: 'grooming-basic',
    name: 'Basic Groom',
    type: 'grooming',
    price: 250,
    currency: 'R',
    services: ['Bath & blow-dry', 'Brush out', 'Nail trim', 'Ear cleaning'],
  },
  {
    id: 'grooming-full',
    name: 'Full Groom',
    type: 'grooming',
    price: 450,
    currency: 'R',
    services: ['Bath & blow-dry', 'Full haircut & styling', 'Nail trim', 'Ear cleaning', 'Teeth brushing', 'Cologne spritz'],
  },
  // Pet sitting packages
  {
    id: 'sitting-half-day',
    name: 'Half-Day Sitting',
    type: 'sitting',
    price: 150,
    currency: 'R',
    duration: '4 hours',
  },
  {
    id: 'sitting-full-day',
    name: 'Full-Day Sitting',
    type: 'sitting',
    price: 350,
    currency: 'R',
    duration: '1 day',
  },
];
