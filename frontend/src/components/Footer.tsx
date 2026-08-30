import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-charcoal pt-16 pb-8 border-t-4 border-gold-500 text-white">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        <div>
          <h3 className="text-2xl font-serif text-gold-500 tracking-wider mb-6">AURA JEWELS</h3>
          <p className="text-gray-300 text-sm leading-relaxed font-light">
            Discover our exquisite collection of fine and imitation jewellery, crafted to add elegance to your everyday style.
          </p>
        </div>
        
        <div>
          <h4 className="font-serif text-white mb-6 uppercase tracking-widest text-sm">Shop</h4>
          <ul className="space-y-4 text-sm text-gray-400 font-light">
            <li><Link to="/shop?category=necklaces" className="hover:text-gold-500 transition-colors">Necklaces</Link></li>
            <li><Link to="/shop?category=earrings" className="hover:text-gold-500 transition-colors">Earrings</Link></li>
            <li><Link to="/shop?category=rings" className="hover:text-gold-500 transition-colors">Rings</Link></li>
            <li><Link to="/shop?category=bracelets" className="hover:text-gold-500 transition-colors">Bracelets</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-white mb-6 uppercase tracking-widest text-sm">Customer Care</h4>
          <ul className="space-y-4 text-sm text-gray-400 font-light">
            <li><Link to="/contact" className="hover:text-gold-500 transition-colors">Contact Us</Link></li>
            <li><Link to="/shipping" className="hover:text-gold-500 transition-colors">Shipping Policy</Link></li>
            <li><Link to="/returns" className="hover:text-gold-500 transition-colors">Returns & Exchanges</Link></li>
            <li><Link to="/faq" className="hover:text-gold-500 transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-white mb-6 uppercase tracking-widest text-sm">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-6 font-light">Subscribe to receive updates, access to exclusive deals, and more.</p>
          <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="px-4 py-3 w-full bg-white/10 border border-white/20 focus:outline-none focus:border-gold-500 text-sm text-white placeholder-gray-500"
            />
            <button className="bg-gold-500 text-white px-4 py-3 hover:bg-gold-600 transition-colors text-sm uppercase tracking-widest font-medium">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-light">
        <p>&copy; {new Date().getFullYear()} Aura Jewels. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link to="/terms" className="hover:text-gold-500 transition-colors">Terms of Service</Link>
          <Link to="/privacy" className="hover:text-gold-500 transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
