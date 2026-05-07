import { useState } from 'react';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';

// Custom Icons for Social Media (since they aren't always in Lucide base)
const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.65-1.62-.99-.67 1.49-1.27 3.07-1.27 4.77 0 1.59.47 3.11 1.27 4.45 1.04 1.76 2.68 3.12 4.56 3.85.62.25 1.28.41 1.95.49v3.92c-1.21-.02-2.42-.15-3.58-.47-1.29-.36-2.51-.94-3.6-1.7-1.81-1.28-3.21-3.08-4.02-5.17-.46-1.2-.7-2.48-.7-3.77 0-1.62.34-3.22 1.01-4.7.95-2.12 2.5-3.95 4.43-5.19-1.13-.82-2.47-1.34-3.85-1.52.02-.84.02-1.68.02-2.52z"/>
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission (Static for now)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been received. We will contact you shortly.`);
    // Reset form
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  // Your Real Data
  const phoneNumber = "0111561781";
  const whatsappLink = `https://wa.me/254${phoneNumber.substring(1)}?text=Hello%20MITUMBA%20Ventures%2C%20I%20have%20an%20inquiry.`;
  const emailAddress = "mitumba@gmail.com";
  const facebookLink = "https://www.facebook.com/profile.php?id=61589098300939&mibextid=rS40aB7S9Ucbxw6v";
  const tiktokLink = "https://www.tiktok.com/@mitumba.ventures";

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-4">
            Get In <span className="text-gold">Touch</span>
          </h1>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Ready to order or have a question? Reach out to us directly or fill out the form below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* ============ CONTACT FORM ============ */}
          <div className="bg-bg-surface border border-border-subtle rounded-2xl p-8">
            <h2 className="font-heading text-2xl font-bold text-text-primary mb-6">
              Send us a Message
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-text-secondary text-sm mb-2">Your Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-bg-primary border border-border-subtle rounded-lg px-4 py-3 text-text-primary focus:border-gold focus:outline-none transition-colors"
                  placeholder="John Kamau"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-text-secondary text-sm mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-bg-primary border border-border-subtle rounded-lg px-4 py-3 text-text-primary focus:border-gold focus:outline-none transition-colors"
                    placeholder="0712 345 678"
                  />
                </div>
                <div>
                  <label className="block text-text-secondary text-sm mb-2">Email (Optional)</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-bg-primary border border-border-subtle rounded-lg px-4 py-3 text-text-primary focus:border-gold focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-text-secondary text-sm mb-2">Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-bg-primary border border-border-subtle rounded-lg px-4 py-3 text-text-primary focus:border-gold focus:outline-none transition-colors resize-none"
                  placeholder="I'm interested in Ladies Bales..."
                />
              </div>

              <button type="submit" className="w-full btn-gold flex items-center justify-center gap-2 py-4">
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>

          {/* ============ CONTACT INFO & MAP ============ */}
          <div className="space-y-8">
            
            {/* Info Cards */}
            <div className="bg-bg-surface border border-border-subtle rounded-2xl p-8 space-y-6">
              
              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin className="text-gold" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-text-primary mb-1">Location</h3>
                  <p className="text-text-secondary">Meru, Kenya</p>
                  <p className="text-text-secondary text-sm mt-1">Visit our warehouse for the best selection.</p>
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <Phone className="text-gold" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-text-primary mb-1">Phone</h3>
                  <a href={`tel:+254${phoneNumber.substring(1)}`} className="text-text-secondary hover:text-gold transition-colors">
                    {phoneNumber}
                  </a>
                  <br />
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-whatsapp hover:underline mt-2">
                    <MessageCircle size={16} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <Mail className="text-gold" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-text-primary mb-1">Email</h3>
                  <a href={`mailto:${emailAddress}`} className="text-text-secondary hover:text-gold transition-colors">
                    {emailAddress}
                  </a>
                </div>
              </div>

            </div>

            {/* Social Media Links */}
            <div className="bg-bg-surface border border-border-subtle rounded-2xl p-8">
              <h3 className="font-heading font-semibold text-lg text-text-primary mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a 
                  href={facebookLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-bg-primary border border-border-subtle rounded-xl flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold transition-all"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
                <a 
                  href={tiktokLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-bg-primary border border-border-subtle rounded-xl flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold transition-all"
                  aria-label="TikTok"
                >
                  <TikTokIcon />
                </a>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-bg-surface border border-border-subtle rounded-2xl overflow-hidden h-64">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127564.89169239755!2d37.59335665!3d0.04627745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18285547f6c9df4f%3A0x81d3f2e5d68c4c75!2sMeru%2C%20Kenya!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(80%) invert(90%) contrast(90%)' }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Luku Best Location Map"
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;