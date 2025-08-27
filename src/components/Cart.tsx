import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
}

export const Cart: React.FC<CartProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemoveItem 
}) => {
  const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Cart Panel */}
      <div className="relative w-full max-w-md h-full bg-black/95 backdrop-blur-md border-l border-gold/20 transform transition-transform duration-300 ease-out">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-xl font-medium text-white">Shopping Cart</h2>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-gold hover:text-black transition-all duration-300 flex items-center justify-center"
            >
              <span>✕</span>
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <span className="text-6xl mb-4 block">🛒</span>
                <p className="text-white/60">Your cart is empty</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-medium">{item.product.name}</h3>
                    <p className="text-white/60 text-sm">{item.product.brand}</p>
                    <p className="text-gold font-medium">${item.product.price}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-gold hover:text-black transition-all duration-300 flex items-center justify-center"
                    >
                      <span>−</span>
                    </button>
                    <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-gold hover:text-black transition-all duration-300 flex items-center justify-center"
                    >
                      <span>+</span>
                    </button>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 flex items-center justify-center"
                  >
                    <span>🗑️</span>
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t border-white/10 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-white font-medium">Total:</span>
                <span className="text-gold text-xl font-bold">${total.toFixed(2)}</span>
              </div>
              <button className="w-full bg-gold text-black py-3 rounded-xl font-medium hover:bg-white transition-all duration-300">
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};