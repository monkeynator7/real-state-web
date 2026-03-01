export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  type: 'sale' | 'rent';
  status: 'available' | 'sold' | 'rented' | 'pending';
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: string;
  address: string;
  city: string;
  features: string[];
  images: string[];
  videos: string[];
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
  propertyId?: string;
}

export interface SiteConfig {
  siteName: string;
  logo: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
  primaryColor: string;
  secondaryColor: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'agent';
}
