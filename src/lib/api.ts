import { supabase } from './supabase';
import type { Product, Category } from '../types';

// --- CATEGORIES ---
export const getCategories = async (): Promise<Category[]> => {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name', { ascending: true });

  if (error) {
    console.error('Error fetching categories:', error.message);
    return [];
  }
  return data || [];
};

// --- PRODUCTS ---

// Public: Get ONLY Published (In Stock) Products
export const getProducts = async (): Promise<Product[]> => {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(name)')
    .eq('in_stock', true) // FILTER: Only show published products
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error.message);
    return [];
  }
  return data || [];
};

// Public: Get ONLY Published Featured Products
export const getFeaturedProducts = async (): Promise<Product[]> => {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(name)')
    .eq('featured', true)
    .eq('in_stock', true) // FILTER: Only show published products
    .limit(6);

  if (error) {
    console.error('Error fetching featured products:', error.message);
    return [];
  }
  return data || [];
};

// Public: Get Single Product (Only if Published)
export const getProductById = async (id: string): Promise<Product | null> => {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(name)')
    .eq('id', id)
    .eq('in_stock', true) // FILTER: Only show published products
    .single();

  if (error) {
    console.error('Error fetching product:', error.message);
    return null;
  }
  return data;
};

export const getProductsByCategory = async (categoryId: string): Promise<Product[]> => {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(name)')
    .eq('category_id', categoryId)
    .eq('in_stock', true); // FILTER: Only show published products

  if (error) {
    console.error('Error fetching products by category:', error.message);
    return [];
  }
  return data || [];
};