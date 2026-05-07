/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Package, Eye, MousePointer } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    views: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      // 1. Get Product Count
      const { count: productCount } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true });

      // 2. Get Views Count (from our new table)
      const { count: viewsCount } = await supabase
        .from('page_views')
        .select('*', { count: 'exact', head: true });

      setStats({
        products: productCount || 0,
        views: viewsCount || 0,
      });
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-text-primary mb-8">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* Traffic Card - Shows Real Data */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-6 hover:border-gold transition-colors">
          <div className="flex justify-between items-start mb-2">
            <p className="text-text-secondary text-sm">Total Visits</p>
            <Eye className="text-gold" size={20} />
          </div>
          <p className="font-heading text-4xl font-bold text-text-primary">
            {stats.views.toLocaleString()}
          </p>
          <p className="text-xs text-text-secondary mt-1">All time visitors</p>
        </div>

        {/* Product Card */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-6 hover:border-gold transition-colors">
          <div className="flex justify-between items-start mb-2">
            <p className="text-text-secondary text-sm">Total Bales</p>
            <Package className="text-gold" size={20} />
          </div>
          <p className="font-heading text-4xl font-bold text-gold">{stats.products}</p>
          <Link to="/admin/products" className="text-xs text-text-secondary hover:text-gold mt-1 block">Manage Products</Link>
        </div>

        {/* Quick Actions */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-6">
          <div className="flex justify-between items-start mb-2">
            <p className="text-text-secondary text-sm">Quick Actions</p>
            <MousePointer className="text-gold" size={20} />
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Link to="/admin/products/new" className="btn-gold text-center text-sm py-2">
              Add New Bale
            </Link>
            <Link to="/admin/products" className="btn-outline-gold text-center text-sm py-2">
              View All
            </Link>
          </div>
        </div>

      </div>
      
    </div>
  );
};

export default Dashboard;