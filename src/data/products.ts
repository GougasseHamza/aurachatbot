import { Product, Pack } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Midnight Noir',
    brand: 'Tom Ford',
    price: 89,
    originalPrice: 120,
    image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'A mysterious and captivating fragrance with notes of bergamot, black pepper, and patchouli.',
    category: 'men',
    season: 'winter',
    notes: ['bergamot', 'black pepper', 'patchouli'],
    volume: '50ml',
    inStock: true,
    rating: 4.8,
    reviews: 156
  },
  {
    id: '2',
    name: 'Rose Velvet',
    brand: 'Chanel',
    price: 95,
    image: 'https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'An elegant rose bouquet with hints of vanilla and musk.',
    category: 'women',
    season: 'spring',
    notes: ['rose', 'vanilla', 'musk'],
    volume: '50ml',
    inStock: true,
    rating: 4.9,
    reviews: 203
  },
  {
    id: '3',
    name: 'Ocean Breeze',
    brand: 'Dior',
    price: 78,
    image: 'https://images.pexels.com/photos/1961795/pexels-photo-1961795.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Fresh aquatic notes with citrus and marine accords.',
    category: 'unisex',
    season: 'summer',
    notes: ['citrus', 'aquatic', 'marine'],
    volume: '75ml',
    inStock: true,
    rating: 4.6,
    reviews: 89
  },
  {
    id: '4',
    name: 'Golden Amber',
    brand: 'Versace',
    price: 105,
    originalPrice: 140,
    image: 'https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Warm amber with spices and exotic woods.',
    category: 'women',
    season: 'winter',
    notes: ['amber', 'spices', 'woods'],
    volume: '50ml',
    inStock: false,
    rating: 4.7,
    reviews: 124
  },
  {
    id: '5',
    name: 'Leather & Wood',
    brand: 'Hugo Boss',
    price: 85,
    image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Sophisticated blend of leather, cedar, and tobacco.',
    category: 'men',
    season: 'autumn',
    notes: ['leather', 'cedar', 'tobacco'],
    volume: '100ml',
    inStock: true,
    rating: 4.5,
    reviews: 67
  },
  {
    id: '6',
    name: 'Vanilla Dreams',
    brand: 'Yves Saint Laurent',
    price: 92,
    image: 'https://images.pexels.com/photos/1961795/pexels-photo-1961795.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Sweet vanilla with hints of caramel and white flowers.',
    category: 'women',
    season: 'spring',
    notes: ['vanilla', 'caramel', 'white flowers'],
    volume: '50ml',
    inStock: true,
    rating: 4.8,
    reviews: 178
  },
  {
    id: '7',
    name: 'Mystic Oud',
    brand: 'Maison Francis Kurkdjian',
    price: 280,
    image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Rare oud wood with rose and saffron.',
    category: 'niche',
    season: 'winter',
    notes: ['oud', 'rose', 'saffron'],
    volume: '70ml',
    inStock: true,
    rating: 4.9,
    reviews: 45
  },
  {
    id: '8',
    name: 'Citrus Splash',
    brand: 'Acqua di Parma',
    price: 125,
    image: 'https://images.pexels.com/photos/1961795/pexels-photo-1961795.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Bright citrus with Mediterranean herbs.',
    category: 'unisex',
    season: 'summer',
    notes: ['citrus', 'herbs', 'bergamot'],
    volume: '100ml',
    inStock: true,
    rating: 4.7,
    reviews: 92
  },
  {
    id: '9',
    name: 'Velvet Orchid',
    brand: 'Tom Ford',
    price: 165,
    image: 'https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Luxurious orchid with vanilla and woods.',
    category: 'women',
    season: 'autumn',
    notes: ['orchid', 'vanilla', 'woods'],
    volume: '50ml',
    inStock: true,
    rating: 4.8,
    reviews: 134
  },
  {
    id: '10',
    name: 'Tobacco Vanille',
    brand: 'Tom Ford',
    price: 185,
    image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Tobacco leaf with vanilla and spices.',
    category: 'niche',
    season: 'winter',
    notes: ['tobacco', 'vanilla', 'spices'],
    volume: '50ml',
    inStock: true,
    rating: 4.9,
    reviews: 89
  },
  {
    id: '11',
    name: 'Light Blue',
    brand: 'Dolce & Gabbana',
    price: 75,
    image: 'https://images.pexels.com/photos/1961795/pexels-photo-1961795.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Fresh Mediterranean breeze with citrus.',
    category: 'women',
    season: 'summer',
    notes: ['citrus', 'aquatic', 'white flowers'],
    volume: '100ml',
    inStock: true,
    rating: 4.6,
    reviews: 156
  },
  {
    id: '12',
    name: 'Bleu de Chanel',
    brand: 'Chanel',
    price: 135,
    image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Woody aromatic with citrus and spices.',
    category: 'men',
    season: 'all',
    notes: ['citrus', 'woods', 'spices'],
    volume: '100ml',
    inStock: true,
    rating: 4.8,
    reviews: 203
  }
];

export const packs: Pack[] = [
  {
    id: 'pack1',
    name: 'Signature Collection',
    products: [products[0], products[1], products[2]],
    price: 199,
    originalPrice: 262,
    image: 'https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Three of our most popular fragrances in a luxury gift set.'
  },
  {
    id: 'pack2',
    name: 'Evening Elegance',
    products: [products[1], products[3]],
    price: 159,
    originalPrice: 200,
    image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Perfect for special occasions and romantic evenings.'
  }
];

// Filter options
export const filterOptions = {
  categories: ['all', 'men', 'women', 'unisex', 'niche'],
  seasons: ['all', 'spring', 'summer', 'autumn', 'winter'],
  notes: ['bergamot', 'rose', 'vanilla', 'citrus', 'amber', 'leather', 'oud', 'tobacco', 'orchid', 'aquatic', 'woods', 'spices', 'musk', 'white flowers', 'caramel', 'saffron', 'herbs'],
  priceRanges: [
    { label: 'All Prices', min: 0, max: 1000 },
    { label: 'Under $50', min: 0, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: '$100 - $200', min: 100, max: 200 },
    { label: 'Over $200', min: 200, max: 1000 }
  ]
};