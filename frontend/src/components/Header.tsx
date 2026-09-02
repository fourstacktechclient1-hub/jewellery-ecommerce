import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, Search, Heart, Package, X, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Header = () => {
  const { items } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'All Jewellery', path: '/shop' },
    { name: 'Gold (22K)', path: '/shop?category=gold' },
    { name: 'Diamond Solitaires', path: '/shop?category=diamond' },
    { name: 'Rings', path: '/shop?category=rings' },
    { name: 'Earrings', path: '/shop?category=earrings' },
    { name: 'Necklaces', path: '/shop?category=necklaces' },
    { name: 'Bangles & Kada', path: '/shop?category=bangles' },
    { name: 'Bridal Suite', path: '/shop?category=wedding' },
    { name: 'Gifts', path: '/shop?category=gifting' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-cream-100 w-full shadow-xs border-b border-cream-200">
      {/* Top Banner Announcement */}
      <div className="bg-maroon-900 text-white text-[11px] text-center py-2 font-medium tracking-widest uppercase flex items-center justify-center gap-4 px-4">
        <span>✦ BIS 916 Hallmarked Pure Gold & Certified Diamonds</span>
        <span className="hidden md:inline">|</span>
        <span className="hidden md:inline">Use Code <strong>AURA10</strong> For 10% Off Orders Over $100</span>
        <span className="hidden lg:inline">|</span>
        <span className="hidden lg:inline">Free Insured Global Transit ✦</span>
      </div>

      {/* Main Header Container */}
      <div className="container mx-auto px-4 py-3.5">
        <div className="flex justify-between items-center gap-4">
          
          {/* Mobile Menu & Brand Logo */}
          <div className="flex items-center gap-3">
            <button 
              className="md:hidden text-charcoal hover:text-maroon-800 transition-colors p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            
            <Link to="/" className="flex flex-col">
              <span className="text-2xl md:text-3xl font-serif text-maroon-800 tracking-wider font-bold">
                AURA <span className="text-gold-500 font-light">JEWELS</span>
              </span>
              <span className="text-[9px] text-gold-600 tracking-[0.25em] uppercase -mt-1 font-serif">
                Haute Joaillerie
              </span>
            </Link>
          </div>

          {/* Desktop Search Input */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-grow max-w-lg mx-6 relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for diamond ring, gold necklace, polki jhumkas..." 
              className="w-full bg-white border border-gray-200 rounded-full py-2.5 px-6 pl-11 pr-10 focus:outline-none focus:border-gold-500 text-xs shadow-2xs"
            />
            <button type="submit" className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gold-600">
              <Search className="w-4 h-4" />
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

          {/* User & Navigation Icons */}
          <div className="flex items-center space-x-4 md:space-x-6">
            
            {/* Orders Tracker Link */}
            <Link to="/my-orders" className="hidden md:flex flex-col items-center text-charcoal hover:text-maroon-800 transition-colors group">
              <Package className="w-5 h-5 mb-0.5 group-hover:scale-110 transition-transform text-gray-700" />
              <span className="text-[9px] uppercase tracking-wider font-semibold">Orders</span>
            </Link>

            {/* Wishlist Link */}
            <Link to="/wishlist" className="flex flex-col items-center text-charcoal hover:text-maroon-800 transition-colors group relative">
              <div className="relative">
                <Heart className="w-5 h-5 mb-0.5 group-hover:scale-110 transition-transform text-gray-700" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-red-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                    {wishlistCount}
                  </span>
                )}
              </div>
              <span className="hidden md:block text-[9px] uppercase tracking-wider font-semibold">Wishlist</span>
            </Link>

            {/* User Profile / Login */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link to="/my-orders" className="flex flex-col items-center text-charcoal hover:text-gold-600">
                  <User className="w-5 h-5 mb-0.5 text-gold-600" />
                  <span className="hidden md:block text-[9px] uppercase tracking-wider font-bold text-maroon-800">
                    {user.name ? user.name.split(' ')[0] : 'Patron'}
                  </span>
                </Link>
                <button 
                  onClick={() => { logout(); showToast('Signed out successfully'); navigate('/'); }}
                  title="Logout"
                  className="text-gray-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="flex flex-col items-center text-charcoal hover:text-maroon-800 transition-colors group">
                <User className="w-5 h-5 mb-0.5 group-hover:scale-110 transition-transform text-gray-700" />
                <span className="hidden md:block text-[9px] uppercase tracking-wider font-semibold">Sign In</span>
              </Link>
            )}

            {/* Cart Link */}
            <Link to="/cart" className="flex flex-col items-center text-charcoal hover:text-maroon-800 transition-colors group relative">
              <div className="relative">
                <ShoppingCart className="w-5 h-5 mb-0.5 group-hover:scale-110 transition-transform text-gray-700" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-maroon-800 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden md:block text-[9px] uppercase tracking-wider font-semibold">Bag</span>
            </Link>

          </div>
        </div>

        {/* Mobile Search Bar (Below Brand) */}
        <form onSubmit={handleSearchSubmit} className="mt-3 md:hidden relative">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search gold, diamond, rings, jhumkas..." 
            className="w-full bg-white border border-gray-200 rounded-full py-2 px-5 pl-10 focus:outline-none focus:border-gold-500 text-xs"
          />
          <button type="submit" className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Search className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {/* Desktop Navigation Links (Sub Header) */}
      <nav className="hidden md:block border-t border-gray-200/80 bg-white">
        <div className="container mx-auto px-4 flex justify-center space-x-8 py-2.5">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-maroon-800 transition-colors relative group py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-500 transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)}>
          <div className="bg-white w-4/5 max-w-xs h-full shadow-2xl p-6 overflow-y-auto space-y-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <span className="font-serif text-lg font-bold text-maroon-800">AURA JEWELS</span>
              <button onClick={() => setMobileMenuOpen(false)} className="text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className="block py-2 text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-gold-600 border-b border-gray-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-3 text-xs">
              <Link to="/my-orders" className="flex items-center gap-2 text-gray-700 hover:text-maroon-800" onClick={() => setMobileMenuOpen(false)}>
                <Package className="w-4 h-4 text-gold-600" /> Track My Orders
              </Link>
              <Link to="/wishlist" className="flex items-center gap-2 text-gray-700 hover:text-maroon-800" onClick={() => setMobileMenuOpen(false)}>
                <Heart className="w-4 h-4 text-red-500" /> Saved Wishlist ({wishlistCount})
              </Link>
              <Link to="/about" className="block text-gray-600 hover:text-maroon-800" onClick={() => setMobileMenuOpen(false)}>
                About Our Heritage
              </Link>
              <Link to="/contact" className="block text-gray-600 hover:text-maroon-800" onClick={() => setMobileMenuOpen(false)}>
                Contact Concierge
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
