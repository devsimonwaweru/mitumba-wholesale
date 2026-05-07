import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { TrendingUp, Users, Package, Eye } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    views: 0, 
    visitors: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const { count: productCount } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true });

      setStats({
        products: productCount || 0,
        views: 1250, 
        visitors: 340, 
      });
    };

    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
        Dashboard Overview
      </h1>

      {/* Stats Grid - Responsive */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Views */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 sm:p-6 hover:border-gold transition-colors">
          <div className="flex justify-between items-start mb-2">
            <p className="text-text-secondary text-xs sm:text-sm">Page Views</p>
            <Eye className="text-gold" size={18} />
          </div>
          <p className="font-heading text-xl sm:text-3xl font-bold text-text-primary">{stats.views.toLocaleString()}</p>
          <p className="text-[10px] sm:text-xs text-text-secondary mt-1">Last 30 days</p>
        </div>

        {/* Card 2: Visitors */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 sm:p-6 hover:border-gold transition-colors">
          <div className="flex justify-between items-start mb-2">
            <p className="text-text-secondary text-xs sm:text-sm">Visitors</p>
            <Users className="text-gold" size={18} />
          </div>
          <p className="font-heading text-xl sm:text-3xl font-bold text-text-primary">{stats.visitors.toLocaleString()}</p>
          <p className="text-[10px] sm:text-xs text-text-secondary mt-1">Last 30 days</p>
        </div>

        {/* Card 3: Products */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 sm:p-6 hover:border-gold transition-colors">
          <div className="flex justify-between items-start mb-2">
            <p className="text-text-secondary text-xs sm:text-sm">Total Bales</p>
            <Package className="text-gold" size={18} />
          </div>
          <p className="font-heading text-xl sm:text-3xl font-bold text-text-primary">{stats.products}</p>
          <Link to="/admin/products" className="text-[10px] sm:text-xs text-gold hover:underline mt-1 block">Manage</Link>
        </div>

        {/* Card 4: Growth */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 sm:p-6 hover:border-gold transition-colors">
          <div className="flex justify-between items-start mb-2">
            <p className="text-text-secondary text-xs sm:text-sm">Growth</p>
            <TrendingUp className="text-green-500" size={18} />
          </div>
          <p className="font-heading text-xl sm:text-3xl font-bold text-green-500">+12%</p>
          <p className="text-[10px] sm:text-xs text-text-secondary mt-1">Est. Increase</p>
        </div>

      </div>

      {/* Info Note */}
      <div className="bg-gold/5 border border-gold/20 rounded-xl p-4 sm:p-6 text-sm">
        <h3 className="font-heading font-semibold text-gold mb-1">Traffic Info</h3>
        <p className="text-text-secondary text-xs sm:text-sm">
          Traffic stats are simulated. Connect Vercel Analytics for real data.
        </p>
      </div>

    </div>
  );
};

export default Dashboard;