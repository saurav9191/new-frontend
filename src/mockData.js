// ========================================================================
// MOCK DATA FILE (Development Only)
// ========================================================================
// This file contains hardcoded JavaScript objects that simulate the structure of data
// you would typically fetch from a real backend API (like MongoDB/Express).
//
// Why use mock data?
// 1. Allows frontend development to proceed independently of backend progress.
// 2. Provides consistent data for styling and layout testing.
// 3. Helps visualize how components will render with real content.
//
// HINT:
// When connecting to the real backend later, you will replace direct imports of 
// these arrays with async fetch calls (e.g., fetch('/api/categories')) inside 
// useEffect hooks in your components.
//
// Compare the structure here with valid JSON responses or your MongoDB schemas.
// ========================================================================

export const mockCategories = [
  {
    _id: 'cat1',
    name: 'Beach',
    description: 'Coastal destinations',
    color: '#3498db',
  },
  {
    _id: 'cat2',
    name: 'Mountains',
    description: 'Mountain adventures',
    color: '#27ae60',
  },
  {
    _id: 'cat3',
    name: 'Cities',
    description: 'Urban exploration',
    color: '#e74c3c',
  },
  {
    _id: 'cat4',
    name: 'Adventure',
    description: 'Thrilling experiences',
    color: '#f39c12',
  },
];

export const mockBlogs = [
  {
    _id: 'blog1',
    title: 'Bali Beach Paradise',
    content:
      'Bali offers stunning beaches, vibrant culture, and amazing food.',
    category: 'Beach',
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    author: 'John Doe',
    destination: 'Bali, Indonesia',
    date: new Date().toISOString(),
  },
  {
    _id: 'blog2',
    title: 'Hiking the Swiss Alps',
    content:
      'The Swiss Alps are perfect for breathtaking hikes and mountain views.',
    category: 'Mountains',
    imageUrl: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80',
    author: 'Jane Smith',
    destination: 'Zermatt, Switzerland',
    date: new Date().toISOString(),
  },
  {
    _id: 'blog3',
    title: 'Tokyo City Lights',
    content:
      'Experience the neon streets, amazing food, and unique culture of Tokyo.',
    category: 'Cities',
    imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    author: 'Ken Tanaka',
    destination: 'Tokyo, Japan',
    date: new Date().toISOString(),
  },
];

export const mockDestinations = [
  {
    _id: 'dest1',
    title: 'Santorini, Greece',
    description:
      'Whitewashed houses, blue domes, and sunsets over the Aegean Sea.',
    imageUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
    tag: 'Island escape',
  },
  {
    _id: 'dest2',
    title: 'Kyoto, Japan',
    description:
      'Temples, bamboo forests, and peaceful streets filled with history.',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    tag: 'Culture & history',
  },
  {
    _id: 'dest3',
    title: 'Swiss Alps',
    description:
      'Snowy peaks, alpine lakes, and scenic train rides through the mountains.',
    imageUrl: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    tag: 'Mountain adventure',
  },
];

export const mockTips = [
  {
    _id: 'tip1',
    title: 'Pack light, layer smart',
    content:
      'Use a small carry‑on and choose layers you can mix and match for changing weather.',
  },
  {
    _id: 'tip2',
    title: 'Save documents in one place',
    content:
      'Keep photos of your passport, tickets, and bookings in a single folder on your phone.',
  },
  {
    _id: 'tip3',
    title: 'Walk to discover more',
    content:
      'Short walks often reveal local spots, viewpoints, and cafes you would miss otherwise.',
  },
  {
    _id: 'tip4',
    title: 'Learn a few local phrases',
    content:
      'Simple words such as hello, please, and thank you make it easier to connect with locals.',
  },
];


