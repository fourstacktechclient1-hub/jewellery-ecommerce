import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Heart, Star, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { getProducts, getCategories } from '../services/mockService';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('search') || '';

  const [selectedMaterial, setSelectedMaterial] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<'under500' | '500to1500' | 'over1500' | null>(null);
  const [sortOption, setSortOption] = useState<'recommended' | 'lowToHigh' | 'highToLow' | 'rating' | 'newArrivals'>('recommended');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const categories = getCategories();

  const displayedProducts = useMemo(() => {
    return getProducts({
      categoryId: categoryFilter === 'all' ? null : categoryFilter,
      search: searchQuery || null,
      material: selectedMaterial === 'all' ? null : selectedMaterial,
      priceRange: priceFilter,
      sort: sortOption
    });
  }, [categoryFilter, searchQuery, selectedMaterial, priceFilter, sortOption]);

  const handleCategoryChange = (catId: string) => {
    const params = new URLSearchParams(searchParams);
    if (catId === 'all') {
      params.delete('category');
    } else {
      params.set('category', catId);
    }
    setSearchParams(params);
  };

  const clearAllFilters = () => {
    setSelectedMaterial('all');
    setPriceFilter(null);
    setSortOption('recommended');
    const params = new URLSearchParams();
    setSearchParams(params);
  };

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

  const currentCategoryName = categories.find(c => c.id === categoryFilter)?.name || (categoryFilter !== 'all' ? categoryFilter : 'All Jewellery');

  return (
    <div className="bg-cream-100 min-h-screen">
      {/* Banner */}
      <div className="bg-maroon-900 py-10 text-center text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <span className="text-gold-400 font-serif text-xs tracking-widest uppercase mb-1 block">Aura Fine Jewellery</span>
          <h1 className="text-3xl md:text-4xl font-serif tracking-wider capitalize">
            {searchQuery ? `Search Results: "${searchQuery}"` : currentCategoryName}
          </h1>
          <p className="text-gold-300/80 mt-2 text-xs md:text-sm font-light max-w-lg mx-auto">
            Discover {displayedProducts.length} certified masterpieces handcrafted with hallmarked purity.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        
        {/* Mobile Filter & Sort Bar */}
        <div className="md:hidden flex justify-between items-center bg-white p-3 rounded-lg shadow-xs mb-6 border border-gray-200">
          <button 
            onClick={() => setMobileFilterOpen(true)}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal"
          >
            <SlidersHorizontal className="w-4 h-4 text-gold-600" /> Filters
          </button>
          
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <ArrowUpDown className="w-3.5 h-3.5" />
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as any)}
              className="bg-transparent text-xs font-medium focus:outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="newArrivals">New Arrivals</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Desktop Filters Sidebar */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 sticky top-28 space-y-8">
              
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="text-lg font-serif text-maroon-800 font-semibold">Refine By</h3>
                {(categoryFilter !== 'all' || selectedMaterial !== 'all' || priceFilter !== null || searchQuery) && (
                  <button onClick={clearAllFilters} className="text-xs text-maroon-800 hover:text-gold-600 underline cursor-pointer">
                    Clear All
                  </button>
                )}
              </div>

              {/* Categories */}
              <div>
                <h4 className="font-semibold text-charcoal mb-3 text-xs uppercase tracking-wider">Categories</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <button
                      onClick={() => handleCategoryChange('all')}
                      className={`w-full text-left py-1 text-xs transition-colors flex justify-between ${
                        categoryFilter === 'all' ? 'text-maroon-800 font-bold' : 'text-gray-600 hover:text-gold-600'
                      }`}
                    >
                      <span>All Collections</span>
                      <span className="text-gray-400 text-[11px]">{getProducts().length}</span>
                    </button>
                  </li>
                  {categories.map((cat) => (
                    <li key={cat.id}>
                      <button
                        onClick={() => handleCategoryChange(cat.id)}
                        className={`w-full text-left py-1 text-xs transition-colors flex justify-between ${
                          categoryFilter === cat.id ? 'text-maroon-800 font-bold' : 'text-gray-600 hover:text-gold-600'
                        }`}
                      >
                        <span>{cat.name}</span>
                        <span className="text-gray-400 text-[11px]">{cat.itemCount}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Material */}
              <div className="border-t border-gray-100 pt-6">
                <h4 className="font-semibold text-charcoal mb-3 text-xs uppercase tracking-wider">Metal & Stone</h4>
                <div className="space-y-2 text-xs">
                  {['all', 'Gold', 'Diamond', 'Platinum', 'Rose Gold'].map((mat) => (
                    <label key={mat} className="flex items-center gap-2 text-gray-600 cursor-pointer hover:text-charcoal">
                      <input
                        type="radio"
                        name="material"
                        checked={selectedMaterial.toLowerCase() === mat.toLowerCase()}
                        onChange={() => setSelectedMaterial(mat)}
                        className="accent-maroon-800"
                      />
                      <span>{mat === 'all' ? 'All Materials' : mat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="border-t border-gray-100 pt-6">
                <h4 className="font-semibold text-charcoal mb-3 text-xs uppercase tracking-wider">Price Range</h4>
                <div className="space-y-2 text-xs">
                  {[
                    { id: null, label: 'All Prices' },
                    { id: 'under500', label: 'Under $500' },
                    { id: '500to1500', label: '$500 - $1,500' },
                    { id: 'over1500', label: 'Over $1,500' },
                  ].map((range) => (
                    <label key={String(range.id)} className="flex items-center gap-2 text-gray-600 cursor-pointer hover:text-charcoal">
                      <input
                        type="radio"
                        name="priceRange"
                        checked={priceFilter === range.id}
                        onChange={() => setPriceFilter(range.id as any)}
                        className="accent-maroon-800"
                      />
                      <span>{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>
          </aside>

          {/* Product Grid Area */}
          <main className="flex-grow">
            
            {/* Top Toolbar */}
            <div className="hidden md:flex justify-between items-center bg-white p-4 rounded-xl shadow-xs border border-gray-100 mb-6">
              <span className="text-gray-500 text-xs tracking-wide">
                Showing <strong className="text-charcoal">{displayedProducts.length}</strong> creations
                {searchQuery && <span> for "<em>{searchQuery}</em>"</span>}
              </span>
              
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Sort:</span>
                <select 
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as any)}
                  className="border border-gray-200 bg-cream-50 text-xs py-2 px-3 rounded-lg focus:outline-none focus:border-gold-500"
                >
                  <option value="recommended">Featured / Recommended</option>
                  <option value="lowToHigh">Price: Low to High</option>
                  <option value="highToLow">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newArrivals">New Arrivals</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {displayedProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {displayedProducts.map(product => {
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

                      {/* Product Image */}
                      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-cream-50">
                        <img 
                          src={product.images[0]} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                        />
                        {product.discountPrice && (
                          <span className="absolute top-3 left-3 bg-maroon-800 text-white text-[10px] font-semibold px-2 py-0.5 tracking-wider uppercase rounded-xs">
                            {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                          </span>
                        )}
                        {product.isNewArrival && !product.discountPrice && (
                          <span className="absolute top-3 left-3 bg-gold-600 text-white text-[10px] font-semibold px-2 py-0.5 tracking-wider uppercase rounded-xs">
                            New
                          </span>
                        )}
                      </Link>

                      {/* Info & CTA */}
                      <div className="p-4 flex flex-col flex-grow justify-between text-center">
                        <div>
                          <div className="flex items-center justify-center gap-1 text-gold-500 text-xs mb-1">
                            <Star className="w-3.5 h-3.5 fill-current" />
                            <span className="font-semibold">{product.rating}</span>
                            <span className="text-gray-400 text-[10px]">({product.reviewCount})</span>
                          </div>

                          <h3 className="text-xs md:text-sm font-serif text-charcoal mb-1 line-clamp-1 hover:text-gold-600 transition-colors">
                            <Link to={`/product/${product.id}`}>{product.name}</Link>
                          </h3>

                          <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-2 font-light">
                            {product.karat || product.material}
                          </p>
                        </div>

                        <div>
                          <div className="flex justify-center items-center space-x-2 text-sm mb-3">
                            {product.discountPrice ? (
                              <>
                                <span className="text-maroon-800 font-bold text-sm md:text-base font-serif">${product.discountPrice}</span>
                                <span className="text-gray-400 line-through text-xs">${product.price}</span>
                              </>
                            ) : (
                              <span className="text-charcoal font-bold text-sm md:text-base font-serif">${product.price}</span>
                            )}
                          </div>

                          <button 
                            onClick={() => handleAddToCart(product)}
                            className="w-full bg-cream-100 hover:bg-maroon-800 text-maroon-800 hover:text-white py-2 text-[10px] md:text-xs uppercase tracking-widest font-semibold border border-maroon-800/20 hover:border-transparent transition-all rounded-lg cursor-pointer"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center max-w-md mx-auto shadow-sm border border-gray-100">
                <h3 className="text-lg font-serif text-maroon-800 font-semibold mb-2">No matching jewellery found</h3>
                <p className="text-xs text-gray-500 mb-6 font-light">
                  Try adjusting your filters or search keywords to explore more pieces.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 bg-maroon-800 text-white rounded-lg text-xs font-semibold uppercase tracking-wider"
                >
                  Clear All Filters
                </button>
              </div>
            )}

          </main>

        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
          <div className="bg-white w-4/5 max-w-xs h-full p-6 overflow-y-auto space-y-6">
            <div className="flex justify-between items-center border-b border-gray-100 pb-4">
              <h3 className="font-serif text-lg text-maroon-800 font-bold">Filter Options</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-1 text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h4 className="font-semibold text-xs uppercase tracking-wider mb-2">Categories</h4>
              <div className="space-y-1 text-xs">
                <button
                  onClick={() => { handleCategoryChange('all'); setMobileFilterOpen(false); }}
                  className={`block w-full text-left py-1.5 ${categoryFilter === 'all' ? 'font-bold text-maroon-800' : 'text-gray-600'}`}
                >
                  All Jewellery
                </button>
                {categories.map(c => (
                  <button
                    key={c.id}
                    onClick={() => { handleCategoryChange(c.id); setMobileFilterOpen(false); }}
                    className={`block w-full text-left py-1.5 ${categoryFilter === c.id ? 'font-bold text-maroon-800' : 'text-gray-600'}`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <button
                onClick={() => { clearAllFilters(); setMobileFilterOpen(false); }}
                className="w-full py-2.5 bg-maroon-800 text-white text-xs font-semibold uppercase tracking-wider rounded-lg"
              >
                Reset & Apply
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Shop;
