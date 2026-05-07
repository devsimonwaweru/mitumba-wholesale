export interface Category {
  id: string;
  name: string;
  slug: string;
  image_url?: string;
  created_at?: string;
}

export interface Product {
  id: string;
  name: string;
  category_id: string;
  price: number;
  retail_price?: number; // Added
  pieces: number;
  grade: string;
  description?: string;
  images: string[];
  in_stock: boolean;
  featured: boolean;
  created_at?: string;
  categories?: Category;
}

export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  location?: string;
  items: object;
  total_amount?: number;
  status: string;
  notes?: string;
  created_at?: string;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  message: string;
  status: string;
  created_at?: string;
}