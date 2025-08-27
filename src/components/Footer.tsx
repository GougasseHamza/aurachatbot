import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black/50 backdrop-blur-md border-t border-gold/20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-black font-bold">A</span>
              </div>
              <span className="text-2xl font-light text-white">ura</span>
            </div>
            <p className="text-white/60 text-sm">
              Premium decanted fragrances from the world's most prestigious brands.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-medium mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/60 hover:text-gold transition-colors duration-300">About Us</a></li>
              <li><a href="#" className="text-white/60 hover:text-gold transition-colors duration-300">Products</a></li>
              <li><a href="#" className="text-white/60 hover:text-gold transition-colors duration-300">Contact</a></li>
              <li><a href="#" className="text-white/60 hover:text-gold transition-colors duration-300">FAQ</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-medium mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/60 hover:text-gold transition-colors duration-300">Shipping Info</a></li>
              <li><a href="#" className="text-white/60 hover:text-gold transition-colors duration-300">Returns</a></li>
              <li><a href="#" className="text-white/60 hover:text-gold transition-colors duration-300">Privacy Policy</a></li>
              <li><a href="#" className="text-white/60 hover:text-gold transition-colors duration-300">Terms of Service</a></li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h3 className="text-white font-medium mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-gold hover:text-black transition-all duration-300">
                <span>📷</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-gold hover:text-black transition-all duration-300">
                <span>📘</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-gold hover:text-black transition-all duration-300">
                <span>🐦</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-gold hover:text-black transition-all duration-300">
                <span>📧</span>
              </a>
            </div>
            <p className="text-white/60 text-sm">
              Subscribe to our newsletter for exclusive offers and updates.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-white/40 text-sm">
            © 2024 Aura Parfums. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};