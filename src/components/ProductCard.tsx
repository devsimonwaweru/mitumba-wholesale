import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';

interface ProductCardProps {
  id?: string;
  name?: string;
  price?: number;
  grade?: string;
  pieces?: number;
  image?: string;
}

const ProductCard = ({
  id = '1',
  name = 'Premium Bale',
  price = 25000,
  grade = 'A',
  pieces = 100,
  image = 'https://placehold.co/600x400/141414/333333?text=Bale+Image'
}: ProductCardProps) => {

  // WhatsApp Configuration
  const phoneNumber = "254111561781"; // Replace with your actual business number
  const message = `Hello, I would like to order:\n\nProduct: ${name}\nGrade: ${grade}\nPieces: ${pieces}\nPrice: Ksh ${price.toLocaleString()}`;
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="card-dark group h-full flex flex-col">
      
      {/* Image Container - Original Structure Restored */}
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Grade Badge */}
        <span className="absolute top-3 right-3 px-3 py-1 bg-bg-primary/80 backdrop-blur-sm text-gold text-xs font-semibold rounded">
          Grade {grade}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-heading font-semibold text-base text-text-primary mb-1 line-clamp-1">
          {name}
        </h3>
        <p className="text-text-secondary text-xs mb-3">{pieces} pieces</p>
        
        <div className="mt-auto flex items-end justify-between pt-2 border-t border-border-subtle/50">
          <div>
            <p className="text-text-secondary text-[10px]">Price</p>
            <p className="font-heading font-bold text-lg text-gold">Ksh {price.toLocaleString()}</p>
          </div>
          
          <Link 
            to={`/product/${id}`} 
            className="text-xs text-text-secondary hover:text-gold transition-colors flex items-center gap-1"
          >
            View <ArrowRight size={14} />
          </Link>
        </div>

        {/* WhatsApp Order Button */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded transition-colors"
        >
          <MessageCircle size={16} />
          Order via WhatsApp
        </a>
      </div>
    </div>
  );
};

export default ProductCard;