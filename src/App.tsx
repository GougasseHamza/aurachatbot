import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { FeaturedProducts } from './components/FeaturedProducts';
import { PacksSection } from './components/PacksSection';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Cart } from './components/Cart';
import { Chatbot } from './components/Chatbot';
import { products, packs } from './data/products';
import { Product, CartItem } from './types';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  console.log('App component rendering...');
  
  const [currentPage, setCurrentPage] = useState('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const productsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    console.log('App useEffect running...');
    try {
      // Smooth scrolling setup
      gsap.registerPlugin(ScrollTrigger);
      
      // Page transition animation
      gsap.fromTo('body', 
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out' }
      );
    } catch (error) {
      console.error('Error in App useEffect:', error);
    }
  }, []);

  const handleAddToCart = (product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { product, quantity: 1 }];
    });

    // Success animation
    gsap.fromTo('.cart-success-notification', 
      { scale: 0, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 0.3, 
        ease: 'back.out(1.7)',
        onComplete: () => {
          gsap.to('.cart-success-notification', {
            opacity: 0,
            delay: 2,
            duration: 0.5
          });
        }
      }
    );
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prevItems => prevItems.filter(item => item.product.id !== productId));
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.product.id === productId
            ? { ...item, quantity }
            : item
        )
      );
    }
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.product.id !== productId));
  };

  const handleScrollToProducts = () => {
    if (productsRef.current) {
      productsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    
    // Smooth page transition
    gsap.to('.page-content', {
      opacity: 0,
      duration: 0.2,
      onComplete: () => {
        gsap.to('.page-content', {
          opacity: 1,
          duration: 0.3
        });
      }
    });
  };

  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const renderPage = () => {
    console.log('Rendering page:', currentPage);
    
    // Handle product subcategories
    if (currentPage.startsWith('products/')) {
      return (
        <div className="pt-24">
          <ProductGrid onAddToCart={handleAddToCart} />
        </div>
      );
    }
    
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onScrollToProducts={handleScrollToProducts} />
            <div ref={productsRef}>
              <FeaturedProducts onAddToCart={handleAddToCart} />
            </div>
            <PacksSection packs={packs} />
          </>
        );
      case 'products':
        return (
          <div className="pt-24">
            <ProductGrid onAddToCart={handleAddToCart} />
          </div>
        );
      case 'packs':
        return (
          <div className="pt-24">
            <PacksSection packs={packs} />
          </div>
        );
      case 'about':
        return (
          <div className="pt-24">
            <About />
          </div>
        );
      case 'contact':
        return (
          <div className="pt-24">
            <Contact />
          </div>
        );
      default:
        return null;
    }
  };

  console.log('About to return JSX...');
  
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header 
        cartItemsCount={cartItemsCount}
        onCartClick={() => setIsCartOpen(true)}
        onSearchChange={() => {}}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />
      
      <main className="page-content">
        {renderPage()}
      </main>
      
      <Footer />
      
      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      <Chatbot />

      {/* Success Notification */}
      <div className="cart-success-notification fixed top-24 right-6 z-40 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg opacity-0">
        Added to cart successfully!
      </div>

      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gold/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
    </div>
  );
}

export default App;