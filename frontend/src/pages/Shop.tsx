import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface Product {
  id: string;
  name: string;
  price: number;
  discountPrice: number | null;
  images: string[];
}

interface Category {
  id: string;
  name: string;
}

const Shop = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortOption, setSortOption] = useState<string>('recommended');
  const [priceFilter, setPriceFilter] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const searchQuery = searchParams.get('search');
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('/api/categories');
        setCategories(response.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (categoryFilter) params.append('categoryId', categoryFilter);
        if (searchQuery) params.append('search', searchQuery);

        const url = `/api/products?${params.toString()}`;
        const response = await axios.get(url);
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [categoryFilter, searchQuery]);

  let displayedProducts = [...products];

  if (priceFilter === 'under100') {
    displayedProducts = displayedProducts.filter(p => (p.discountPrice || p.price) < 100);
  } else if (priceFilter === '100to500') {
    displayedProducts = displayedProducts.filter(p => {
      const pVal = p.discountPrice || p.price;
      return pVal >= 100 && pVal <= 500;
    });
  } else if (priceFilter === 'over500') {
    displayedProducts = displayedProducts.filter(p => (p.discountPrice || p.price) > 500);
  }

  if (sortOption === 'lowToHigh') {
    displayedProducts.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
  } else if (sortOption === 'highToLow') {
    displayedProducts.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center font-serif text-maroon-800 text-lg">Loading Collections...</div>;
  }

  return (
    <div className="bg-cream-100 min-h-screen">
      <div className="bg-maroon-900 py-8 text-center text-white">
        <h1 className="text-3xl font-serif tracking-wider">
          {categoryFilter ? categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1) : searchQuery ? `Search: "${searchQuery}"` : 'All Collections'}
        </h1>
        <p className="text-gold-400 mt-2 text-sm font-light uppercase tracking-widest">Explore our exquisite craftsmanship</p>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <h3 className="text-xl font-serif mb-6 text-maroon-800 tracking-wide border-b border-gray-200 pb-2">Filters</h3>
            
            <div className="mb-8">
              <h4 className="font-medium text-charcoal mb-4 text-sm uppercase tracking-wider">Categories</h4>
              <ul className="space-y-3 text-gray-600 text-sm">
                <li>
                  <Link to="/shop" className={!categoryFilter ? "text-gold-600 font-medium" : "hover:text-gold-500 transition-colors"}>
                    All
                  </Link>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/shop?category=${cat.id}`}
                      className={categoryFilter === cat.id ? "text-gold-600 font-medium" : "hover:text-gold-500 transition-colors"}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-charcoal mb-4 text-sm uppercase tracking-wider">Price</h4>
              <ul className="space-y-3 text-gray-600 text-sm">
                <li>
                  <button onClick={() => setPriceFilter(priceFilter === 'under100' ? null : 'under100')} className={priceFilter === 'under100' ? "text-gold-600 font-medium" : "hover:text-gold-500 transition-colors"}>
                    Under $100
                  </button>
                </li>
                <li>
                  <button onClick={() => setPriceFilter(priceFilter === '100to500' ? null : '100to500')} className={priceFilter === '100to500' ? "text-gold-600 font-medium" : "hover:text-gold-500 transition-colors"}>
                    $100 - $500
                  </button>
                </li>
                <li>
                  <button onClick={() => setPriceFilter(priceFilter === 'over500' ? null : 'over500')} className={priceFilter === 'over500' ? "text-gold-600 font-medium" : "hover:text-gold-500 transition-colors"}>
                    Over $500
                  </button>
                </li>
                {priceFilter && (
                  <li>
                    <button onClick={() => setPriceFilter(null)} className="text-xs text-red-600 underline mt-1">
                      Clear Price Filter
                    </button>
                  </li>
                )}
              </ul>
            </div>
          </div>

        {/* Product Grid */}
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-500 text-sm">{displayedProducts.length} Designs</span>
              <select 
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="border border-gray-300 bg-white text-sm py-2 px-4 focus:outline-none focus:border-gold-500"
              >
                <option value="recommended">Sort By: Recommended</option>
                <option value="lowToHigh">Price: Low to High</option>
                <option value="highToLow">Price: High to Low</option>
              </select>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {displayedProducts.map(product => {
                const inWishlist = isInWishlist(product.id);
                return (
                  <div key={product.id} className="group bg-white p-2 md:p-4 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 relative rounded-lg">
                    <button 
                      onClick={() => toggleWishlist({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        discountPrice: product.discountPrice,
                        image: product.images[0]
                      })}
                      className={`absolute top-4 right-4 z-10 p-1.5 rounded-full transition-colors cursor-pointer ${
                        inWishlist ? 'bg-red-50 text-red-500' : 'bg-white/80 text-gray-300 hover:text-red-500'
                      }`}
                      title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <Heart className={`h-4 w-4 md:h-5 md:w-5 ${inWishlist ? 'fill-current' : ''}`} />
                    </button>
                  <Link to={`/product/${product.id}`} className="block relative aspect-w-1 aspect-h-1 mb-4 overflow-hidden bg-cream-100">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-40 md:h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {product.discountPrice && (
                      <span className="absolute top-2 left-2 bg-maroon-800 text-white text-[10px] md:text-xs font-medium px-2 py-1 tracking-wider uppercase">
                        Offer
                      </span>
                    )}
                  </Link>
                  <div className="text-center">
                    <h3 className="text-sm md:text-base font-serif text-charcoal mb-1 hover:text-gold-600 truncate px-2">
                      <Link to={`/product/${product.id}`}>{product.name}</Link>
                    </h3>
                    <div className="flex justify-center items-center space-x-2 text-sm md:text-base mt-2">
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
                      className="mt-4 w-full border border-gold-500 text-gold-600 py-2 text-[10px] md:text-xs uppercase tracking-widest font-medium hover:bg-gold-500 hover:text-white transition-colors"
                    >
                      Add to Cart
                    </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
