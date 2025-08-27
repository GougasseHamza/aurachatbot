import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
  onSearchChange: (query: string) => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  cartItemsCount, 
  onCartClick, 
  onSearchChange,
  currentPage,
  onNavigate 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Sophisticated header entrance animation
    const tl = gsap.timeline();
    
    tl.fromTo(headerRef.current,
      { y: -100, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }
    )
    .fromTo(logoRef.current,
      { x: -50, opacity: 0, rotationY: -90 },
      { x: 0, opacity: 1, rotationY: 0, duration: 0.8, ease: 'back.out(2)' },
      '-=0.8'
    )
    .fromTo('.nav-item',
      { y: -20, opacity: 0, scale: 0.8 },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
      '-=0.4'
    )
    .fromTo(searchRef.current,
      { x: 50, opacity: 0, scale: 0.8 },
      { x: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' },
      '-=0.6'
    )
    .fromTo('.action-btn',
      { y: -15, opacity: 0, scale: 0.7 },
      { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.7)' },
      '-=0.4'
    );

    // Floating animation for logo
    gsap.to(logoRef.current, {
      y: -3,
      duration: 3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });

    // Subtle pulse for active nav item
    if (currentPage !== 'home') {
      gsap.to(`[data-page="${currentPage}"]`, {
        scale: 1.05,
        duration: 2,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: -1
      });
    }
  }, [currentPage]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearchChange(query);
  };

  const navItems = [
    { name: 'Home', key: 'home' },
    { name: 'Products', key: 'products' },
    { name: 'Packs', key: 'packs' },
    { name: 'About', key: 'about' },
    { name: 'Contact', key: 'contact' }
  ];

  return (
    <header 
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-b border-gold/30 shadow-2xl shadow-black/50"
    >
      <div className="container mx-auto px-8 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            ref={logoRef}
            className="flex items-center space-x-4 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-white to-gray-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-2xl group-hover:shadow-gold/20">
                <span className="text-black font-bold text-xl">A</span>
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-light text-white tracking-widest group-hover:text-gold transition-colors duration-500">AURA</span>
              <div className="w-0 h-px bg-gradient-to-r from-gold to-transparent group-hover:w-full transition-all duration-700"></div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav ref={navRef} className="hidden lg:flex items-center space-x-12">
            {navItems.map((item) => (
              <div key={item.key} className="relative group">
                <button
                  data-page={item.key}
                  onClick={() => onNavigate(item.key)}
                  className={`nav-item relative text-sm font-light tracking-widest transition-all duration-500 hover:text-gold ${
                    currentPage === item.key ? 'text-gold' : 'text-white/90'
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  {currentPage === item.key && (
                    <div className="absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"></div>
                  )}
                  <div className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-500"></div>
                  <div className="absolute -inset-2 bg-gold/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                
                {/* Products Dropdown */}
                {item.key === 'products' && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-black/95 backdrop-blur-xl border border-gold/20 rounded-lg shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top scale-95 group-hover:scale-100 z-50">
                    <div className="py-2">
                      {[
                        { name: 'All Products', key: 'products' },
                        { name: 'Men', key: 'products/men' },
                        { name: 'Women', key: 'products/women' },
                        { name: 'Niche', key: 'products/niche' },
                        { name: 'Summer', key: 'products/summer' },
                        { name: 'Winter', key: 'products/winter' }
                      ].map((subItem) => (
                        <button
                          key={subItem.key}
                          onClick={() => onNavigate(subItem.key)}
                          className="w-full text-left px-4 py-3 text-sm text-white/80 hover:text-gold hover:bg-gold/10 transition-all duration-300 flex items-center justify-between group"
                        >
                          <span>{subItem.name}</span>
                          <span className="text-gold/60 group-hover:text-gold transition-colors duration-300">→</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Search Bar */}
          <div ref={searchRef} className="hidden md:flex items-center relative">
            <div className={`relative transition-all duration-500 ${isSearchFocused ? 'w-80' : 'w-64'}`}>
              <input
                type="text"
                placeholder="Search fragrances..."
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="w-full bg-white/5 text-white placeholder-white/40 px-5 py-2.5 pl-11 rounded-full border border-white/10 focus:border-gold/40 focus:outline-none transition-all duration-300 backdrop-blur-sm focus:bg-white/8"
              />
              <span className="absolute left-4 top-2.5 text-white/40 text-sm">🔍</span>
            </div>
          </div>

          {/* Right Side Actions */}
          <div ref={actionsRef} className="flex items-center space-x-6">
            <button className="action-btn relative flex items-center justify-center w-12 h-12 rounded-full bg-white/8 text-white hover:bg-gold hover:text-black transition-all duration-500 group backdrop-blur-sm border border-white/10 hover:border-gold/30">
              <span className="text-lg group-hover:scale-110 transition-transform duration-300">👤</span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
            
            <button 
              onClick={onCartClick}
              className="action-btn relative flex items-center justify-center w-12 h-12 rounded-full bg-white/8 text-white hover:bg-gold hover:text-black transition-all duration-500 group backdrop-blur-sm border border-white/10 hover:border-gold/30"
            >
              <span className="text-lg group-hover:scale-110 transition-transform duration-300">🛍️</span>
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-gold to-yellow-400 text-black text-xs rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                  {cartItemsCount}
                </span>
              )}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="action-btn lg:hidden flex items-center justify-center w-12 h-12 rounded-full bg-white/8 text-white hover:bg-gold hover:text-black transition-all duration-500 group backdrop-blur-sm border border-white/10 hover:border-gold/30"
            >
              <span className="text-lg group-hover:scale-110 transition-transform duration-300">{isMenuOpen ? '✕' : '☰'}</span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-6 pb-6 border-t border-white/20">
            <nav className="flex flex-col space-y-6 mt-6">
              {navItems.map((item, index) => (
                <button
                  key={item.key}
                  onClick={() => {
                    onNavigate(item.key);
                    setIsMenuOpen(false);
                  }}
                  className={`text-left text-lg font-light tracking-wide transition-all duration-500 hover:text-gold hover:translate-x-2 ${
                    currentPage === item.key ? 'text-gold' : 'text-white/90'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item.name}
                </button>
              ))}
            </nav>
            
            {/* Mobile Search */}
            <div className="mt-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search fragrances..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full bg-white/8 text-white placeholder-white/50 px-6 py-3 pl-12 rounded-full border border-white/15 focus:border-gold/60 focus:outline-none transition-all duration-500 backdrop-blur-sm"
                />
                <span className="absolute left-4 top-3 text-white/60 text-lg">🔍</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};