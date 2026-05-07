/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Truck, ShieldCheck, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

const ProductDetail = () => {
  const { id } = useParams();
  const [currentImage, setCurrentImage] = useState(0);
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      const { data } = await supabase.from('products').select('*, categories(name)').eq('id', id).eq('in_stock', true).single();
      if (data) setProduct(data);
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const whatsappNumber = '254111561781';
  const whatsappMessage = encodeURIComponent(`Hello ! I'm interested in:\n*Product:* ${product?.name}\n*Price:* Ksh ${product?.price?.toLocaleString()}`);
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const images = product?.images?.length ? product.images : ['https://placehold.co/800x600/141414/333333?text=No+Image'];
  const nextImage = () => setCurrentImage((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + images.length) % images.length);

  // Calculate Profit
  const calculateProfit = () => {
    if (!product || !product.retail_price) return null;
    const revenue = product.retail_price * product.pieces;
    return revenue - product.price;
  };

  const profit = calculateProfit();

  if (loading) return <div className="min-h-screen flex items-center justify-center"><p className="text-text-secondary animate-pulse">Loading...</p></div>;
  if (!product) return <div className="min-h-screen flex flex-col items-center justify-center gap-4"><p className="text-text-secondary">Product not found.</p><Link to="/" className="btn-gold">Go Home</Link></div>;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        <nav className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-text-secondary hover:text-gold text-sm"><ArrowLeft size={16} /> Back to Shop</Link>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative bg-bg-surface border border-border-subtle rounded-2xl overflow-hidden aspect-[4/3]">
              <img src={images[currentImage]} alt={product.name} className="w-full h-full object-cover" />
              <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:text-gold"><ChevronLeft size={24} /></button>
              <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:text-gold"><ChevronRight size={24} /></button>
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img: string, index: number) => (
                  <button key={index} onClick={() => setCurrentImage(index)} className={`aspect-square rounded overflow-hidden border-2 ${currentImage === index ? 'border-gold' : 'border-transparent'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              {product.categories && <span className="text-text-secondary text-sm">{product.categories.name}</span>}
              <span className="px-3 py-1 bg-gold/10 text-gold text-xs font-semibold rounded-full">Grade {product.grade}</span>
            </div>

            <h1 className="font-heading text-3xl md:text-4xl font-bold text-text-primary mb-4">{product.name}</h1>

            <div className="mb-6">
              <p className="text-text-secondary text-sm mb-1">Price per Bale</p>
              <p className="font-heading text-4xl font-bold text-gold">Ksh {product.price?.toLocaleString()}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-bg-surface border border-border-subtle rounded-xl">
              <div><p className="text-text-secondary text-xs">Pieces</p><p className="font-heading font-bold text-lg text-text-primary">{product.pieces} pcs</p></div>
              <div><p className="text-text-secondary text-xs">Status</p><p className="font-heading font-bold text-lg text-whatsapp">In Stock</p></div>
            </div>

            {/* Profit Calculator Display */}
            {profit !== null && (
              <div className="mb-6 p-4 bg-teal/10 border border-teal/20 rounded-xl">
                <p className="text-teal text-sm font-semibold mb-1">Business Potential</p>
                <p className="text-text-primary text-sm">
                  Selling at <span className="text-gold font-bold">Ksh {product.retail_price}</span>/piece can yield approx:
                </p>
                <p className="font-heading text-2xl font-bold text-teal mt-1">Ksh {profit?.toLocaleString()} Profit</p>
              </div>
            )}

            {product.description && (
              <div className="mb-8">
                <h3 className="font-heading font-semibold text-text-primary mb-2">Description</h3>
                <p className="text-text-secondary leading-relaxed whitespace-pre-line">{product.description}</p>
              </div>
            )}

            <div className="space-y-4">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full text-lg py-4"><MessageCircle size={20} /> Order via WhatsApp</a>
            </div>

            <div className="mt-8 pt-8 border-t border-border-subtle flex flex-wrap gap-6">
              <div className="flex items-center gap-3"><Truck className="text-gold" size={24} /><span className="text-text-secondary text-sm">Countrywide Delivery</span></div>
              <div className="flex items-center gap-3"><ShieldCheck className="text-gold" size={24} /><span className="text-text-secondary text-sm">Verified Quality</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;