import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Sparkles, Shield, RefreshCw, Truck, Award, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { getProducts, getCategories } from '../services/mockService';

const Home = () => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const categories = getCategories();
  const filteredProducts = getProducts({ categoryId: activeFilter === 'all' ? undefined : activeFilter }).slice(0, 8);

  const handleAddToCart = (product: any) => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.discountPrice || product.price,
      quantity: 1,
      image: product.images[0],
      karat: product.karat,
      material: product.material
    });
    showToast(`Added "${product.name}" to cart!`);
  };

  const handleToggleWishlist = (product: any) => {
    const inWishlist = isInWishlist(product.id);
    toggleWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      discountPrice: product.discountPrice,
      image: product.images[0],
      category: product.categoryId
    });
    showToast(inWishlist ? `Removed from wishlist` : `Added "${product.name}" to wishlist!`);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      showToast('Thank you for subscribing! Your VIP 15% code is WELCOME50');
      setNewsletterEmail('');
    }
  };

  const testimonials = [
    {
      name: 'Princess Gayatri Devi',
      role: 'Royal Patron',
      text: 'The craftsmanship of the Kundan necklace set exceeded all expectations. The hallmarked gold finish and gemstone precision are simply unmatched.',
      rating: 5,
    },
    {
      name: 'Dr. Aarav Mehta',
      role: 'Verified Buyer',
      text: 'Ordered the solitaire diamond ring for our 10th anniversary. Certified sparkle, timely delivery, and the luxury packaging made it memorable.',
      rating: 5,
    },
    {
      name: 'Natasha Kapoor',
      role: 'Fashion Consultant',
      text: 'Aura Jewels balances heritage timelessness with contemporary daily elegance. Their filigree bangles are a constant head-turner.',
      rating: 5,
    }
  ];

  return (
    <div className="bg-cream-100 min-h-screen">
      {/* Hero Banner */}
      <section className="relative w-full min-h-[70vh] md:min-h-[85vh] bg-charcoal overflow-hidden flex items-center">
        <img 
          src="https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=2000&auto=format&fit=crop" 
          alt="Premium Jewellery Collection" 
          className="absolute inset-0 w-full h-full object-cover opacity-75 scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10 py-16">
          <div className="max-w-xl text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-500/20 border border-gold-400/40 rounded-full mb-6 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-gold-300 font-serif text-xs tracking-widest uppercase font-semibold">Festive Couture 2026</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-serif leading-tight mb-6 text-cream-100">
              Timeless Radiance, <br />
              <span className="text-gold-400 italic font-light">Pure Craftsmanship</span>
            </h1>
            
            <p className="text-gray-300 text-sm md:text-base font-light mb-8 leading-relaxed max-w-lg">
              Indulge in BIS 916 hallmarked pure gold, certified VVS natural diamonds, and heirloom polki jewellery crafted for generations.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/shop" 
                className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 text-xs uppercase tracking-widest font-semibold rounded-none shadow-xl transition-all flex items-center gap-2 group"
              >
                Explore All Collections <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/shop?category=wedding" 
                className="border border-white/60 hover:border-gold-400 text-white hover:text-gold-400 px-8 py-4 text-xs uppercase tracking-widest font-semibold backdrop-blur-xs transition-all"
              >
                Bridal Studio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category - Circular UI */}
      <section className="py-16 bg-cream-200 border-b border-cream-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-serif text-xs tracking-widest uppercase mb-1 block">Curated Categories</span>
            <h2 className="text-3xl md:text-4xl font-serif text-maroon-800">Shop By Category</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
          </div>

          <div className="flex overflow-x-auto md:justify-center gap-6 pb-6 snap-x hide-scrollbar">
            {categories.slice(0, 6).map((category) => (
              <Link 
                key={category.id} 
                to={`/shop?category=${category.id}`}
                className="flex flex-col items-center group flex-shrink-0 snap-center text-center"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-transparent group-hover:border-gold-500 transition-all p-1 mb-3 bg-white shadow-sm">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
                <span className="text-charcoal font-medium font-serif text-sm group-hover:text-gold-600 transition-colors">
                  {category.name}
                </span>
                <span className="text-[11px] text-gray-400 font-light">{category.itemCount}+ Designs</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collections with Filter Tabs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-gold-600 font-serif text-xs tracking-widest uppercase mb-1 block">Exquisite Highlights</span>
            <h2 className="text-3xl md:text-4xl font-serif text-maroon-800 mb-4">Featured Jewellery</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-8"></div>
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10">
              {[
                { id: 'all', label: 'All Creations' },
                { id: 'gold', label: 'Gold (22K)' },
                { id: 'diamond', label: 'Diamond Solitaires' },
                { id: 'rings', label: 'Rings' },
                { id: 'earrings', label: 'Earrings' },
                { id: 'necklaces', label: 'Necklaces' },
                { id: 'wedding', label: 'Bridal' },
                { id: 'gifting', label: 'Gifts' },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 text-xs tracking-wider uppercase font-medium rounded-full transition-all cursor-pointer ${
                    activeFilter === filter.id 
                      ? 'bg-maroon-800 text-white shadow-md' 
                      : 'bg-cream-100 text-gray-600 hover:bg-cream-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map(product => {
              const inWishlist = isInWishlist(product.id);
              return (
                <div 
                  key={product.id} 
                  className="group bg-white rounded-xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col justify-between relative"
                >
                  {/* Wishlist Button */}
                  <button
                    onClick={() => handleToggleWishlist(product)}
                    className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-colors cursor-pointer ${
                      inWishlist ? 'bg-red-50 text-red-500 shadow-sm' : 'bg-white/80 text-gray-400 hover:text-red-500'
                    }`}
                    title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart className={`h-4 w-4 ${inWishlist ? 'fill-current' : ''}`} />
                  </button>

                  {/* Product Image Link */}
                  <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-cream-50">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                    />
                    {product.discountPrice && (
                      <span className="absolute top-3 left-3 bg-maroon-800 text-white text-[10px] font-semibold px-2.5 py-1 tracking-wider uppercase rounded-xs">
                        {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                      </span>
                    )}
                    {product.isBestseller && !product.discountPrice && (
                      <span className="absolute top-3 left-3 bg-gold-500 text-white text-[10px] font-semibold px-2.5 py-1 tracking-wider uppercase rounded-xs">
                        Bestseller
                      </span>
                    )}
                  </Link>

                  {/* Product Details */}
                  <div className="p-4 flex flex-col flex-grow justify-between text-center">
                    <div>
                      <div className="flex items-center justify-center gap-1 text-gold-500 text-xs mb-1">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="font-semibold">{product.rating}</span>
                        <span className="text-gray-400 text-[10px]">({product.reviewCount})</span>
                      </div>
                      
                      <h3 className="text-sm font-serif text-charcoal mb-1 line-clamp-1 hover:text-gold-600 transition-colors">
                        <Link to={`/product/${product.id}`}>{product.name}</Link>
                      </h3>
                      <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-2 font-light">
                        {product.karat || product.material}
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-center items-center space-x-2 text-sm mb-3">
                        {product.discountPrice ? (
                          <>
                            <span className="text-maroon-800 font-bold text-base font-serif">${product.discountPrice}</span>
                            <span className="text-gray-400 line-through text-xs">${product.price}</span>
                          </>
                        ) : (
                          <span className="text-charcoal font-bold text-base font-serif">${product.price}</span>
                        )}
                      </div>

                      <button 
                        onClick={() => handleAddToCart(product)}
                        className="w-full bg-cream-100 hover:bg-maroon-800 text-maroon-800 hover:text-white py-2.5 text-[11px] uppercase tracking-widest font-semibold border border-maroon-800/20 hover:border-transparent transition-all rounded-lg cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 border-2 border-maroon-800 text-maroon-800 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest hover:bg-maroon-800 hover:text-white transition-all rounded-none"
            >
              View Full Catalogue ({getProducts().length} Designs) <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Occasions / World of Aura Grid */}
      <section className="py-16 bg-cream-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-serif text-xs tracking-widest uppercase mb-1 block">Occasions of Joy</span>
            <h2 className="text-3xl md:text-4xl font-serif text-maroon-800">Celebrations Crafted In Gold</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to="/shop?category=wedding" className="relative h-80 md:h-[420px] rounded-2xl overflow-hidden group shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1546193430-c2d207739ed7?q=80&w=1000&auto=format&fit=crop" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                alt="The Wedding Grandeur"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-8 text-white">
                <span className="text-gold-400 text-xs uppercase tracking-widest font-semibold mb-2">Heritage Bridal</span>
                <h3 className="text-3xl font-serif mb-2">The Royal Wedding Suite</h3>
                <p className="text-gray-300 text-xs md:text-sm font-light mb-4 max-w-md">Bespoke uncut Polki necklaces, chandelier jhumkas, and temple jewellery heirlooms.</p>
                <span className="font-semibold text-xs tracking-widest uppercase flex items-center text-gold-400 group-hover:underline">
                  Explore Bridal Collection →
                </span>
              </div>
            </Link>

            <div className="grid grid-rows-2 gap-6 h-80 md:h-[420px]">
              <Link to="/shop?category=daily" className="relative rounded-2xl overflow-hidden group shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  alt="Daily Elegance"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center p-8 text-white">
                  <span className="text-gold-400 text-xs uppercase tracking-widest font-semibold mb-1">Everyday Radiance</span>
                  <h3 className="text-2xl font-serif text-white mb-2">Daily Elegance</h3>
                  <span className="text-xs text-gray-300 font-light group-hover:text-gold-300">Lightweight 18K pendants & rings →</span>
                </div>
              </Link>

              <Link to="/shop?category=gifting" className="relative rounded-2xl overflow-hidden group shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800&auto=format&fit=crop" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  alt="Gifting"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center p-8 text-white">
                  <span className="text-gold-400 text-xs uppercase tracking-widest font-semibold mb-1">Luxury Keepsakes</span>
                  <h3 className="text-2xl font-serif text-white mb-2">Gifting Gallery</h3>
                  <span className="text-xs text-gray-300 font-light group-hover:text-gold-300">Packed in velvet wooden keepsake box →</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews / Testimonials */}
      <section className="py-16 bg-cream-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-serif text-xs tracking-widest uppercase mb-1 block">Patron Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-serif text-maroon-800">Stories of Trust & Delight</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="flex text-gold-500 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm italic font-serif leading-relaxed mb-6">"{t.text}"</p>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-gray-900 text-sm">{t.name}</h4>
                  <span className="text-xs text-gold-600 font-medium">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Guarantee Badges */}
      <section className="py-12 bg-white border-t border-cream-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 mb-4 border-2 border-gold-500/40 rounded-full flex items-center justify-center text-gold-600 bg-cream-100">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-maroon-800 font-semibold mb-1 text-sm md:text-base">100% Certified</h4>
              <p className="text-xs text-gray-500">BIS 916 Hallmarked & IGI Certified</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 mb-4 border-2 border-gold-500/40 rounded-full flex items-center justify-center text-gold-600 bg-cream-100">
                <RefreshCw className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-maroon-800 font-semibold mb-1 text-sm md:text-base">Lifetime Exchange</h4>
              <p className="text-xs text-gray-500">Guaranteed buyback policy</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-14 h-14 mb-4 border-2 border-gold-500/40 rounded-full flex items-center justify-center text-gold-600 bg-cream-100">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-maroon-800 font-semibold mb-1 text-sm md:text-base">15-Day Return</h4>
              <p className="text-xs text-gray-500">No questions asked refund</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-14 h-14 mb-4 border-2 border-gold-500/40 rounded-full flex items-center justify-center text-gold-600 bg-cream-100">
                <Truck className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-maroon-800 font-semibold mb-1 text-sm md:text-base">Insured Shipping</h4>
              <p className="text-xs text-gray-500">Free, fully insured transit</p>
            </div>
          </div>
        </div>
      </section>

      {/* VIP Newsletter Section */}
      <section className="py-16 bg-maroon-900 text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <span className="text-gold-400 font-serif text-xs tracking-widest uppercase mb-2 block">VIP Privilege Club</span>
          <h2 className="text-3xl font-serif mb-4">Join the Aura Inner Circle</h2>
          <p className="text-gray-300 font-light text-sm mb-8">
            Subscribe to receive private preview invitations, invitations to high-jewellery showcases, and an exclusive 15% welcome voucher.
          </p>

          {subscribed ? (
            <div className="bg-gold-500/20 border border-gold-400/50 p-4 rounded-xl text-gold-300 text-sm">
              ✨ You are now subscribed to the Aura VIP Club! Use code <strong className="text-white font-mono">WELCOME50</strong> on your first order.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                className="flex-grow px-5 py-3.5 bg-white/10 border border-white/20 rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:border-gold-400"
              />
              <button 
                type="submit"
                className="bg-gold-500 hover:bg-gold-600 text-white px-6 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors shadow-md cursor-pointer shrink-0"
              >
                Join Now
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
