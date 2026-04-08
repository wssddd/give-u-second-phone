export interface Product {
  id: string;
  name: string;
  brand: 'Apple' | 'Samsung' | 'Google' | 'OnePlus' | 'Xiaomi';
  model: string;
  price: number;
  originalPrice: number;
  condition: 'Like New' | 'Excellent' | 'Good' | 'Fair';
  storage: string;
  color: string;
  image: string;
  images: string[];
  description: string;
  features: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  releaseYear: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
