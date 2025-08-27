import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-light text-white mb-8">
            About <span className="text-gold">Aura</span>
          </h1>
          <p className="text-xl text-white/80 leading-relaxed">
            We're passionate about bringing luxury fragrances to everyone. 
            Our carefully curated collection features the world's most prestigious brands, 
            decanted into accessible sizes for fragrance enthusiasts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center p-6 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-medium text-white mb-2">Premium Quality</h3>
            <p className="text-white/60">Authentic fragrances from luxury brands</p>
          </div>
          
          <div className="text-center p-6 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-4xl mb-4">❤️</div>
            <h3 className="text-xl font-medium text-white mb-2">Customer First</h3>
            <p className="text-white/60">Exceptional service and support</p>
          </div>
          
          <div className="text-center p-6 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-xl font-medium text-white mb-2">Secure Shopping</h3>
            <p className="text-white/60">Safe and protected transactions</p>
          </div>
          
          <div className="text-center p-6 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-medium text-white mb-2">Fast Delivery</h3>
            <p className="text-white/60">Quick and reliable shipping</p>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-light text-white mb-8">Our Story</h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto leading-relaxed">
            Founded with a vision to make luxury fragrances accessible to everyone, 
            Aura Parfums has been serving fragrance enthusiasts since 2020. 
            We believe that everyone deserves to experience the artistry and craftsmanship 
            of the world's finest perfumers.
          </p>
        </div>
      </div>
    </div>
  );
};