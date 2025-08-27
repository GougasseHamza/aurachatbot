import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { sendToN8N } from '../config/n8n';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Welcome to Aura Parfums. I'm here to help you discover your perfect fragrance. What type of scent are you looking for?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId] = useState('aura-chat-' + Date.now());

  const chatRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Sophisticated floating animation for chat button
    gsap.to(buttonRef.current, {
      y: -12,
      duration: 3,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    });

    // Elegant pulse animation for notification
    gsap.to('.luxury-pulse', {
      scale: 1.4,
      opacity: 0,
      duration: 2,
      ease: "power2.out",
      yoyo: true,
      repeat: -1
    });

    // Subtle rotation for button
    gsap.to('.button-rotate', {
      rotation: 5,
      duration: 4,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    });
  }, []);

  useEffect(() => {
    if (isOpen && chatRef.current) {
      gsap.fromTo(chatRef.current,
        { scale: 0.7, opacity: 0, y: 80, rotationY: -20, rotationX: 10 },
        { 
          scale: 1, 
          opacity: 1, 
          y: 0, 
          rotationY: 0, 
          rotationX: 0,
          duration: 0.8, 
          ease: "back.out(2)" 
        }
      );

      // Glow effect
      gsap.to(glowRef.current, {
        opacity: 1,
        scale: 1.05,
        duration: 1,
        ease: "power2.out"
      });
    } else if (glowRef.current) {
      gsap.to(glowRef.current, {
        opacity: 0,
        scale: 1,
        duration: 0.5,
        ease: "power2.out"
      });
    }
  }, [isOpen]);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages]);

  const getFallbackResponse = (message: string) => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('men') || lowerMessage.includes('male')) {
      return "Exquisite choice! I'd recommend exploring our Midnight Noir collection. It features sophisticated notes of bergamot, black pepper, and patchouli that would complement your style perfectly. 🌙";
    }
    
    if (lowerMessage.includes('women') || lowerMessage.includes('female') || lowerMessage.includes('rose')) {
      return "Magnificent taste! Our Rose Velvet collection offers elegant rose bouquets with hints of vanilla and musk. It's perfect for those who appreciate timeless beauty. 🌹";
    }
    
    if (lowerMessage.includes('fresh') || lowerMessage.includes('clean') || lowerMessage.includes('ocean')) {
      return "Outstanding selection! The Ocean Breeze collection features fresh aquatic notes with citrus and marine accords. It's ideal for those who love clean, invigorating scents. 🌊";
    }
    
    if (lowerMessage.includes('unisex') || lowerMessage.includes('neutral')) {
      return "Superb preference! Our unisex collection includes unique blends that transcend traditional boundaries. Each fragrance tells its own story. ✨";
    }
    
    if (lowerMessage.includes('pack') || lowerMessage.includes('collection') || lowerMessage.includes('gift')) {
      return "Brilliant choice! We have a curated Signature Collection pack that includes our most beloved fragrances. It's perfect for sampling multiple luxury scents. 🎁";
    }
    
    return "Thank you for your message! I'd be happy to help you find the perfect fragrance. Could you tell me more about your preferences?";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentMessage = inputValue;
    setInputValue('');
    setIsTyping(true);

    try {
      // Get bot response from n8n
      const botResponse = await sendToN8N(currentMessage, sessionId);
      
      console.log('n8n response received:', botResponse); // Debug log
      
      setTimeout(() => {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: botResponse,
          isBot: true,
          timestamp: new Date()
        };
        
        console.log('Adding bot message:', botMessage); // Debug log
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
      }, 1500);
    } catch (error) {
      console.error('Failed to get response from n8n:', error);
      
      // Use fallback response
      setTimeout(() => {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: getFallbackResponse(currentMessage),
          isBot: true,
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
      }, 1500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Luxury Chat Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <div className="relative">
          <div className="absolute inset-0 luxury-pulse bg-gold/30 rounded-full"></div>
          <button
            ref={buttonRef}
            onClick={() => setIsOpen(!isOpen)}
            className="button-rotate relative w-20 h-20 bg-gradient-to-br from-gold via-gold-dark to-gold text-black rounded-full shadow-2xl hover:shadow-gold/40 transition-all duration-500 transform hover:scale-110 group backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-black/10 rounded-full"></div>
            <span className="relative text-3xl group-hover:rotate-12 transition-transform duration-500">
              {isOpen ? '✕' : '💬'}
            </span>
          </button>
          
          {!isOpen && (
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full animate-pulse flex items-center justify-center shadow-lg">
              <span className="text-white text-xs font-bold">1</span>
            </div>
          )}
        </div>
      </div>

      {/* Luxury Chat Window */}
      {isOpen && (
        <div 
          ref={chatRef}
          className="fixed bottom-32 right-8 w-[420px] h-[600px] bg-gradient-to-br from-black/95 via-gray-900/95 to-black/95 backdrop-blur-xl border border-gold/30 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Glow Effect */}
          <div 
            ref={glowRef}
            className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-gold/5 opacity-0 blur-3xl"
          ></div>

          {/* Header */}
          <div className="bg-gradient-to-r from-gold via-gold-dark to-gold p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative flex items-center space-x-4">
              <div className="w-12 h-12 bg-black/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-black/20">
                <span className="text-2xl">🤖</span>
              </div>
              <div>
                <h3 className="text-black font-bold text-lg">Aura Assistant</h3>
                <p className="text-black/80 text-sm font-light">Premium Support</p>
              </div>
              <div className="ml-auto flex space-x-1">
                <div className="w-2 h-2 bg-black/60 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-black/60 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-black/60 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div 
            ref={messagesRef}
            className="flex-1 p-6 space-y-6 overflow-y-auto scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-xs px-6 py-4 rounded-2xl ${
                    message.isBot
                      ? 'bg-white/10 text-white border border-white/20 backdrop-blur-sm'
                      : 'bg-gradient-to-r from-gold to-gold-dark text-black font-medium'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className={`text-xs mt-2 opacity-70 ${
                    message.isBot ? 'text-white/50' : 'text-black/70'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 backdrop-blur-sm">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-6 border-t border-white/10 bg-black/20 backdrop-blur-sm">
            <div className="flex space-x-4">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about our fragrances..."
                className="flex-1 bg-white/10 text-white placeholder-white/60 px-6 py-3 rounded-2xl border border-white/20 focus:border-gold focus:outline-none backdrop-blur-sm transition-all duration-500 focus:shadow-lg focus:shadow-gold/20"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="w-14 h-14 bg-gradient-to-r from-gold to-gold-dark text-black rounded-2xl hover:from-gold-dark hover:to-gold transition-all duration-500 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 hover:shadow-lg hover:shadow-gold/30"
              >
                <span className="text-xl">📤</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};