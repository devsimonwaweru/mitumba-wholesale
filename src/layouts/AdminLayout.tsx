import { Navigate, Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Home, LogOut, LayoutDashboard, Package, PlusCircle } from 'lucide-react';

const AdminLayout = () => {
  const { user, loading, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <p className="text-text-secondary">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-bg-primary">
      
      {/* ============ TOP NAVIGATION BAR ============ */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-bg-surface border-b border-border-subtle h-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          
          {/* Left Side: Brand */}
          <Link to="/admin" className="font-heading font-bold text-lg text-text-primary">
            Admin <span className="text-gold">Panel</span>
          </Link>

          {/* Center/Right: Quick Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Navigation Buttons (Visible on Desktop) */}
            <div className="hidden md:flex items-center gap-2">
              <Link 
                to="/admin" 
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  isActive('/admin') ? 'bg-gold text-bg-primary' : 'text-text-secondary hover:bg-bg-primary hover:text-text-primary'
                }`}
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>

              <Link 
                to="/admin/products" 
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  location.pathname.includes('/admin/products') && !isActive('/admin/products/new') ? 'bg-gold text-bg-primary' : 'text-text-secondary hover:bg-bg-primary hover:text-text-primary'
                }`}
              >
                <Package size={16} />
                Products
              </Link>

              <Link 
                to="/admin/products/new" 
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  isActive('/admin/products/new') ? 'bg-gold text-bg-primary' : 'text-text-secondary hover:bg-bg-primary hover:text-text-primary'
                }`}
              >
                <PlusCircle size={16} />
                Add New
              </Link>
            </div>

            {/* Divider */}
            <div className="h-6 w-px bg-border-subtle hidden sm:block"></div>

            {/* Home & Logout Buttons */}
            <Link 
              to="/" 
              className="p-2 text-text-secondary hover:text-gold transition-colors rounded-lg hover:bg-bg-primary"
              title="Go to Website"
            >
              <Home size={20} />
            </Link>

            <button 
              onClick={handleLogout}
              className="p-2 text-text-secondary hover:text-red-500 transition-colors rounded-lg hover:bg-bg-primary"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* ============ MAIN CONTENT ============ */}
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav (Optional for small screens) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-bg-surface border-t border-border-subtle p-2 flex justify-around z-50">
        <Link to="/admin" className={`flex flex-col items-center p-2 rounded-lg ${isActive('/admin') ? 'text-gold' : 'text-text-secondary'}`}>
          <LayoutDashboard size={20} />
          <span className="text-xs mt-1">Home</span>
        </Link>
        <Link to="/admin/products" className={`flex flex-col items-center p-2 rounded-lg ${location.pathname.includes('/admin/products') ? 'text-gold' : 'text-text-secondary'}`}>
          <Package size={20} />
          <span className="text-xs mt-1">Products</span>
        </Link>
        <Link to="/admin/products/new" className={`flex flex-col items-center p-2 rounded-lg ${isActive('/admin/products/new') ? 'text-gold' : 'text-text-secondary'}`}>
          <PlusCircle size={20} />
          <span className="text-xs mt-1">Add</span>
        </Link>
      </nav>

    </div>
  );
};

export default AdminLayout;