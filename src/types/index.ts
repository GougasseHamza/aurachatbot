export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  category: 'men' | 'women' | 'unisex' | 'niche' | 'pack';
  season?: 'spring' | 'summer' | 'autumn' | 'winter' | 'all';
  notes?: string[];
  volume: string;
  inStock: boolean;
  rating: number;
  reviews: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Pack {
  id: string;
  name: string;
  products: Product[];
  price: number;
  originalPrice: number;
  image: string;
  description: string;
}