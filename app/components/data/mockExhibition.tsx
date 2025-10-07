// src/data/mockExhibitions.ts
import type { Exhibition } from "../../text"; // adjust path if your types file is elsewhere

export const mockExhibitions: Exhibition[] = [
  {
    id: "ex1",
    name: "Vizag Fashion Exhibition — 19 & 20 Sept 2025",
    organizerId: "org1",                    // renamed from ownerId -> organizerId
    description:
      "A premium fashion & lifestyle exhibition featuring leading designers, ethnic wear, and jewellery. Live runway shows, designer stalls and curated food court.",
    address: {
      street: "Hotel Novotel, Beach Road",
      area: "Downtown Vizag",
      city: "Vizag",
      state: "Andhra Pradesh",
      pincode: "530001",
      landmark: "Opposite Marine Drive",
    },
    
    location: { lat: 17.6868, lng: 83.2185 },
    pricing: { single: 150, double: 250, triple: 400, fourPlus: 600 },
    amenities: [
      "Designer Stalls",
      "Runway Shows",
      "Food Court",
      "Workshops",
      "Kids Zone",
    ],
    rules: [
      "Entry allowed with pass only",
      "No outside food",
      "Photography allowed in public areas",
      "Children below 5 free",
    ],
    images: ["/11.jpeg"],
    contactInfo: {
      phone: "0891-1234567",
      email: "vizag@exhibitions.in",
      whatsapp: "+91 9123456789",
    },
    availability: { single: 500, double: 120, triple: 40, fourPlus: 10 },
    rating: 4.6,
    reviews: [
      {
        id: "r1",
        userId: "u1",
        userName: "Anjali",
        rating: 5,
        comment: "Amazing variety — great experience!",
        createdAt: "2025-09-20",
      },
    ],
    verified: true,
    createdAt: "2025-06-01",
    status: "ongoing",
  },

  {
    id: "ex2",
    name: "Raipur Fashion & Lifestyle Expo — 22 & 23 Sept 2025",
    organizerId: "org2",
    description:
      "Bringing together artisans, designers and lifestyle brands. Includes a handloom pavilion and designer marketplace.",
    address: {
      street: "Hotel Sayaji, MG Road",
      area: "Central Raipur",
      city: "Raipur",
      state: "Chhattisgarh",
      pincode: "492001",
      landmark: "Near City Mall",
    },
    
    location: { lat: 21.2514, lng: 81.6296 },
    pricing: { single: 120, double: 220, triple: 360, fourPlus: 500 },
    amenities: [
      "Handloom Pavilion",
      "Runway Show",
      "Craft Workshops",
      "Photo Booth",
    ],
    rules: [
      "No pets",
      "Proper ID required for VIP passes",
      "Respect exhibitor stalls",
    ],
    images: ["/22.jpeg"],
    contactInfo: {
      phone: "0771-7654321",
      email: "raipur@exhibitions.in",
      whatsapp: "+91 9234567890",
    },
    availability: { single: 400, double: 80, triple: 30, fourPlus: 8 },
    rating: 4.4,
    reviews: [],
    verified: true,
    createdAt: "2025-06-15",
    status: "upcoming",
  },

  {
    id: "ex3",
    name: "Bilaspur Fashion Fair — 25 & 26 Sept 2024",
    organizerId: "org3",
    description:
      "A curated selection of bridal wear, accessories and lifestyle goods with live demos and entertainment.",
    address: {
      street: "Courtyard by Marriott, Sector 14",
      area: "Bilaspur Center",
      city: "Bilaspur",
      state: "Chhattisgarh",
      pincode: "495001",
      landmark: "Near Railway Station",
    },
    
    location: { lat: 22.0794, lng: 82.1398 },
    pricing: { single: 180, double: 300, triple: 450, fourPlus: 700 },
    amenities: ["Bridal Collection", "Jewellery", "Live Music", "Food Trucks"],
    rules: ["Tickets non-refundable", "Gates open 11:00 AM", "Follow venue guidelines"],
    images: ["/33.jpeg"],
    contactInfo: {
      phone: "07752-555000",
      email: "bilaspur@exhibitions.in",
      whatsapp: "+91 9345678901",
    },
    availability: { single: 250, double: 60, triple: 20, fourPlus: 5 },
    rating: 4.3,
    reviews: [],
    verified: true,
    createdAt: "2025-07-01",
    status: "completed",
  },
 {
    id: 'ex4',
    name: 'Heritage Crafts Expo — Hyderabad 10-12 Oct 2025',
   organizerId: 'org4',
    description:
      'Traditional crafts showcased by master artisans. Live demonstrations, workshops and cultural performances.',
    address: {
      street: 'The Lalit, Banjara Hills',
      area: 'Banjara Hills',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500034',
      landmark: 'Opposite Park'
    },
    
    location: { lat: 17.4123, lng: 78.4139 },
    pricing: { single: 100, double: 180, triple: 300, fourPlus: 450 },
    amenities: ['Artisans Live', 'Workshops', 'Kids Activities', 'Cultural Performances'],
    rules: ['Workshop seats limited', 'Masks recommended in crowded areas'],
    images: ['/44.jpeg'],
    contactInfo: { phone: '040-1234567', email: 'heritage@exhibitions.in', whatsapp: '+91 9988776655' },
    availability: { single: 800, double: 150, triple: 40, fourPlus: 12 },
    rating: 4.7,
    reviews: [],
    verified: true,
    createdAt: '2024-05-20',
    status: 'ongoing' // <- NEW
  },

  // Additional samples so you have both upcoming and completed items for testing
  {
    id: 'ex5',
    name: 'City Center Expo — 1 Nov 2025',
    organizerId: 'org5',
    description:
      'A one-day mega expo with local brands, food stalls and live performances — great for weekend shoppers.',
    address: {
      street: 'City Convention Hall',
      area: 'City Center',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001',
      landmark: 'Near Central Park'
    },
  
    location: { lat: 18.5204, lng: 73.8567 },
    pricing: { single: 200, double: 350, triple: 500, fourPlus: 800 },
    amenities: ['Local Brands', 'Food Court', 'Live Bands'],
    rules: ['No outside vendors', 'Carry ID for VIP access'],
    images: ['/11.jpeg'],
    contactInfo: { phone: '020-11112222', email: 'citycenter@exhibitions.in', whatsapp: '+91 9000000001' },
    availability: { single: 600, double: 120, triple: 30, fourPlus: 6 },
    
    rating: 4.2,
    reviews: [],
    verified: false,
    createdAt: '2024-08-01',
    status: 'upcoming'
  },

  {
    id: 'ex6',
    name: 'Autumn Crafts Market — 10 Aug 2024',
    organizerId: 'org6',
    description:
      'A local crafts market highlighting artisans and handmade goods. (Past event example — completed)',
    address: {
      street: 'Town Square Grounds',
      area: 'Old Town',
      city: 'Nagpur',
      state: 'Maharashtra',
      pincode: '440001',
      landmark: 'Next to Clock Tower'
    },
    
    location: { lat: 21.1458, lng: 79.0882 },
    pricing: { single: 80, double: 140, triple: 220, fourPlus: 350 },
    amenities: ['Handmade Goods', 'Workshops', 'Live Demos'],
    rules: ['Event completed — thank you for attending'],
    images: ['/22.jpeg'],
    contactInfo: { phone: '0712-3334445', email: 'autumn@exhibitions.in', whatsapp: '+91 9000000002' },
    availability: { single: 0, double: 0, triple: 0, fourPlus: 0 },

    rating: 4.0,
    reviews: [],
    verified: true,
    createdAt: '2024-02-10',
    status: 'completed'
  },
  {
    id: 'ex7',
    name: 'Heritage Crafts Expo — Hyderabad 10-12 Oct 2025',
    organizerId: 'org7',
    description:
      'Traditional crafts showcased by master artisans. Live demonstrations, workshops and cultural performances.',
    address: {
      street: 'The Lalit, Banjara Hills',
      area: 'Banjara Hills',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500034',
      landmark: 'Opposite Park'
    },
    location: { lat: 17.4123, lng: 78.4139 },
    pricing: { single: 100, double: 180, triple: 300, fourPlus: 450 },
    amenities: ['Artisans Live', 'Workshops', 'Kids Activities', 'Cultural Performances'],
    rules: ['Workshop seats limited', 'Masks recommended in crowded areas'],
    images: ['/44.jpeg'],
    contactInfo: { phone: '040-1234567', email: 'heritage@exhibitions.in', whatsapp: '+91 9988776655' },
    availability: { single: 800, double: 150, triple: 40, fourPlus: 12 },
  
    rating: 4.7,
    reviews: [],
    verified: true,
    createdAt: '2024-05-20',
    status: 'ongoing' // <- NEW
  },

  // Additional samples so you have both upcoming and completed items for testing
  {
    id: 'ex8',
    name: 'City Center Expo — 1 Nov 202',
    organizerId: 'org8',
    description:
      'A one-day mega expo with local brands, food stalls and live performances — great for weekend shoppers.',
    address: {
      street: 'City Convention Hall',
      area: 'City Center',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001',
      landmark: 'Near Central Park'
    },
    location: { lat: 18.5204, lng: 73.8567 },
    pricing: { single: 200, double: 350, triple: 500, fourPlus: 800 },
    amenities: ['Local Brands', 'Food Court', 'Live Bands'],
    rules: ['No outside vendors', 'Carry ID for VIP access'],
    images: ['/11.jpeg'],
    contactInfo: { phone: '020-11112222', email: 'citycenter@exhibitions.in', whatsapp: '+91 9000000001' },
    availability: { single: 600, double: 120, triple: 30, fourPlus: 6 },
  
    rating: 4.2,
    reviews: [],
    verified: false,
    createdAt: '2024-08-01',
    status: 'upcoming'
  },

  {
    id: 'ex9',
    name: 'Autumn Crafts Market — 10 Aug 2024',
    organizerId: 'org9',
    description:
      'A local crafts market highlighting artisans and handmade goods. (Past event example — completed)',
    address: {
      street: 'Town Square Grounds',
      area: 'Old Town',
      city: 'Nagpur',
      state: 'Maharashtra',
      pincode: '440001',
      landmark: 'Next to Clock Tower'
    },
    location: { lat: 21.1458, lng: 79.0882 },
    pricing: { single: 80, double: 140, triple: 220, fourPlus: 350 },
    amenities: ['Handmade Goods', 'Workshops', 'Live Demos'],
    rules: ['Event completed — thank you for attending'],
    images: ['/22.jpeg'],
    contactInfo: { phone: '0712-3334445', email: 'autumn@exhibitions.in', whatsapp: '+91 9000000002' },
    availability: { single: 0, double: 0, triple: 0, fourPlus: 0 },
    rating: 4.0,
    reviews: [],
    verified: true,
    createdAt: '2024-02-10',
    status: 'completed'
  }
];
