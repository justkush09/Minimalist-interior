import { PortfolioProject, StylePreference, BudgetTier, PhotoUploadGuide, RoomType } from './types';

export const BRAND = {
  name: 'INDIAN MINIMALIST',
  tagline: 'Thoughtfully styled homes, tailored to your space, lifestyle and budget.',
  headline: 'Your Home, Thoughtfully Styled.',
  subheading: 'Personalized interior styling for homes that feel beautifully, intentionally yours.',
  description: 'Indian Minimalist helps homeowners transform existing spaces through thoughtful styling, furniture placement, colors, textures, lighting and decor.',
  trustStats: [
    { value: '1:1', label: 'Personalized Consultations' },
    { value: '100%', label: 'Tailored to Your Space' },
    { value: '3+', label: 'Design Perspectives' }
  ],
  pricing: {
    consultationFee: 4999, // INR
    currencySymbol: '₹',
    displayPrice: '₹4,999'
  }
};

export const STYLE_PREFERENCES: StylePreference[] = [
  {
    id: 'indian-minimalist',
    name: 'Indian Minimalist',
    tagline: 'Earthy warmth meets clutter-free contemporary living',
    description: 'Clean modern lines paired with natural teak, warm linen, terracotta accents, brass finishes, and Indian craftsmanship.',
    imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80',
    badge: 'Signature Style'
  },
  {
    id: 'japandi',
    name: 'Japandi & Warm Minimal',
    tagline: 'Japanese serenity fused with Scandinavian hygge',
    description: 'Low-profile furniture, organic textures, muted earth tones, paper lamps, and calming uncluttered layouts.',
    imageUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'contemporary-luxe',
    name: 'Contemporary Soft Luxe',
    tagline: 'Subtle luxury through tactile fabrics & curved forms',
    description: 'Bouclé textiles, architectural lighting, dark stone, ambient accent glow, and plush minimalist seating.',
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'warm-traditional-fusion',
    name: 'Warm Heritage Fusion',
    tagline: 'Nostalgic Indian elements in a streamlined layout',
    description: 'Cane weaves, antique wood accents, botanical greens, hand-carved textures, and soft warm lighting.',
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'scandinavian-breeze',
    name: 'Scandinavian Light',
    tagline: 'Airy light, blonde woods, and breathable spaces',
    description: 'Maximizing natural sunlight, light oak, neutral palette, crisp whites, and functional minimal decor.',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80'
  }
];

export const BUDGET_TIERS: BudgetTier[] = [
  {
    id: 'under-1l',
    title: 'Soft Refresh',
    range: 'Under ₹1,00,000',
    description: 'Ideal for decor, lighting upgrades, soft furnishings, rugs, wall art, and accent styling.',
    recommendedFor: 'Single room decor refresh or quick makeover'
  },
  {
    id: '1l-3l',
    title: 'Curated Room Styling',
    range: '₹1,00,000 – ₹3,00,000',
    description: 'Perfect for key loose furniture pieces, customized layout, accent wall treatment, and complete textiles styling.',
    recommendedFor: 'Living room or master bedroom styling'
  },
  {
    id: '3l-6l',
    title: 'Multi-Room Transformation',
    range: '₹3,00,000 – ₹6,00,000',
    description: 'Comprehensive styling across living, dining, and main bedrooms with custom furniture curation and lighting overhaul.',
    recommendedFor: '2 BHK or 3 BHK full home styling'
  },
  {
    id: 'above-6l',
    title: 'Full Home Editorial Styling',
    range: '₹6,00,000+',
    description: 'Bespoke end-to-end luxury styling, custom artisan wood furniture, signature lamps, curated art collection, and balcony greenery.',
    recommendedFor: 'Large apartments, penthouses & villas'
  }
];

export const PHOTO_GUIDELINES: Record<string, PhotoUploadGuide[]> = {
  default: [
    {
      angleId: 'main',
      title: '01 — Main Room Entrance View',
      description: 'Stand at the room entrance/doorway and capture a wide shot showing the main layout and perspective.',
      sampleImageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80'
    },
    {
      angleId: 'opposite',
      title: '02 — Opposite Angle View',
      description: 'Stand on the opposite wall facing back toward the entrance to show complete depth.',
      sampleImageUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80'
    },
    {
      angleId: 'window',
      title: '03 — Natural Light & Window Wall',
      description: 'Capture natural light sources, window positions, balcony doors, and daylight direction.',
      sampleImageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80'
    },
    {
      angleId: 'furniture',
      title: '04 — Key Existing Furniture & Outlets',
      description: 'Close-ups of key pieces you wish to retain, electrical socket locations, and wall switches.',
      sampleImageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80'
    }
  ]
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'project-1',
    title: 'The Terracotta & Oak Residence',
    category: 'Living Room',
    location: 'Bandra, Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    description: 'A 3 BHK living room transformation balancing deep forest accents, raw teakwood elements, woven cane, and sculptural warm lighting.',
    details: {
      spaceType: 'Living Room & Dining',
      styleTag: 'Indian Minimalist',
      budgetCategory: '₹3,00,000 – ₹6,00,000',
      timeline: '3 Weeks'
    }
  },
  {
    id: 'project-2',
    title: 'Japandi Sanctuary Sanctuary',
    category: 'Bedroom',
    location: 'Indiranagar, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    description: 'A calming master suite styled with low linen bedframes, diffused warm sconces, and uncluttered natural textures.',
    details: {
      spaceType: 'Master Bedroom',
      styleTag: 'Japandi & Warm Minimal',
      budgetCategory: '₹1,00,000 – ₹3,00,000',
      timeline: '2 Weeks'
    }
  },
  {
    id: 'project-3',
    title: 'The Minimalist Creator Studio',
    category: 'Home Office',
    location: 'Cyber City, Gurugram',
    imageUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
    description: 'A distraction-free home workspace featuring custom walnut desk, hidden cable organization, and soft acoustic greenery.',
    details: {
      spaceType: 'Home Office / Studio',
      styleTag: 'Modern Minimal',
      budgetCategory: 'Under ₹1,00,000',
      timeline: '10 Days'
    }
  },
  {
    id: 'project-4',
    title: 'Verdant Balcony Retreat',
    category: 'Balcony',
    location: 'Koregaon Park, Pune',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    description: 'An open-air balcony transformed into a tea nook with weather-resistant teak slats, brass lanterns, and lush tropical flora.',
    details: {
      spaceType: 'High-rise Balcony',
      styleTag: 'Indian Minimalist',
      budgetCategory: 'Under ₹1,00,000',
      timeline: '1 Week'
    }
  },
  {
    id: 'project-5',
    title: 'The Brass & Linen Dining Haven',
    category: 'Dining Area',
    location: 'Jubilee Hills, Hyderabad',
    imageUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
    description: 'An intimate dining space styled with custom solid wood table, woven pendant lighting, and handcrafted Indian pottery.',
    details: {
      spaceType: 'Dining Room',
      styleTag: 'Warm Heritage Fusion',
      budgetCategory: '₹1,00,000 – ₹3,00,000',
      timeline: '2 Weeks'
    }
  },
  {
    id: 'project-6',
    title: 'Full Apartment Zen Makeover',
    category: 'Full Home',
    location: 'Alipore, Kolkata',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Complete 3 BHK editorial home styling project incorporating continuous flooring tones, minimalist joinery, and warm ambient lighting.',
    details: {
      spaceType: '3 BHK Apartment',
      styleTag: 'Indian Minimalist',
      budgetCategory: '₹6,00,000+',
      timeline: '4 Weeks'
    }
  }
];

export const FAQS = [
  {
    question: 'How is Home Interior Styling different from full-scale civil interior design?',
    answer: 'Civil interior design involves heavy demolition, custom built-in carpentry, and civil work taking 3–6 months. Indian Minimalist Home Styling focuses on elevating your space without civil chaos—curating loose furniture, colors, lighting fixtures, rug layering, curtains, wall art, and decor placement tailored to your budget and space.'
  },
  {
    question: 'What happens during the 1:1 Consultation session?',
    answer: 'During our 60-minute video session, we review your uploaded room photos and layout. We discuss your lifestyle requirements, aesthetic preferences, and budget. By the end of the consultation, you will receive concrete layout solutions, color palettes, material samples, and direct shopping links for curated furniture and decor.'
  },
  {
    question: 'How do I capture photos of my home for the consultation?',
    answer: 'When you fill out our booking form, we provide clear camera-angle guidelines showing you exactly how to shoot wide shots, opposite wall views, natural light windows, and existing furniture you wish to keep.'
  },
  {
    question: 'What if I am renting my home and cannot make permanent changes?',
    answer: 'We specialize in renter-friendly interior styling! We focus on non-permanent enhancements like modular furniture, freestanding lamps, rug layering, removable wallpaper, artwork, plants, and accent decor that you can easily take with you to your next home.'
  },
  {
    question: 'Can you work within my specific budget limit?',
    answer: 'Absolutely. During the consultation flow, you select your target budget tier. Our recommendations are strictly aligned with your price limits, prioritizing high-impact items first so you spend intentionally.'
  }
];
