import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react'; // Import useEffect
import { supabase } from './lib/supabase'; // Import supabase

// Layouts
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';

// Admin Pages
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AddProduct from './pages/admin/AddProduct';
import EditProduct from './pages/admin/EditProduct';

function App() {

  // TRACK VISITORS
  useEffect(() => {
    const trackVisit = async () => {
      // Check if we already tracked this session to avoid double counting
      if (!sessionStorage.getItem('visited_luku')) {
        await supabase.from('page_views').insert([{}]); // Insert empty row with timestamp
        sessionStorage.setItem('visited_luku', 'true');
      }
    };
    trackVisit();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* ADMIN ROUTES */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="products/new" element={<AddProduct />} />
          <Route path="products/edit/:id" element={<EditProduct />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;