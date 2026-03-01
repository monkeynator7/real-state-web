'use client';

import { useState } from 'react';
import { useData } from '@/context/DataContext';
import PropertyCard from './PropertyCard';

export default function PropertiesSection() {
  const { properties } = useData();
  const [filter, setFilter] = useState<'all' | 'sale' | 'rent'>('all');
  const [showAll, setShowAll] = useState(false);

  const filteredProperties = properties.filter((p) => {
    if (filter === 'all') return true;
    return p.type === filter;
  });

  const displayedProperties = showAll ? filteredProperties : filteredProperties.slice(0, 6);

  return (
    <section id="properties" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Properties
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our handpicked selection of premium properties. Whether you&apos;re looking to buy or rent, we have the perfect home for you.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white rounded-lg shadow p-1">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-blue-900 text-white'
                  : 'text-gray-600 hover:text-blue-900'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('sale')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                filter === 'sale'
                  ? 'bg-blue-900 text-white'
                  : 'text-gray-600 hover:text-blue-900'
              }`}
            >
              For Sale
            </button>
            <button
              onClick={() => setFilter('rent')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                filter === 'rent'
                  ? 'bg-blue-900 text-white'
                  : 'text-gray-600 hover:text-blue-900'
              }`}
            >
              For Rent
            </button>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* Load More */}
        {filteredProperties.length > 6 && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-white border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              {showAll ? 'Show Less' : `View All Properties (${filteredProperties.length})`}
            </button>
          </div>
        )}

        {displayedProperties.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No properties found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
}
