import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Truck, ShieldCheck, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  
  // State for Image Gallery
  const [currentImage, setCurrentImage] = useState(0);
  
  // Placeholder images
  const images = [
    'https://placehold.co/800x600/141414/333333?text=Main+Image',
    'https://placehold.co/800x600/141414/333333?text=Sample+1',
    'https://placehold.co/800x600/141414/333333?text=Sample+2',
    'https://placehold.co/800x600/141414/333333?text=Sample+3',
  ];

  // Placeholder product data (later this comes from Supabase)
  const product = {
    id: id,
    name: 'Premium Ladies Dresses Bale',
    price: 35000,
    pieces: 100,
    grade: 'A',
    category: 'Ladies Wear',
    description: 'A premium selection of 100 mixed ladies dresses. This bale contains high-quality second-hand dresses perfect for boutiques and resellers. Items are sorted for quality and include a mix of casual, office, and occasional wear.',
    inStock: true,
  };

  // WhatsApp Order Link Generator
  const whatsappNumber = '254700000000';
  const whatsappMessage = encodeURIComponent(
    `Hello Luku Best! I'm interested in ordering:\n\n` +
    `*Product:* ${product.name}\n` +
    `*Price:* Ksh ${product.price.toLocaleString()}\n` +
    `*Pieces:* ${product.pieces}\n` +
    `*Grade:* ${product.grade}\n\n` +
    `Please provide more details.`
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  // Gallery Navigation
  const nextImage = () => setCurrentImage((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb Navigation */}
        <nav className="mb-8">
          <Link to="/catalog" className="inline-flex items-center gap-2 text-text-secondary hover:text-gold transition-colors text-sm">
            <ArrowLeft size={16} />
            Back to Catalog
          </Link>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* ============ IMAGE GALLERY ============ */}
          <div className="space-y-4">
            {/* Main Image Container */}
            <div className="relative bg-bg-surface border border-border-subtle rounded-2xl overflow-hidden aspect-[4/3]">
              <img 
                src={images[currentImage]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              
              {/* Navigation Arrows (Visible on Hover) */}
              <button 
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-bg-primary/80 backdrop-blur-sm rounded-full flex items-center justify-center text-text-primary hover:text-gold transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-bg-primary/80 backdrop-blur-sm rounded-full flex items-center justify-center text-text-primary hover:text-gold transition-colors"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-3">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    currentImage === index 
                      ? 'border-gold opacity-100' 
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* ============ PRODUCT INFO ============ */}
          <div>
            {/* Category & Grade */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-text-secondary text-sm">{product.category}</span>
              <span className="px-3 py-1 bg-gold/10 text-gold text-xs font-semibold rounded-full">
                Grade {product.grade}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mb-6">
              <p className="text-text-secondary text-sm mb-1">Price per Bale</p>
              <p className="font-heading text-4xl font-bold text-gold">
                Ksh {product.price.toLocaleString()}
              </p>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-bg-surface border border-border-subtle rounded-xl">
              <div>
                <p className="text-text-secondary text-xs mb-1">Pieces per Bale</p>
                <p className="font-heading font-bold text-lg text-text-primary">{product.pieces} pcs</p>
              </div>
              <div>
                <p className="text-text-secondary text-xs mb-1">Availability</p>
                <p className={`font-heading font-bold text-lg ${product.inStock ? 'text-whatsapp' : 'text-red-500'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="font-heading font-semibold text-text-primary mb-2">Description</h3>
              <p className="text-text-secondary leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Profit Hint */}
            <div className="mb-8 p-4 bg-bg-surface border-l-4 border-gold rounded-r-lg">
              <p className="text-text-primary font-medium">Profit Potential</p>
              <p className="text-text-secondary text-sm mt-1">
                Selling each piece at Ksh 800 could yield approx. 
                <span className="text-gold font-bold ml-1">Ksh 45,000 profit</span>.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full text-lg py-4"
              >
                <MessageCircle size={20} />
                Order via WhatsApp
              </a>
              <button className="w-full btn-outline-gold py-4">
                Request Bulk Quote
              </button>
            </div>

            {/* Trust Icons */}
            <div className="mt-8 pt-8 border-t border-border-subtle flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <Truck className="text-gold" size={24} />
                <span className="text-text-secondary text-sm">Countrywide Delivery</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-gold" size={24} />
                <span className="text-text-secondary text-sm">Verified Quality</span>
              </div>
            </div>

          </div>
        </div>

        {/* Optional: Related Products Section could go here */}
        
      </div>
    </div>
  );
};

export default ProductDetail;