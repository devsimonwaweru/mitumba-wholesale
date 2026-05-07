import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { getProducts } from '../lib/api';
// Add 'type' keyword here
import type { Product } from '../types';

const Catalog = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-8">
          <nav className="text-sm text-text-secondary mb-2">
            <span>Home</span> / <span className="text-gold">Catalog</span>
          </nav>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary">
            Bale <span className="text-gold">Catalog</span>
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
             <div className="hidden lg:block sticky top-24">
                <FilterSidebar />
             </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-border-subtle">
              <p className="text-text-secondary text-sm">
                Showing <span className="text-text-primary font-medium">{products.length}</span> bales
              </p>
            </div>

            {/* Product Grid */}
            {loading ? (
              <p className="text-center text-text-secondary py-12">Loading products...</p>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-text-secondary mb-2">No products found.</p>
                <p className="text-text-secondary text-sm">
                  Go to Supabase and add some products to the 'products' table.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard 
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    grade={product.grade}
                    pieces={product.pieces}
                    image={product.images?.[0] || 'https://placehold.co/600x400/141414/333333?text=No+Image'}
                  />
                ))}
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default Catalog;