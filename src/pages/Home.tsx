import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Footer from '../components/layout/Footer';
import { getProducts, getCategories } from '../lib/api';
import type { Product, Category } from '../types';

const Home = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const prods = await getProducts();
      const cats = await getCategories();
      setAllProducts(prods);
      setFilteredProducts(prods); 
      setCategories(cats);
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleCategoryClick = (categoryId: string | 'all') => {
    setActiveCategory(categoryId);
    if (categoryId === 'all') {
      setFilteredProducts(allProducts);
    } else {
      const filtered = allProducts.filter(p => p.category_id === categoryId);
      setFilteredProducts(filtered);
    }
  };

  return (
    <>
      <div className="min-h-screen">
        
        {/* ============ TOP FILTER BAR (STICKY UNDER NAVBAR) ============ */}
        {/* 
           sticky: Sticks when scrolling
           top-20: Positions it 80px (5rem) from top, exactly below the Navbar
           z-40: High z-index to stay above products
           bg-bg-primary: Solid background to hide scrolling content
           pt-20 removed: Layout handles the top spacing
        */}
        <section className="sticky top-20 z-40 bg-bg-primary border-b border-border-subtle py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Page Title */}
            <div className="flex items-center justify-between mb-3">
              <h1 className="font-heading text-xl md:text-2xl font-bold text-text-primary">
                All <span className="text-gold">Bales</span>
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-text-secondary text-xs hidden sm:block">{filteredProducts.length} products</span>
              </div>
            </div>

            {/* Categories Horizontal Scroll */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
              <button
                onClick={() => handleCategoryClick('all')}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeCategory === 'all' 
                    ? 'bg-gold text-bg-primary' 
                    : 'bg-bg-surface text-text-secondary hover:text-text-primary border border-border-subtle'
                }`}
              >
                All Products
              </button>

              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    activeCategory === cat.id 
                      ? 'bg-gold text-bg-primary' 
                      : 'bg-bg-surface text-text-secondary hover:text-text-primary border border-border-subtle'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

          </div>
        </section>

        {/* ============ PRODUCT GRID ============ */}
        <section className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {loading ? (
              <div className="text-center py-20">
                <p className="text-text-secondary animate-pulse">Loading inventory...</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-text-secondary mb-2">No products found in this category.</p>
                <button onClick={() => handleCategoryClick('all')} className="text-gold text-sm hover:underline">
                  View All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {filteredProducts.map((product) => (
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
        </section>

      </div>

      <Footer />
    </>
  );
};

export default Home;