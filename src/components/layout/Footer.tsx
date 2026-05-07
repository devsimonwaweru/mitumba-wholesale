import { Link, useNavigate } from 'react-router-dom';
import { FacebookIcon, TikTokIcon } from './SocialIcons';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  // Hidden Admin Access: Double Click to navigate to login
  const handleSecretAccess = () => {
    navigate('/admin/login');
  };

  return (
    <footer className="bg-bg-surface border-t border-border-subtle py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Left Side: Brand & Copy */}
          <div className="flex items-center gap-4">
             {/* 
               HIDDEN ADMIN TRIGGER 
               Double Click the brand name "mitumba Ventures" to go to Admin Login 
             */}
             <span 
               onDoubleClick={handleSecretAccess}
               className="font-heading font-bold text-sm text-text-primary cursor-default select-none"
             >
                mitumba<span className="text-gold">Ventures</span>
             </span>
             <span className="text-text-secondary text-xs hidden sm:block">
                {currentYear} All rights reserved.
             </span>
          </div>

          {/* Center: Quick Links */}
          <div className="flex items-center gap-6">
             <Link to="/" className="text-text-secondary text-xs hover:text-gold transition-colors">Shop</Link>
             <Link to="/about" className="text-text-secondary text-xs hover:text-gold transition-colors">About</Link>
             <Link to="/contact" className="text-text-secondary text-xs hover:text-gold transition-colors">Contact</Link>
             <a href="https://chat.whatsapp.com/DqlWpzuveECEfDy8gYFoOF" target="_blank" rel="noopener noreferrer" className="text-text-secondary text-xs hover:text-gold transition-colors">Join Group</a>
          </div>

          {/* Right Side: Socials */}
          <div className="flex items-center gap-3">
            <a href="https://www.tiktok.com/@lukubest.imports" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-white transition-colors">
                <TikTokIcon />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61589098300939" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-blue-500 transition-colors">
                <FacebookIcon />
            </a>
          </div>

        </div>
        
      </div>
    </footer>
  );
};

export default Footer;