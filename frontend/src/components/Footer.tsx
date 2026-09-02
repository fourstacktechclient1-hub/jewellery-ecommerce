import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { MapPin, Phone, Mail, Award, ShieldCheck } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      showToast('Thank you! You are now subscribed to Aura Jewels VIP updates.');
      setEmail('');
    }
  };

  return (
    <footer className="bg-charcoal pt-16 pb-8 border-t-4 border-gold-500 text-white">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand Info */}
        <div className="space-y-4">
          <Link to="/" className="inline-block">
            <h3 className="text-2xl font-serif text-gold-400 tracking-wider font-bold">AURA JEWELS</h3>
            <span className="text-[10px] text-gray-400 tracking-[0.2em] uppercase font-serif">Haute Joaillerie</span>
          </Link>
          <p className="text-gray-300 text-xs leading-relaxed font-light">
            Crafting certified 22K pure gold, VVS diamond solitaires, and bespoke bridal heirlooms with supreme precision since 1984.
          </p>
          <div className="flex items-center gap-3 text-xs text-gold-400 font-medium pt-2">
            <Award className="w-4 h-4 shrink-0" />
            <span>BIS 916 & IGI Certified Jewellers</span>
          </div>
        </div>
        
        {/* Collections */}
        <div>
          <h4 className="font-serif text-gold-400 mb-4 uppercase tracking-widest text-xs font-semibold">
            Collections
          </h4>
          <ul className="space-y-2.5 text-xs text-gray-300 font-light">
            <li><Link to="/shop?category=gold" className="hover:text-gold-400 transition-colors">22K Pure Gold Jewels</Link></li>
            <li><Link to="/shop?category=diamond" className="hover:text-gold-400 transition-colors">Diamond Solitaires</Link></li>
            <li><Link to="/shop?category=necklaces" className="hover:text-gold-400 transition-colors">Royal Kundan & Polki Necklaces</Link></li>
            <li><Link to="/shop?category=earrings" className="hover:text-gold-400 transition-colors">Heirloom Jhumkas & Studs</Link></li>
            <li><Link to="/shop?category=rings" className="hover:text-gold-400 transition-colors">Engagement & Cocktail Rings</Link></li>
            <li><Link to="/shop?category=bangles" className="hover:text-gold-400 transition-colors">Filigree Kada & Bracelets</Link></li>
            <li><Link to="/shop?category=wedding" className="hover:text-gold-400 transition-colors">Royal Bridal Troussseau</Link></li>
          </ul>
        </div>

        {/* Concierge & Policies */}
        <div>
          <h4 className="font-serif text-gold-400 mb-4 uppercase tracking-widest text-xs font-semibold">
            Client Concierge
          </h4>
          <ul className="space-y-2.5 text-xs text-gray-300 font-light">
            <li><Link to="/my-orders" className="hover:text-gold-400 transition-colors">Track Order Status</Link></li>
            <li><Link to="/wishlist" className="hover:text-gold-400 transition-colors">Saved Wishlist</Link></li>
            <li><Link to="/about" className="hover:text-gold-400 transition-colors">Our Heritage & Craft</Link></li>
            <li><Link to="/contact" className="hover:text-gold-400 transition-colors">Bespoke Appointments</Link></li>
            <li className="pt-2 text-gray-400 flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-gold-400" /> +1 (555) 123-4567
            </li>
            <li className="text-gray-400 flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-gold-400" /> concierge@aurajewels.com
            </li>
            <li className="text-gray-400 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-gold-400" /> 5th Avenue, New York, NY
            </li>
          </ul>
        </div>

        {/* Newsletter & Club */}
        <div>
          <h4 className="font-serif text-gold-400 mb-4 uppercase tracking-widest text-xs font-semibold">
            VIP Privilege
          </h4>
          <p className="text-gray-300 text-xs mb-4 font-light leading-relaxed">
            Subscribe to receive private preview invitations, invitations to high-jewellery showcases, and private discount vouchers.
          </p>
          <form className="flex flex-col space-y-2" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address" 
              className="px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-gold-400 text-xs text-white placeholder-gray-400"
            />
            <button 
              type="submit"
              className="bg-gold-500 hover:bg-gold-600 text-white px-4 py-2.5 rounded-lg transition-colors text-xs uppercase tracking-widest font-semibold cursor-pointer shadow-sm"
            >
              Subscribe
            </button>
          </form>
          <div className="flex items-center gap-2 text-[11px] text-gray-400 mt-3">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
            <span>100% Privacy. No spam ever.</span>
          </div>
        </div>

      </div>
      
      {/* Bottom Bar */}
      <div className="container mx-auto px-4 mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-400 font-light gap-2">
        <p>&copy; {new Date().getFullYear()} Aura Jewels Inc. All rights reserved. Handcrafted with pride.</p>
        <div className="flex space-x-6">
          <Link to="/about" className="hover:text-gold-400 transition-colors">Heritage</Link>
          <Link to="/contact" className="hover:text-gold-400 transition-colors">Privacy & Terms</Link>
          <Link to="/shop" className="hover:text-gold-400 transition-colors">Catalogue</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
