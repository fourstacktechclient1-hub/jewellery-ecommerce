import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, Search, Heart, MapPin, X, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { items } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'All Jewellery', path: '/shop' },
    { name: 'Gold', path: '/shop?category=gold' },
    { name: 'Diamond', path: '/shop?category=diamond' },
    { name: 'Earrings', path: '/shop?category=earrings' },
    { name: 'Rings', path: '/shop?category=rings' },
    { name: 'Wedding', path: '/shop?category=wedding' },
    { name: 'Gifting', path: '/shop?category=gifting' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-cream-100 w-full shadow-sm">
      {/* Top Banner (Optional Promo) */}
      <div className="bg-maroon-800 text-white text-xs text-center py-2 font-medium tracking-widest uppercase">
        Enjoy Free Shipping on Orders Over $500 | Shop the New Collection
      </div>

      {/* Main Header Row */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          
          {/* Mobile Menu Icon & Logo */}
          <div className="flex items-center">
            <button 
              className="md:hidden mr-4 text-charcoal hover:text-gold-500 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <Link to="/" className="text-3xl font-serif text-maroon-800 tracking-wider">
              AURA <span className="text-gold-500">JEWELS</span>
            </Link>
          </div>

          {/* Desktop Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-grow max-w-xl mx-8 relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for gold necklace, diamond rings, bangles..." 
              className="w-full bg-white border border-gray-200 rounded-full py-2.5 px-6 pl-12 pr-10 focus:outline-none focus:border-gold-500 text-sm"
            />
            <button type="submit" className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gold-600">
              <Search className="w-5 h-5" />
            </button>
            {searchQuery && (
              <button 
                type="button" 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          {/* Action Icons */}
          <div className="flex items-center space-x-5 md:space-x-8">
            <Link to="/my-orders" className="hidden md:flex flex-col items-center text-charcoal hover:text-gold-500 transition-colors group">
              <MapPin className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] uppercase tracking-wider font-medium">Orders</span>
            </Link>
            <Link to="/wishlist" className="hidden md:flex flex-col items-center text-charcoal hover:text-gold-500 transition-colors group">
              <Heart className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] uppercase tracking-wider font-medium">Wishlist</span>
            </Link>
            {user ? (
              <div className="flex items-center space-x-3">
                <Link to="/my-orders" className="flex flex-col items-center text-charcoal hover:text-gold-600">
                  <User className="w-5 h-5 mb-1 text-gold-600" />
                  <span className="hidden md:block text-[10px] uppercase tracking-wider font-medium text-maroon-800">
                    {user.name ? user.name.split(' ')[0] : 'User'}
                  </span>
                </Link>
                <button 
                  onClick={() => { logout(); navigate('/'); }}
                  title="Logout"
                  className="text-gray-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="flex flex-col items-center text-charcoal hover:text-gold-500 transition-colors group">
                <User className="w-5 h-5 mb-1 md:mb-1 group-hover:scale-110 transition-transform" />
                <span className="hidden md:block text-[10px] uppercase tracking-wider font-medium">Account</span>
              </Link>
            )}
            <Link to="/cart" className="flex flex-col items-center text-charcoal hover:text-gold-500 transition-colors group relative">
              <div className="relative">
                <ShoppingCart className="w-5 h-5 mb-1 md:mb-1 group-hover:scale-110 transition-transform" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-maroon-800 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                    {itemCount}
                  </span>
                )}
              </div>
              <span className="hidden md:block text-[10px] uppercase tracking-wider font-medium">Cart</span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar (Below Header) */}
        <form onSubmit={handleSearchSubmit} className="mt-4 md:hidden relative">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for jewellery..." 
            className="w-full bg-white border border-gray-200 rounded-full py-2.5 px-6 pl-12 focus:outline-none focus:border-gold-500 text-sm"
          />
          <button type="submit" className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Desktop Navigation (Bottom Tier) */}
      <nav className="hidden md:block border-t border-gray-200 bg-white">
        <div className="container mx-auto px-4 flex justify-center space-x-12 py-3">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="text-sm font-medium text-charcoal hover:text-gold-500 transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-3 left-0 w-0 h-0.5 bg-gold-500 transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black bg-opacity-50 mt-[120px]" onClick={() => setMobileMenuOpen(false)}>
          <div className="bg-white w-3/4 h-full shadow-xl" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col py-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className="px-6 py-4 border-b border-gray-100 text-charcoal font-medium hover:bg-cream-100 hover:text-gold-500"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-4 border-t border-gray-200 pt-4 px-6 space-y-4">
                <Link to="/store-locator" className="flex items-center text-gray-600 hover:text-gold-500" onClick={() => setMobileMenuOpen(false)}>
                  <MapPin className="w-5 h-5 mr-3" /> Find a Store
                </Link>
                <Link to="/wishlist" className="flex items-center text-gray-600 hover:text-gold-500" onClick={() => setMobileMenuOpen(false)}>
                  <Heart className="w-5 h-5 mr-3" /> My Wishlist
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
