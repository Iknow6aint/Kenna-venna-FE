export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  description: string;
  longDescription: string;
  images: string[];
  sizes: string[];
  colors: string[];
  badge?: "New" | "Sale" | "Bestseller";
  inStock: boolean;
  rating: number;
  reviewCount: number;
  material: string;
  careInstructions: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}
