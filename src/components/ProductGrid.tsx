import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { products, filterOptions } from '../data/products';

interface ProductGridProps {
  onAddToCart: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ onAddToCart }) => {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSeason, setSelectedSeason] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [selectedNotes, setSelectedNotes] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const gridRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);

  // Get current path for auto-filtering
  const getCurrentPath = () => {
    const path = window.location.pathname;
    if (path.includes('/products/men')) return 'men';
    if (path.includes('/products/women')) return 'women';
    if (path.includes('/products/niche')) return 'niche';
    if (path.includes('/products/summer')) return 'summer';
    if (path.includes('/products/winter')) return 'winter';
    return 'all';
  };

  useEffect(() => {
    // Set initial category based on URL
    const pathCategory = getCurrentPath();
    if (pathCategory !== 'all') {
      setSelectedCategory(pathCategory);
    }

    // No entrance animations - products appear instantly
  }, []);

  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by season
    if (selectedSeason !== 'all') {
      filtered = filtered.filter(product => product.season === selectedSeason);
    }

    // Filter by price range
    if (selectedPriceRange > 0) {
      const range = filterOptions.priceRanges[selectedPriceRange];
      filtered = filtered.filter(product => product.price >= range.min && product.price <= range.max);
    }

    // Filter by notes
    if (selectedNotes.length > 0) {
      filtered = filtered.filter(product => 
        product.notes && selectedNotes.some(note => product.notes!.includes(note))
      );
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredProducts(filtered);

    // No animation on filter changes - instant results
  }, [selectedCategory, selectedSeason, selectedPriceRange, selectedNotes, searchQuery, sortBy]);

  const handleNoteToggle = (note: string) => {
    setSelectedNotes(prev => 
      prev.includes(note) 
        ? prev.filter(n => n !== note)
        : [...prev, note]
    );
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedSeason('all');
    setSelectedPriceRange(0);
    setSelectedNotes([]);
    setSearchQuery('');
    setSortBy('name');
  };

  // Get page title based on current filter
  const getPageTitle = () => {
    if (selectedCategory !== 'all') {
      return `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Fragrances`;
    }
    if (selectedSeason !== 'all') {
      return `${selectedSeason.charAt(0).toUpperCase() + selectedSeason.slice(1)} Fragrances`;
    }
    return 'All Fragrances';
  };

  return (
    <div className="container mx-auto px-6 py-12">
      {/* Page Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-light text-white mb-4">{getPageTitle()}</h1>
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto"></div>
      </div>

      {/* Search and Filters */}
      <div ref={filtersRef} className="mb-12">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="max-w-md mx-auto relative">
            <input
              type="text"
              placeholder="Search fragrances..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 text-white placeholder-white/40 px-5 py-3 pl-12 rounded-full border border-white/10 focus:border-gold/40 focus:outline-none transition-all duration-300 backdrop-blur-sm"
            />
            <span className="absolute left-4 top-3.5 text-white/40">🔍</span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filterOptions.categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gold text-black shadow-lg'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Advanced Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Season Filter */}
          <div>
            <label className="block text-white/80 text-sm font-medium mb-3">Season</label>
            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="w-full bg-white/5 text-white border border-white/10 rounded-lg px-4 py-2 focus:border-gold/40 focus:outline-none transition-all duration-300"
            >
              {filterOptions.seasons.map((season) => (
                <option key={season} value={season}>
                  {season.charAt(0).toUpperCase() + season.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range Filter */}
          <div>
            <label className="block text-white/80 text-sm font-medium mb-3">Price Range</label>
            <select
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(Number(e.target.value))}
              className="w-full bg-white/5 text-white border border-white/10 rounded-lg px-4 py-2 focus:border-gold/40 focus:outline-none transition-all duration-300"
            >
              {filterOptions.priceRanges.map((range, index) => (
                <option key={index} value={index}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-white/80 text-sm font-medium mb-3">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-white/5 text-white border border-white/10 rounded-lg px-4 py-2 focus:border-gold/40 focus:outline-none transition-all duration-300"
            >
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>

          {/* Clear Filters */}
          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="w-full px-4 py-2 bg-white/5 text-white/70 border border-white/10 rounded-lg hover:bg-white/10 hover:text-white transition-all duration-300"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Notes Filter */}
        <div>
          <label className="block text-white/80 text-sm font-medium mb-3">Fragrance Notes</label>
          <div className="flex flex-wrap gap-2">
            {filterOptions.notes.map((note) => (
              <button
                key={note}
                onClick={() => handleNoteToggle(note)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                  selectedNotes.includes(note)
                    ? 'bg-gold/20 text-gold border border-gold/40'
                    : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {note.charAt(0).toUpperCase() + note.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-8 text-center">
        <p className="text-white/60">
          Showing {filteredProducts.length} of {products.length} products
        </p>
      </div>

      {/* Products Grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {/* No Results */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-white/60 text-lg mb-4">No products found matching your criteria</p>
          <button
            onClick={clearFilters}
            className="px-6 py-3 bg-gold text-black rounded-full font-medium hover:bg-gold/90 transition-all duration-300"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};