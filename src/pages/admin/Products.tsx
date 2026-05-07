/* eslint-disable react-hooks/immutability */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import type { Product } from '../../types';
import { Edit, Trash2, Plus, Eye, EyeOff } from 'lucide-react';

const AdminProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (data) setProducts(data);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this product?')) {
      await supabase.from('products').delete().eq('id', id);
      fetchProducts();
    }
  };

  const toggleStock = async (product: Product) => {
    await supabase
      .from('products')
      .update({ in_stock: !product.in_stock })
      .eq('id', product.id);
    fetchProducts();
  };

  return (
    <div className="pb-24 md:pb-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="font-heading text-xl font-bold text-text-primary">Manage Bales</h1>
        <Link to="/admin/products/new" className="btn-gold flex items-center gap-2 text-sm py-2 px-4">
          <Plus size={18} /> Add
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="aspect-[3/4] bg-bg-surface rounded-xl animate-pulse"></div>
          ))}
        </div>
      ) : (
        // 2 COLUMNS on mobile, 3-4 on desktop
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="bg-bg-surface border border-border-subtle rounded-xl overflow-hidden group hover:border-gold transition-colors flex flex-col"
            >
              {/* Image Section */}
              <div className="relative aspect-[4/3] bg-bg-primary">
                <img 
                  src={product.images?.[0] || 'https://placehold.co/300x200/141414/333333?text=No+Image'} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
                
                {/* Badges */}
                <div className="absolute top-2 left-2 flex gap-1">
                   <span className="px-2 py-0.5 bg-bg-primary/90 text-gold text-[10px] font-bold rounded">
                     Grade {product.grade}
                   </span>
                </div>
                
                <span className={`absolute top-2 right-2 w-3 h-3 rounded-full ${product.in_stock ? 'bg-green-500' : 'bg-red-500'}`}></span>
              </div>

              {/* Details Section */}
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-text-primary text-sm leading-tight line-clamp-2 mb-1">
                    {product.name}
                  </h3>
                  <div className="flex items-baseline gap-1">
                     <span className="text-gold font-bold text-sm">Ksh {product.price.toLocaleString()}</span>
                     <span className="text-text-secondary text-[10px]">• {product.pieces} pcs</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-border-subtle/50">
                     <div className="flex gap-1">
                        <button 
                            onClick={() => toggleStock(product)} 
                            className={`p-1.5 rounded transition-colors ${product.in_stock ? 'text-green-500 bg-green-500/10' : 'text-text-secondary bg-bg-primary'}`}
                            title={product.in_stock ? 'Unpublish' : 'Publish'}
                        >
                           {product.in_stock ? <Eye size={16} /> : <EyeOff size={16} />}
                        </button>
                        <Link 
                            to={`/admin/products/edit/${product.id}`} 
                            className="p-1.5 rounded text-text-secondary hover:text-gold hover:bg-bg-primary transition-colors"
                        >
                           <Edit size={16} />
                        </Link>
                        <button 
                            onClick={() => handleDelete(product.id)} 
                            className="p-1.5 rounded text-text-secondary hover:text-red-500 hover:bg-red-500/10 transition-colors"
                        >
                           <Trash2 size={16} />
                        </button>
                     </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {products.length === 0 && !loading && (
        <div className="text-center py-20 bg-bg-surface rounded-xl border border-border-subtle">
          <p className="text-text-secondary mb-2">No products found.</p>
          <Link to="/admin/products/new" className="text-gold text-sm hover:underline">Add your first bale</Link>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;