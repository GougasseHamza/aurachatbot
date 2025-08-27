import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface HeroProps {
  onScrollToProducts: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToProducts }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const brandsRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const featuredBrands = [
    { name: 'Tom Ford', logo: 'TF' },
    { name: 'Chanel', logo: 'CH' },
    { name: 'Dior', logo: 'DI' },
    { name: 'Versace', logo: 'VE' },
    { name: 'Hugo Boss', logo: 'HB' },
    { name: 'Yves Saint Laurent', logo: 'YSL' },
    { name: 'Gucci', logo: 'GU' },
    { name: 'Prada', logo: 'PR' },
    { name: 'Balenciaga', logo: 'BA' },
    { name: 'Hermès', logo: 'HE' },
    { name: 'Louis Vuitton', logo: 'LV' },
    { name: 'Bottega Veneta', logo: 'BV' },
  ];

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });
    
    // Animate title with sophisticated split text effect
    const titleText = titleRef.current?.textContent || '';
    titleRef.current!.innerHTML = titleText.split('').map(char => 
      char === ' ' ? ' ' : `<span class="title-char">${char}</span>`
    ).join('');
    
    // Enhanced entrance animations
    tl.fromTo(contentRef.current,
      { y: 100, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: 'power3.out' }
    )
    .fromTo('.title-char',
      { y: 200, opacity: 0, rotationX: -90, scale: 0, skewY: 10 },
      { 
        y: 0, 
        opacity: 1, 
        rotationX: 0, 
        scale: 1,
        skewY: 0,
        duration: 1.5, 
        stagger: 0.04, 
        ease: 'back.out(2.5)' 
      },
      '-=1'
    )
    .fromTo(subtitleRef.current,
      { y: 100, opacity: 0, scale: 0.8, blur: 15, rotationX: -15 },
      { y: 0, opacity: 1, scale: 1, blur: 0, rotationX: 0, duration: 1.8, ease: 'power3.out' },
      '-=1.2'
    )
    .fromTo('.brands-section',
      { y: 80, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
      '-=1'
    )
    .fromTo('.brand-item',
      { y: 60, opacity: 0, scale: 0.7, rotationY: -45 },
      { y: 0, opacity: 1, scale: 1, rotationY: 0, duration: 1, stagger: 0.08, ease: 'back.out(1.7)' },
      '-=0.8'
    )
    .fromTo(buttonRef.current,
      { y: 80, opacity: 0, scale: 0.3, rotationY: 180, rotationZ: 15 },
      { y: 0, opacity: 1, scale: 1, rotationY: 0, rotationZ: 0, duration: 1.2, ease: 'back.out(2.5)' },
      '-=0.6'
    )
    .fromTo('.scroll-indicator',
      { y: 50, opacity: 0, scale: 0.5 },
      { y: 0, opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.7)' },
      '-=0.4'
    );

    // Simplified floating particles - much fewer and simpler
    gsap.to('.luxury-particle', {
      y: -10,
      duration: 4,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
      stagger: 1
    });

    // Simplified morphing shapes - static with minimal movement
    gsap.to('.elegant-shape', {
      scale: 1.05,
      duration: 8,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
      stagger: 2
    });

    // Simple luxury lines - no wave effect
    gsap.fromTo('.luxury-line',
      { scaleX: 0, opacity: 0 },
      { 
        scaleX: 1, 
        opacity: 1, 
        duration: 1.5, 
        ease: 'power2.out',
        stagger: 0.5,
        delay: 1
      }
    );

    // Simple floating scroll indicator
    gsap.to('.scroll-indicator', {
      y: 10,
      duration: 3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });

    // Simple background pulse
    gsap.to('.bg-pulse', {
      scale: 1.05,
      opacity: 0.2,
      duration: 6,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });

    // Rolling brands with enhanced animation
    gsap.to('.brands-container', {
      x: '-50%',
      duration: 15,
      ease: 'none',
      repeat: -1
    });

    // Simplified brand hover effects - CSS only
    gsap.utils.toArray('.brand-item').forEach((brand: any) => {
      brand.addEventListener('mouseenter', () => {
        gsap.to(brand, {
          scale: 1.05,
          duration: 0.2,
          ease: 'power2.out'
        });
      });
      
      brand.addEventListener('mouseleave', () => {
        gsap.to(brand, {
          scale: 1,
          duration: 0.2,
          ease: 'power2.out'
        });
      });
    });

    // Corner accents animation
    gsap.fromTo('.corner-accent',
      { scale: 0, opacity: 0, rotation: -45 },
      { scale: 1, opacity: 1, rotation: 0, duration: 1.5, stagger: 0.2, ease: 'back.out(2)' }
    );

    // Floating geometric shapes
    gsap.to('.floating-shape', {
      y: 'random(-30, 30)',
      x: 'random(-20, 20)',
      rotation: 'random(-180, 180)',
      duration: 'random(8, 12)',
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
      stagger: 0.4
    });

  }, []);

  return (
    <div ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Luxurious Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/60 to-black">
        {/* Enhanced Elegant Morphing Shapes */}
        <div className="elegant-shape absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-gold/15 to-gold/8 rounded-full blur-3xl"></div>
        <div className="elegant-shape absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-gold/12 to-transparent rounded-full blur-3xl"></div>
        <div className="elegant-shape absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-gold/10 to-transparent rounded-full blur-3xl"></div>
        
        {/* Enhanced Background Pulse */}
        <div className="bg-pulse absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gold/5 rounded-full blur-3xl"></div>
        
        {/* Enhanced Luxury Particles */}
        <div ref={particlesRef} className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="luxury-particle absolute w-1 h-1 bg-gold/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>

        {/* Floating Geometric Shapes */}
        <div className="floating-shape absolute top-1/3 right-1/4 w-3 h-3 border border-gold/20 rotate-45"></div>
        <div className="floating-shape absolute bottom-1/4 left-1/3 w-4 h-4 border border-gold/15 rounded-full"></div>
        <div className="floating-shape absolute top-2/3 left-1/5 w-3 h-3 bg-gold/20 rotate-45"></div>
        <div className="floating-shape absolute bottom-1/3 right-1/5 w-5 h-5 border border-gold/25"></div>
      </div>

      {/* Enhanced Animated Luxury Lines */}
      <div ref={linesRef} className="absolute inset-0 pointer-events-none">
        <div className="luxury-line absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent origin-left"></div>
        <div className="luxury-line absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent origin-left"></div>
        <div className="luxury-line absolute left-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-gold/40 to-transparent origin-top"></div>
        <div className="luxury-line absolute right-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-gold/30 to-transparent origin-top"></div>
      </div>

      {/* Main Content */}
      <div ref={contentRef} className="container mx-auto px-8 text-center relative z-10 pt-32">
        <h1 ref={titleRef} className="text-3xl md:text-5xl font-extralight text-white mb-10 tracking-[0.2em] perspective-1000">
          Discover Your
          <span className="block text-gold font-light mt-4 tracking-[0.15em]">Signature Scent</span>
        </h1>
        
        <p ref={subtitleRef} className="text-lg md:text-xl text-white/70 mb-20 max-w-4xl mx-auto font-light leading-relaxed tracking-wide">
          Premium decanted fragrances from the world's most prestigious brands. 
          <span className="block mt-2">Experience luxury without limits.</span>
        </p>

        {/* Enhanced Rolling Featured Brands */}
        <div className="brands-section mb-24 overflow-hidden">
          <div className="text-center mb-16">
            <h2 className="text-2xl font-extralight text-white/80 mb-8 tracking-[0.3em] uppercase">Featured Brands</h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent mx-auto"></div>
          </div>
          
          <div className="relative">
            <div 
              ref={brandsRef}
              className="brands-container flex items-center space-x-20 whitespace-nowrap"
              style={{ width: 'max-content' }}
            >
              {/* First set of brands */}
              {featuredBrands.map((brand, index) => (
                <div
                  key={`first-${index}`}
                  className="brand-item flex flex-col items-center space-y-6 group cursor-pointer"
                >
                  <div className="brand-logo w-20 h-20 bg-gradient-to-br from-gold/25 to-gold/15 rounded-full flex items-center justify-center border border-gold/40 backdrop-blur-sm group-hover:border-gold/80 transition-all duration-500 shadow-lg group-hover:shadow-2xl group-hover:shadow-gold/30">
                    <span className="text-gold font-black text-2xl">{brand.logo}</span>
                  </div>
                  <span className="text-white/70 text-base font-semibold group-hover:text-gold transition-colors duration-500 tracking-wide">
                    {brand.name}
                  </span>
                </div>
              ))}
              
              {/* Duplicate set for seamless loop */}
              {featuredBrands.map((brand, index) => (
                <div
                  key={`second-${index}`}
                  className="brand-item flex flex-col items-center space-y-6 group cursor-pointer"
                >
                  <div className="brand-logo w-20 h-20 bg-gradient-to-br from-gold/25 to-gold/15 rounded-full flex items-center justify-center border border-gold/40 backdrop-blur-sm group-hover:border-gold/80 transition-all duration-500 shadow-lg group-hover:shadow-2xl group-hover:shadow-gold/30">
                    <span className="text-gold font-black text-2xl">{brand.logo}</span>
                  </div>
                  <span className="text-white/70 text-base font-semibold group-hover:text-gold transition-colors duration-500 tracking-wide">
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button 
          ref={buttonRef}
          onClick={onScrollToProducts}
          className="group relative bg-gradient-to-r from-gold to-yellow-500 text-black px-20 py-6 rounded-full text-xl font-bold hover:shadow-2xl hover:shadow-gold/40 transition-all duration-700 transform hover:scale-110 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <span className="relative flex items-center">
            Explore Collection
            <span className="ml-4 inline-block group-hover:translate-x-4 group-hover:rotate-12 transition-all duration-500 text-2xl">→</span>
          </span>
        </button>

        {/* Enhanced Luxury Scroll Indicator */}
        <div className="scroll-indicator absolute bottom-20 left-1/2 transform -translate-x-1/2 cursor-pointer" onClick={onScrollToProducts}>
          <div className="flex flex-col items-center text-gold/70 hover:text-gold transition-colors duration-500">
            <span className="text-sm mb-6 font-light tracking-widest">SCROLL TO EXPLORE</span>
            <div className="w-8 h-16 border-2 border-gold/50 rounded-full flex justify-center relative group-hover:border-gold transition-colors duration-500">
              <div className="w-2 h-6 bg-gold/80 rounded-full mt-2 animate-bounce"></div>
              <div className="absolute inset-0 border border-gold/30 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black to-transparent"></div>
      
      {/* Enhanced Corner Accents */}
      <div className="corner-accent absolute top-12 left-12 w-20 h-20 border-l-2 border-t-2 border-gold/40"></div>
      <div className="corner-accent absolute top-12 right-12 w-20 h-20 border-r-2 border-t-2 border-gold/40"></div>
      <div className="corner-accent absolute bottom-12 left-12 w-20 h-20 border-l-2 border-b-2 border-gold/40"></div>
      <div className="corner-accent absolute bottom-12 right-12 w-20 h-20 border-r-2 border-b-2 border-gold/40"></div>
    </div>
  );
};