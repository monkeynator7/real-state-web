'use client';

import { Property } from '@/types';
import Image from 'next/image';
import Link from 'next/link';

interface PropertyCardProps {
  property: Property;
  showActions?: boolean;
  onEdit?: (property: Property) => void;
  onDelete?: (id: string) => void;
}

export default function PropertyCard({ property, showActions, onEdit, onDelete }: PropertyCardProps) {
  const statusColors = {
    available: 'bg-green-500',
    sold: 'bg-red-500',
    rented: 'bg-blue-500',
    pending: 'bg-yellow-500',
  };

  const formatPrice = (price: number, type: string) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
    return type === 'rent' ? `${formatted}/mo` : formatted;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={property.images[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className={`${statusColors[property.status]} text-white text-xs font-semibold px-3 py-1 rounded-full uppercase`}>
            {property.status}
          </span>
          <span className="bg-blue-900 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
            For {property.type}
          </span>
        </div>

        {property.featured && (
          <div className="absolute top-4 right-4">
            <span className="bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Featured
            </span>
          </div>
        )}

        {/* Price */}
        <div className="absolute bottom-4 right-4">
          <span className="bg-white/95 backdrop-blur-sm text-blue-900 font-bold text-lg px-4 py-2 rounded-lg shadow">
            {formatPrice(property.price, property.type)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{property.title}</h3>
        
        <div className="flex items-center text-gray-500 mb-3">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-sm">{property.address}, {property.city}</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{property.description}</p>

        {/* Features */}
        <div className="flex items-center justify-between text-gray-600 border-t border-gray-100 pt-4">
          <div className="flex items-center space-x-1">
            <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-sm font-medium">{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center space-x-1">
            <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="text-sm font-medium">{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center space-x-1">
            <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            <span className="text-sm font-medium">{property.area} {property.areaUnit}</span>
          </div>
        </div>

        {/* Actions */}
        {showActions ? (
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => onEdit?.(property)}
              className="flex-1 bg-blue-900 hover:bg-blue-800 text-white py-2 px-4 rounded-lg font-medium transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete?.(property.id)}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
            >
              Delete
            </button>
          </div>
        ) : (
          <Link
            href={`/property/${property.id}`}
            className="block text-center bg-blue-900 hover:bg-blue-800 text-white py-3 px-4 rounded-lg font-medium transition-colors mt-4"
          >
            View Details
          </Link>
        )}
      </div>
    </div>
  );
}
