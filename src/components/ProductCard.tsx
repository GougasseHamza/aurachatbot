import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // No entrance animation - products appear instantly
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (cardRef.current && imageRef.current && glowRef.current) {
      // Simple card lift effect
      gsap.to(cardRef.current, {
        y: -5,
        duration: 0.2,
        ease: 'power2.out'
      });
      
      // Simple image zoom effect
      gsap.to(imageRef.current, {
        scale: 1.05,
        duration: 0.3,
        ease: 'power2.out'
      });

      // Simple glow effect
      gsap.to(glowRef.current, {
        opacity: 1,
        duration: 0.2,
        ease: 'power2.out'
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current && imageRef.current && glowRef.current) {
      // Reset card position
      gsap.to(cardRef.current, {
        y: 0,
        duration: 0.2,
        ease: 'power2.out'
      });
      
      // Reset image scale
      gsap.to(imageRef.current, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });

      // Hide glow effect
      gsap.to(glowRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.out'
      });
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product);
    
    // Luxurious success animation
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut'
      });

      // Particle burst effect
      gsap.to('.success-particle', {
        scale: 2,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: 'power2.out'
      });
    }
  };

  return (
    <div 
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-gradient-to-br from-white/5 via-white/3 to-transparent backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-gold/40 transition-all duration-700 overflow-hidden"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Luxurious Glow Effect */}
      <div 
        ref={glowRef}
        className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-gold/5 opacity-0 transition-opacity duration-700 blur-2xl"
      ></div>
      
      {/* Animated Border */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold/20 via-transparent to-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

      {/* Product Image */}
      <div className="relative mb-8 overflow-hidden rounded-2xl">
        <img 
          ref={imageRef}
          src={product.image} 
          alt={product.name}
          className="w-full h-72 object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Quick Actions */}
        <div className="absolute top-4 right-4 flex flex-col space-y-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-6 group-hover:translate-x-0">
          <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-gold hover:text-black transition-all duration-300 transform hover:scale-110">
            <span>❤️</span>
          </button>
        </div>

        {/* Stock Status */}
        {!product.inStock && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
            Out of Stock
          </div>
        )}

        {/* Price Badge */}
        <div className="absolute bottom-4 left-4 bg-gradient-to-r from-gold to-gold-dark text-black px-4 py-2 rounded-full text-sm font-bold backdrop-blur-sm shadow-lg">
          ${product.price}
        </div>

        {/* Success Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="success-particle absolute w-2 h-2 bg-gold rounded-full opacity-0"
              style={{
                left: `${50 + (i % 3 - 1) * 20}%`,
                top: `${50 + Math.floor(i / 3) * 20}%`,
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div ref={contentRef} className="relative space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-medium text-white mb-2 group-hover:text-gold transition-colors duration-500">
              {product.name}
            </h3>
            <p className="text-sm text-white/60 font-light">{product.brand}</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-yellow-400 text-lg">⭐</span>
            <span className="text-sm text-white/80 font-medium">{product.rating}</span>
            <span className="text-xs text-white/50">({product.reviews})</span>
          </div>
        </div>

        <p className="text-sm text-white/70 line-clamp-2 leading-relaxed">{product.description}</p>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-3">
            <span className="text-xl font-bold text-gold">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-white/50 line-through">${product.originalPrice}</span>
            )}
          </div>
          <span className="text-xs text-white/60 bg-white/10 px-3 py-1 rounded-full font-light">{product.volume}</span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className="w-full bg-gold text-black py-4 rounded-xl font-medium hover:bg-gold-dark transition-all duration-500 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-3 transform hover:scale-105 hover:shadow-xl hover:shadow-gold/25"
        >
          <span className="text-lg">🛒</span>
          <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
        </button>
      </div>

      {/* Corner Accents */}
      <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
};