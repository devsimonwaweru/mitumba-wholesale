import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-bg-primary">
      <Navbar />
      
      {/* Main content area - No Footer here anymore */}
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;