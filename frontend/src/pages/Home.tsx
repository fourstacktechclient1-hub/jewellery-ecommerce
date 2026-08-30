import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

interface Product {
  id: string;
  name: string;
  price: number;
  discountPrice: number | null;
  images: string[];
  categoryId: string;
}

const Home = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = activeFilter === 'all' 
    ? products.slice(0, 20) 
    : products.filter(p => p.categoryId && p.categoryId.toLowerCase() === activeFilter.toLowerCase()).slice(0, 20);

  const categories = [
    { name: 'Rings', image: 'https://images.unsplash.com/photo-1605100804763-247f66126e28?q=80&w=400&auto=format&fit=crop', link: '/shop?category=rings' },
    { name: 'Earrings', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=400&auto=format&fit=crop', link: '/shop?category=earrings' },
    { name: 'Necklaces', image: 'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=400&auto=format&fit=crop', link: '/shop?category=necklaces' },
    { name: 'Bangles', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=400&auto=format&fit=crop', link: '/shop?category=bangles' },
    { name: 'Pendants', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=400&auto=format&fit=crop', link: '/shop?category=pendants' },
    { name: 'Sets', image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=400&auto=format&fit=crop', link: '/shop?category=sets' },
  ];

  return (
    <div className="bg-cream-100 min-h-screen">
      {/* Hero Banner */}
      <section className="relative w-full h-[60vh] md:h-[80vh] bg-charcoal overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=2000&auto=format&fit=crop" 
          alt="Premium Jewellery Collection" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-32">
          <div className="bg-white/90 p-8 md:p-12 text-center max-w-md shadow-2xl border border-gold-400 backdrop-blur-sm mx-4">
            <h2 className="text-gold-500 font-serif text-sm tracking-[0.3em] uppercase mb-4">Aura Presents</h2>
            <h1 className="text-4xl md:text-5xl font-serif text-maroon-800 mb-6 leading-snug">Floral Bloom</h1>
            <p className="text-gray-600 mb-8 font-light">Embrace the season with our exquisitely crafted diamond and rose gold masterpieces.</p>
            <Link 
              to="/shop" 
              className="inline-block border-2 border-maroon-800 text-maroon-800 px-8 py-3 font-medium uppercase tracking-widest hover:bg-maroon-800 hover:text-white transition-colors text-sm"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Shop by Category - Circular UI */}
      <section className="py-16 bg-cream-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-maroon-800 mb-4">Shop By Category</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto"></div>
            <p className="text-gray-500 mt-4 font-light text-sm md:text-base">Find your perfect match from our curated collections</p>
          </div>

          <div className="flex overflow-x-auto md:justify-center gap-6 pb-6 snap-x hide-scrollbar">
            {categories.map((category) => (
              <Link 
                key={category.name} 
                to={category.link}
                className="flex flex-col items-center group flex-shrink-0 snap-center"
              >
                <div className="w-24 h-24 md:w-36 md:h-36 rounded-full border-2 border-transparent group-hover:border-gold-500 transition-all p-1 mb-3">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
                <span className="text-charcoal font-medium font-serif group-hover:text-gold-600 transition-colors">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tanishq World / Occasions Grid */}
      <section className="py-16 bg-cream-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-maroon-800 mb-4">Aura Occasions</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            <Link to="/shop?category=wedding" className="relative h-64 md:h-96 overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1546193430-c2d207739ed7?q=80&w=800&auto=format&fit=crop" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                alt="Wedding Collection"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8 text-white">
                <h3 className="text-3xl font-serif mb-2">The Wedding Vows</h3>
                <p className="font-light text-sm tracking-wider uppercase flex items-center group-hover:text-gold-400 transition-colors">
                  Explore <span className="ml-2">→</span>
                </p>
              </div>
            </Link>
            <div className="grid grid-rows-2 gap-4 md:gap-8 h-64 md:h-96">
              <Link to="/shop?category=daily" className="relative overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  alt="Daily Wear"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <h3 className="text-2xl font-serif text-white tracking-wide border-y border-white/50 py-2 px-6">Daily Elegance</h3>
                </div>
              </Link>
              <Link to="/shop?category=gifting" className="relative overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800&auto=format&fit=crop" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  alt="Gifting"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <h3 className="text-2xl font-serif text-white tracking-wide border-y border-white/50 py-2 px-6">Gifting Gallery</h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Products with Filter */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif text-maroon-800 mb-4">Featured Collections</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-8"></div>
            
            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-10">
              {['all', 'gold', 'diamond', 'wedding', 'gifting'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`text-sm tracking-wider uppercase font-medium pb-2 border-b-2 transition-colors ${
                    activeFilter === filter ? 'border-gold-500 text-gold-600' : 'border-transparent text-gray-500 hover:text-charcoal'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="group bg-white p-2 md:p-4 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 relative">
                <Link to={`/product/${product.id}`} className="block relative aspect-w-1 aspect-h-1 mb-4 overflow-hidden bg-cream-100">
                  <img 
                    src={product.images[0]} 
                    alt={product.name} 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {product.discountPrice && (
                    <span className="absolute top-2 left-2 bg-maroon-800 text-white text-[10px] font-medium px-2 py-1 tracking-wider uppercase">
                      Offer
                    </span>
                  )}
                </Link>
                <div className="text-center">
                  <h3 className="text-sm font-serif text-charcoal mb-1 hover:text-gold-600 truncate px-2">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                  </h3>
                  <div className="flex justify-center items-center space-x-2 text-sm mt-2">
                    {product.discountPrice ? (
                      <>
                        <span className="text-maroon-800 font-medium">${product.discountPrice}</span>
                        <span className="text-gray-400 line-through text-xs">${product.price}</span>
                      </>
                    ) : (
                      <span className="text-charcoal font-medium">${product.price}</span>
                    )}
                  </div>
                  <button 
                    onClick={() => addToCart({
                      productId: product.id,
                      name: product.name,
                      price: product.discountPrice || product.price,
                      quantity: 1,
                      image: product.images[0]
                    })}
                    className="mt-4 w-full border border-gold-500 text-gold-600 py-2 text-[10px] uppercase tracking-widest font-medium hover:bg-gold-500 hover:text-white transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise Section */}
      <section className="py-12 bg-white border-t border-cream-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-gold-500 rounded-full flex items-center justify-center text-gold-500 font-serif text-xl">100%</div>
              <h4 className="font-serif text-maroon-800 mb-2">Certified Jewellery</h4>
              <p className="text-xs text-gray-500">Hallmarked purity</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-gold-500 rounded-full flex items-center justify-center text-gold-500 font-serif text-xl">∞</div>
              <h4 className="font-serif text-maroon-800 mb-2">Lifetime Exchange</h4>
              <p className="text-xs text-gray-500">Zero deduction</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-gold-500 rounded-full flex items-center justify-center text-gold-500 font-serif text-xl">15</div>
              <h4 className="font-serif text-maroon-800 mb-2">Days Return</h4>
              <p className="text-xs text-gray-500">No questions asked</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-gold-500 rounded-full flex items-center justify-center text-gold-500 font-serif text-xl">🚚</div>
              <h4 className="font-serif text-maroon-800 mb-2">Free Shipping</h4>
              <p className="text-xs text-gray-500">Insured delivery</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
