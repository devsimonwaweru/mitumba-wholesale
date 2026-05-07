import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { ExternalLink } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const { count: productCount } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true });

      setStats({
        products: productCount || 0,
      });
    };

    fetchStats();
  }, []);

  // REPLACE WITH YOUR VERCEL PROJECT URL
  // e.g., https://vercel.com/your-username/luku-best-wholesale/analytics
  const vercelAnalyticsLink = "https://vercel.com/dashboard";

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-text-primary mb-8">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        
        {/* Traffic Card - Now links to Vercel */}
        <a 
          href={vercelAnalyticsLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-bg-surface border border-border-subtle rounded-xl p-6 hover:border-gold transition-colors group cursor-pointer"
        >
          <div className="flex justify-between items-start mb-2">
            <p className="text-text-secondary text-sm">Site Traffic</p>
            <ExternalLink size={16} className="text-text-secondary group-hover:text-gold transition-colors" />
          </div>
          <p className="font-heading text-2xl font-bold text-text-primary group-hover:text-gold transition-colors">
            View Analytics
          </p>
          <p className="text-xs text-text-secondary mt-1">Opens Vercel Dashboard</p>
        </a>

        {/* Product Card */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-6">
          <p className="text-text-secondary text-sm mb-1">Total Bales</p>
          <p className="font-heading text-3xl font-bold text-gold">{stats.products}</p>
        </div>

        {/* Quick Links Card */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-6">
          <p className="text-text-secondary text-sm mb-3">Quick Actions</p>
          <div className="flex flex-col gap-2">
            <Link to="/admin/products/new" className="text-gold text-sm hover:underline">
              + Add New Bale
            </Link>
            <a href={vercelAnalyticsLink} target="_blank" rel="noopener noreferrer" className="text-text-secondary text-sm hover:text-gold">
              Check Visitors
            </a>
          </div>
        </div>

      </div>

      <div className="bg-gold/5 border border-gold/20 rounded-xl p-6">
        <h3 className="font-heading font-semibold text-gold mb-2">How to see detailed stats</h3>
        <p className="text-text-secondary text-sm">
          Click the <strong>"View Analytics"</strong> card above to see real-time visitors, countries, and page views on your Vercel project dashboard. It gives you the most accurate data without needing complex code.
        </p>
      </div>

    </div>
  );
};

export default Dashboard;