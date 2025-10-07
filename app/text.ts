// src/types/index.ts
// Centralized type definitions for the app (Next.js ready)

// --- Users ---
export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  userType: 'visitor' | 'organizer' | 'admin'; // changed from student/owner
  createdAt: string;
  isActive: boolean;
}

export interface Visitor extends User {
  preferences: {
    budget: string;
    eventType?: string;
    location: string;
  };
  savedExhibitions: string[]; // changed from savedHostels
}

export interface ExhibitionOrganizer extends User {
  businessName: string;
  registrationNumber: string;
  exhibitionsOrganized: string[]; // changed from hostelsOwned
  isApproved: boolean;
}

export interface Admin extends User {
  permissions: string[];
}

// --- Generic helper types ---
export interface TicketType {
  id: string;
  category: string; // e.g. General, VIP, Stall
  price: number;
  available: number;
}

// Contact info used by components (includes booking/e-pass URLs)
export interface ContactInfo {
  phone?: string;
  email?: string;
  whatsapp?: string;
  bookingUrl?: string; // optional: external booking page for stalls
  ePassUrl?: string;   // canonical e-pass link
  epassUrl?: string;   // alternate spelling used by some data sources
  [key: string]: any;
}

// Pricing & availability
export interface Pricing {
  single: number;
  double: number;
  triple: number;
  fourPlus: number;
  [key: string]: number | undefined;
}

export interface Availability {
  single: number;
  double: number;
  triple: number;
  fourPlus: number;
  [key: string]: number | undefined;
}

// Reviews & notifications
export interface Review {
  id: string;
  userId?: string;
  userName?: string;
  rating?: number;
  comment?: string;
  createdAt?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

// --- Exhibition model ---
export interface Exhibition {
  id: string;
  name: string;
  organizerId: string;
  description: string;
  address: {
    street: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
  };
  location: {
    lat: number;
    lng: number;
  };
  pricing: Pricing;
  ticketTypes?: TicketType[]; // optional — different ticket/stall categories
  amenities: string[];
  rules: string[];
  images: string[];
  documents?: string[];

  // important: camelCase contactInfo property
  contactInfo?: ContactInfo;

  availability: Availability;
  rating: number;
  reviews: Review[];
  verified: boolean;
  isApproved?: boolean;
  createdAt: string;
  status: 'upcoming' | 'ongoing' | 'completed'; // replaced hostel-specific props
  capacity?: number;
}

// --- Application / Other models ---
export interface ExhibitionApplication {
  id: string;
  organizerId: string;
  exhibitionData: Partial<Exhibition>;
  status: 'pending' | 'approved' | 'rejected';
  documents: string[];
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  rejectionReason?: string;
}

// --- Search / Auth helpers ---
export type SearchFilters = {
  location?: string;
  proximity?: number; // km
  budget?: number;    // numeric budget
  eventType?: 'Technology' | 'Business' | 'General' | 'Cultural' | 'Art';
  category?: 'Startup' | 'Corporate' | 'Education' | 'Others';
};

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}

// Social links if needed
export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  youtube?: string;
  [key: string]: string | undefined;
}
