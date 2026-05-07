import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, MessageCircle, Search, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';

// Define a quick type for the search result
interface SearchProduct {
  id: string;
  name: string;
  price: number;
  images: string[];
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Search States
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  // 1. Handle Search Input Change
  useEffect(() => {
    const searchProducts = async () => {
      if (query.length < 2) {
        setResults([]);
        setShowDropdown(false);
        return;
      }

      setLoading(true);
      setShowDropdown(true);

      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, images')
        .ilike('name', `%${query}%`)
        .limit(5);

      if (!error && data) {
        setResults(data);
      }
      setLoading(false);
    };

    // Debounce search (wait 300ms after typing stops)
    const timeoutId = setTimeout(() => {
      searchProducts();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query]);

  // 2. Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 3. Handle selecting a product
  const handleSelectProduct = (id: string) => {
    setQuery('');
    setShowDropdown(false);
    navigate(`/product/${id}`);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-primary/90 backdrop-blur-md border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Left: Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <img src="/logo.png" alt="MITUMBA Ventures Logo" className="h-10 w-10 object-contain rounded" onError={(e) => {(e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');}} />
            <div className="hidden w-10 h-10 bg-gold rounded flex items-center justify-center"><span className="font-heading font-bold text-bg-primary text-lg">M</span></div>
            <div className="hidden sm:block">
              <span className="font-heading font-bold text-lg text-text-primary block leading-tight">MITUMBA <span className="text-gold">Ventures</span></span>
            </div>
          </Link>

          {/* Center: Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-xl mx-4 relative" ref={searchRef}>
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="Search bales..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => { if (query.length >= 2) setShowDropdown(true); }}
                className="w-full bg-bg-surface border border-border-subtle rounded-full px-5 py-2.5 pl-12 text-text-primary placeholder:text-text-secondary focus:border-gold focus:outline-none transition-colors"
              />
              {loading ? (
                <Loader2 className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary animate-spin" size={18} />
              ) : (
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
              )}
            </div>

            {/* ============ SEARCH DROPDOWN SUGGESTIONS ============ */}
            {showDropdown && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-bg-surface border border-border-subtle rounded-xl shadow-2xl overflow-hidden z-50">
                {results.length > 0 ? (
                  <ul className="divide-y divide-border-subtle">
                    {results.map((product) => (
                      <li 
                        key={product.id}
                        onClick={() => handleSelectProduct(product.id)}
                        className="flex items-center gap-4 p-3 hover:bg-gold/10 cursor-pointer transition-colors group"
                      >
                        {/* Thumbnail */}
                        <img 
                          src={product.images?.[0] || 'https://placehold.co/100x100/141414/333333?text=Img'} 
                          alt={product.name} 
                          className="w-12 h-12 object-cover rounded-md bg-bg-primary"
                        />
                        {/* Details */}
                        <div className="flex-1">
                          <p className="font-medium text-text-primary group-hover:text-gold text-sm">{product.name}</p>
                          <p className="text-xs text-gold">Ksh {product.price.toLocaleString()}</p>
                        </div>
                        {/* Arrow */}
                        <svg className="w-5 h-5 text-text-secondary group-hover:text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-4 text-center text-text-secondary text-sm">
                    No products found for "{query}"
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: CTA Buttons */}
          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
            <a href="https://wa.me/254111561781" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-sm py-2 px-4">
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-text-primary focus:outline-none">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-bg-surface border-t border-border-subtle">
          <div className="px-4 py-6 space-y-4">
             {/* Mobile Search */}
             <div className="relative mb-4">
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="w-full bg-bg-primary border border-border-subtle rounded-lg px-4 py-2.5 pl-10 text-text-primary" 
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
             </div>
             
             {navLinks.map((link) => (
              <Link key={link.path} to={link.path} onClick={() => setIsOpen(false)} className={`block py-2 font-medium transition-colors ${isActive(link.path) ? 'text-gold' : 'text-text-secondary'}`}>
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-border-subtle">
              <a href="https://wa.me/254111561781" target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">Order via WhatsApp</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;