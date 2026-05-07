import { Search } from 'lucide-react';

const FilterSidebar = () => {
  return (
    <aside className="space-y-8">
      
      {/* Search Section */}
      <div>
        <h3 className="font-heading font-semibold text-text-primary mb-4">Search</h3>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search bales..."
            className="w-full bg-bg-primary border border-border-subtle rounded-lg pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary focus:border-gold focus:outline-none transition-colors"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
        </div>
      </div>

      {/* Categories Section */}
      <div>
        <h3 className="font-heading font-semibold text-text-primary mb-4">Categories</h3>
        <div className="space-y-3">
          {['Ladies Wear', 'Men\'s Wear', 'Kids Wear', 'Shoes', 'Bedding'].map((category) => (
            <label key={category} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-4 h-4 rounded border-border-subtle bg-bg-primary text-gold focus:ring-gold focus:ring-offset-bg-primary cursor-pointer"
              />
              <span className="text-text-secondary text-sm group-hover:text-text-primary transition-colors">
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Grade Section */}
      <div>
        <h3 className="font-heading font-semibold text-text-primary mb-4">Grade</h3>
        <div className="flex flex-wrap gap-2">
          {['A', 'B', 'C'].map((grade) => (
            <button 
              key={grade}
              className="px-4 py-2 border border-border-subtle rounded-lg text-sm text-text-secondary hover:border-gold hover:text-gold transition-colors"
            >
              Grade {grade}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Section */}
      <div>
        <h3 className="font-heading font-semibold text-text-primary mb-4">Price Range</h3>
        <div className="flex items-center gap-2">
          <input 
            type="number" 
            placeholder="Min"
            className="w-full bg-bg-primary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary focus:border-gold focus:outline-none"
          />
          <span className="text-text-secondary">-</span>
          <input 
            type="number" 
            placeholder="Max"
            className="w-full bg-bg-primary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      {/* Apply Button */}
      <button className="w-full btn-outline-gold py-2.5 text-sm">
        Apply Filters
      </button>

    </aside>
  );
};

// THIS LINE WAS MISSING OR NOT COPIED
export default FilterSidebar;