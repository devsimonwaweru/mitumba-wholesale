import { Link } from 'react-router-dom';
import { ArrowRight, Users, ShieldCheck, Truck, HeadphonesIcon } from 'lucide-react';

// --- Custom Icons for Brands ---

// Real TikTok Logo SVG
const TikTokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

// Facebook Logo SVG
const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

// WhatsApp Logo SVG
const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const About = () => {
  // Links Data
  const socialLinks = {
    tiktok: "https://www.tiktok.com/@mitumba.ventures",
    facebook: "https://www.facebook.com/mitumba.ventures",
    whatsappGroup: "https://chat.whatsapp.com/DqlWpzuveECEfDy8gYFoOF"
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ============ HERO SECTION ============ */}
        <section className="mb-20 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight">
            Empowering Resellers <br />
            Across <span className="text-gold">Kenya</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-3xl mx-auto">
            MITUMBA Wholesale is dedicated to providing premium mitumba bales to help small businesses grow. Quality, reliability, and your profit are our top priorities.
          </p>
        </section>

        {/* ============ OUR STORY ============ */}
        <section className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Image Placeholder */}
          <div className="relative">
            <div className="bg-bg-surface border border-border-subtle rounded-2xl overflow-hidden aspect-[4/3]">
              <img 
                src="https://placehold.co/800x600/141414/333333?text=Founder+Photo" 
                alt="Founder Simon Waweru" 
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-2xl -z-10 hidden lg:block"></div>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block px-4 py-2 bg-gold/10 text-gold text-sm font-semibold rounded-full mb-4">
              Our Story
            </span>
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-4">
              Meet the Founder
            </h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              <span className="text-gold font-semibold">Simon Waweru Kamau</span> started MITUMBA Wholesale with a simple vision: to make quality mitumba bales accessible and affordable for every aspiring entrepreneur in Kenya.
            </p>
            <p className="text-text-secondary leading-relaxed mb-4">
              Starting from humble beginnings in Meru, Simon understood the challenges resellers face—unreliable quality, hidden costs, and lack of support. He built MITUMBA Ventures to be different.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Today, MITUMBA Ventures serves hundreds of resellers across the country, from Nairobi to Mombasa, Kisumu to Garissa. We don't just sell bales; we build businesses.
            </p>
          </div>
        </section>

        {/* ============ OUR VALUES ============ */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              Why Choose <span className="text-gold">MITUMBA </span>?
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              We are more than a supplier. We are your business partner.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Value Card 1 */}
            <div className="bg-bg-surface border border-border-subtle rounded-xl p-6 hover:border-gold transition-colors group">
              <div className="w-14 h-14 bg-bg-primary rounded-xl flex items-center justify-center text-gold mb-4 group-hover:bg-gold group-hover:text-bg-primary transition-colors duration-300">
                <ShieldCheck size={28} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-text-primary mb-2">Verified Quality</h3>
              <p className="text-text-secondary text-sm">
                Every bale is inspected and graded by experts. No surprises.
              </p>
            </div>

            {/* Value Card 2 */}
            <div className="bg-bg-surface border border-border-subtle rounded-xl p-6 hover:border-gold transition-colors group">
              <div className="w-14 h-14 bg-bg-primary rounded-xl flex items-center justify-center text-gold mb-4 group-hover:bg-gold group-hover:text-bg-primary transition-colors duration-300">
                <Truck size={28} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-text-primary mb-2">Countrywide Delivery</h3>
              <p className="text-text-secondary text-sm">
                Fast and reliable delivery to all 47 counties in Kenya.
              </p>
            </div>

            {/* Value Card 3 */}
            <div className="bg-bg-surface border border-border-subtle rounded-xl p-6 hover:border-gold transition-colors group">
              <div className="w-14 h-14 bg-bg-primary rounded-xl flex items-center justify-center text-gold mb-4 group-hover:bg-gold group-hover:text-bg-primary transition-colors duration-300">
                <Users size={28} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-text-primary mb-2">Reseller Support</h3>
              <p className="text-text-secondary text-sm">
                Guidance on pricing, sorting, and maximizing your profit.
              </p>
            </div>

            {/* Value Card 4 */}
            <div className="bg-bg-surface border border-border-subtle rounded-xl p-6 hover:border-gold transition-colors group">
              <div className="w-14 h-14 bg-bg-primary rounded-xl flex items-center justify-center text-gold mb-4 group-hover:bg-gold group-hover:text-bg-primary transition-colors duration-300">
                <HeadphonesIcon size={28} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-text-primary mb-2">Customer First</h3>
              <p className="text-text-secondary text-sm">
                Dedicated support via WhatsApp and phone. We listen.
              </p>
            </div>

          </div>
        </section>

        {/* ============ NEW: JOIN COMMUNITY SECTION ============ */}
        <section className="mb-20 bg-bg-surface border border-border-subtle rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text-primary mb-3">
                Join Our <span className="text-gold">Community</span>
              </h2>
              <p className="text-text-secondary mb-6">
                Join our WhatsApp group to get instant updates on new arrivals, exclusive deals, and connect with other resellers across Kenya.
              </p>
              <a 
                href={socialLinks.whatsappGroup}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-whatsapp text-white font-heading font-semibold px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
              >
                <WhatsAppIcon />
                Join WhatsApp Group
              </a>
            </div>

            {/* Social Media Links */}
            <div className="md:border-l md:border-border-subtle md:pl-12">
              <h3 className="font-heading font-semibold text-lg text-text-primary mb-4">Follow Us</h3>
              <p className="text-text-secondary text-sm mb-4">
                See our latest bale openings and customer testimonials on social media.
              </p>
              <div className="flex gap-3">
                <a 
                  href={socialLinks.tiktok} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-bg-primary border border-border-subtle rounded-xl flex items-center justify-center text-text-secondary hover:text-white hover:bg-black hover:border-black transition-all"
                  aria-label="TikTok"
                >
                  <TikTokIcon />
                </a>
                <a 
                  href={socialLinks.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-bg-primary border border-border-subtle rounded-xl flex items-center justify-center text-text-secondary hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* ============ CTA SECTION ============ */}
        <section className="bg-bg-primary border border-border-subtle rounded-2xl p-8 md:p-12 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text-primary mb-4">
            Ready to Grow Your Business?
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto mb-8">
            Join the MITUMBA family today. Browse our catalog and start your journey to financial freedom.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/" className="btn-gold inline-flex items-center justify-center gap-2">
              Browse Catalog <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn-outline-gold">
              Contact Us
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;