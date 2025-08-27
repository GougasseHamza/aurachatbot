import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { products } from '../data/products';

interface FeaturedProductsProps {
  onAddToCart: (product: Product) => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onAddToCart }) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Select only featured/bestseller products
  const featuredProducts = products.filter(product => 
    product.rating >= 4.7 || product.id === '1' || product.id === '2' || product.id === '7' || product.id === '10'
  ).slice(0, 6); // Show only 6 featured products

  useEffect(() => {
    // No entrance animations - products appear instantly
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-4xl md:text-5xl font-light text-white mb-4">
            Featured Fragrances
          </h2>
          <p className="text-xl text-white/70 mb-6 max-w-2xl mx-auto">
            Discover our most beloved fragrances, carefully selected for their exceptional quality and customer satisfaction.
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto"></div>
        </div>
        
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="featured-product-card">
              <ProductCard 
                product={product} 
                onAddToCart={onAddToCart} 
              />
            </div>
          ))}
        </div>

        {/* View All Products Button */}
        <div className="text-center mt-12">
          <button 
            onClick={() => window.location.href = '/products'}
            className="group relative bg-gradient-to-r from-gold to-yellow-500 text-black px-8 py-4 rounded-full text-lg font-medium hover:shadow-2xl hover:shadow-gold/40 transition-all duration-700 transform hover:scale-105 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <span className="relative flex items-center">
              View All Products
              <span className="ml-3 inline-block group-hover:translate-x-2 group-hover:rotate-12 transition-all duration-500">→</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
