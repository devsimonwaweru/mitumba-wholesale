import { Link } from 'react-router-dom';
import { ArrowRight, Users, Shirt, Baby, Footprints } from 'lucide-react'; // Example icons

interface CategoryCardProps {
  title?: string;
  count?: number;
  icon?: string;
}

// Simple icon map
const iconMap: Record<string, React.ReactNode> = {
  'ladies': <Users size={28} />,
  'men': <Shirt size={28} />,
  'kids': <Baby size={28} />,
  'shoes': <Footprints size={28} />,
};

const CategoryCard = ({
  title = 'Category',
  count = 0,
  icon = 'ladies'
}: CategoryCardProps) => {
  return (
    <Link 
      to="/catalog" 
      className="block bg-bg-surface border border-border-subtle rounded-xl p-6 
                 hover:border-gold transition-all duration-300 group"
    >
      <div className="w-14 h-14 bg-bg-primary rounded-xl flex items-center justify-center text-gold mb-4 
                      group-hover:bg-gold group-hover:text-bg-primary transition-colors duration-300">
        {iconMap[icon] || <Shirt size={28} />}
      </div>
      
      <h3 className="font-heading font-semibold text-lg text-text-primary mb-1">
        {title}
      </h3>
      <p className="text-text-secondary text-sm flex items-center justify-between">
        <span>{count}+ Bales</span>
        <ArrowRight size={16} className="text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
      </p>
    </Link>
  );
};

export default CategoryCard;