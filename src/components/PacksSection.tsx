import React from 'react';
import { Pack } from '../types';

interface PacksSectionProps {
  packs: Pack[];
}

export const PacksSection: React.FC<PacksSectionProps> = ({ packs }) => {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-light text-white mb-6">
            Fragrance <span className="text-gold">Packs</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Curated collections of our most popular fragrances, perfect for gifting or sampling multiple scents.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packs.map((pack) => (
            <div key={pack.id} className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-gold/50 transition-all duration-500 hover:scale-105">
              {/* Pack Image */}
              <div className="relative mb-6 overflow-hidden rounded-xl">
                <img 
                  src={pack.image} 
                  alt={pack.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Pack Badge */}
                <div className="absolute top-4 left-4 bg-gold text-black px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <span>🎁</span>
                  <span>Pack</span>
                </div>
              </div>

              {/* Pack Info */}
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-white mb-1">{pack.name}</h3>
                    <p className="text-sm text-white/60">{pack.products.length} fragrances included</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400">⭐</span>
                    <span className="text-sm text-white/80">4.9</span>
                  </div>
                </div>

                <p className="text-sm text-white/70 line-clamp-2">{pack.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-gold">${pack.price}</span>
                    <span className="text-sm text-white/50 line-through">${pack.originalPrice}</span>
                  </div>
                  <span className="text-xs text-white/60">Save ${pack.originalPrice - pack.price}</span>
                </div>

                {/* Add to Cart Button */}
                <button className="w-full bg-gold text-black py-3 rounded-xl font-medium hover:bg-white transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>🛒</span>
                  <span>Add Pack to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};