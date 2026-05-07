import { Search } from 'lucide-react';

const SearchBar = () => {
  return (
    <div className="relative">
      <input 
        type="text" 
        placeholder="Search bales..."
        className="w-full bg-bg-primary border border-border-subtle rounded-lg pl-10 pr-4 py-2.5 text-text-primary placeholder:text-text-secondary focus:border-gold focus:outline-none transition-colors"
      />
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
    </div>
  );
};

export default SearchBar;