import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Star, ShieldCheck, Truck, RefreshCw, Award, CheckCircle, Send, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { getProductById, getRelatedProducts, addProductReview } from '../services/mockService';
import type { Product } from '../data/mockData';

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<string | null>(null);

  // Review modal state
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  useEffect(() => {
    if (id) {
      const prod = getProductById(id);
      setProduct(prod);
      if (prod && prod.images.length > 0) {
        setSelectedImage(prod.images[0]);
      }
      window.scrollTo(0, 0);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-cream-100 px-4 text-center">
        <h2 className="text-2xl font-serif text-maroon-800 mb-2">Jewellery Piece Not Found</h2>
        <p className="text-gray-500 text-sm mb-6">The jewellery design you are looking for may have been retired or moved.</p>
        <Link to="/shop" className="px-6 py-3 bg-maroon-800 text-white rounded-lg text-xs uppercase tracking-widest font-semibold">
          Back to Catalogue
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const currentPrice = product.discountPrice || product.price;
  const relatedProducts = getRelatedProducts(product.id, product.categoryId, 4);

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: currentPrice,
      quantity,
      image: product.images[0],
      karat: product.karat,
      material: product.material
    });
    showToast(`Added ${quantity} × "${product.name}" to your cart!`);
  };

  const handleToggleWishlist = () => {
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

  const checkDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.trim().length >= 4) {
      setPincodeResult(`Available! Express Insured Delivery to ${pincode} within 2-4 business days.`);
    } else {
      setPincodeResult('Please enter a valid postal code.');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName.trim() && reviewComment.trim()) {
      addProductReview(product.id, {
        userName: reviewName.trim(),
        rating: reviewRating,
        comment: reviewComment.trim(),
      });
      showToast('Thank you! Your verified review has been published.');
      // Refresh local product state
      setProduct(getProductById(product.id));
      setShowReviewModal(false);
      setReviewName('');
      setReviewComment('');
    }
  };

  return (
    <div className="bg-cream-100 min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6 font-light">
          <Link to="/" className="hover:text-maroon-800">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-maroon-800">Catalogue</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.categoryId}`} className="hover:text-maroon-800 capitalize">
            {product.categoryId}
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate max-w-xs">{product.name}</span>
        </div>

        {/* Main Product Showcase Box */}
        <div className="bg-white rounded-2xl p-6 md:p-12 shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          
          {/* Left: Multi-angle Images Gallery */}
          <div>
            <div className="aspect-square bg-cream-50 rounded-xl overflow-hidden border border-gray-100 relative group">
              <img 
                src={selectedImage || product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              {product.discountPrice && (
                <span className="absolute top-4 left-4 bg-maroon-800 text-white text-xs font-semibold px-3 py-1 tracking-wider uppercase rounded-xs">
                  {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% Discount
                </span>
              )}
            </div>

            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setSelectedImage(img)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedImage === img ? 'border-gold-500 scale-95 shadow-sm' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details & Purchase Actions */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gold-600 font-serif tracking-widest uppercase font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Aura Couture Collection
                </span>
                <span className="text-xs text-gray-400 font-mono">SKU: AJ-{product.id.toUpperCase()}</span>
              </div>

              <h1 className="text-2xl md:text-3xl font-serif text-maroon-800 mb-3 leading-snug">
                {product.name}
              </h1>

              {/* Rating & Review Counter */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center text-gold-500 text-sm">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-800">{product.rating}</span>
                <span className="text-xs text-gray-400">({product.reviewCount} customer reviews)</span>
              </div>

              {/* Pricing Section */}
              <div className="bg-cream-50 p-4 rounded-xl border border-cream-200 mb-6 flex items-baseline gap-3">
                <span className="text-3xl font-bold font-serif text-maroon-800">
                  ${currentPrice.toFixed(2)}
                </span>
                {product.discountPrice && (
                  <>
                    <span className="text-lg text-gray-400 line-through">${product.price.toFixed(2)}</span>
                    <span className="text-xs text-green-700 font-semibold bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                      Save ${(product.price - product.discountPrice).toFixed(2)}
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6 font-light">
                {product.description}
              </p>

              {/* Key Specifications Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8 text-xs">
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <span className="text-gray-400 block mb-0.5">Purity / Karat</span>
                  <strong className="text-gray-800">{product.karat || product.material}</strong>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <span className="text-gray-400 block mb-0.5">Approx Weight</span>
                  <strong className="text-gray-800">{product.weight || '12.4g'}</strong>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <span className="text-gray-400 block mb-0.5">Certification</span>
                  <strong className="text-gray-800">BIS 916 / IGI</strong>
                </div>
              </div>

              {/* Action Buttons: Qty + Add to Cart + Wishlist */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  {/* Quantity Control */}
                  <div className="flex items-center border border-gray-300 rounded-lg h-12 bg-white">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 h-full text-gray-600 hover:bg-cream-100 transition-colors rounded-l-lg cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-4 font-semibold text-charcoal">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-4 h-full text-gray-600 hover:bg-cream-100 transition-colors rounded-r-lg cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <button 
                    onClick={handleAddToCart}
                    className="flex-grow bg-maroon-800 hover:bg-maroon-900 text-white h-12 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all shadow-md cursor-pointer"
                  >
                    Add to Cart • ${(currentPrice * quantity).toFixed(2)}
                  </button>

                  {/* Wishlist Heart */}
                  <button
                    onClick={handleToggleWishlist}
                    className={`h-12 w-12 flex items-center justify-center rounded-lg border transition-all cursor-pointer shrink-0 ${
                      inWishlist 
                        ? 'border-red-500 bg-red-50 text-red-500 shadow-xs' 
                        : 'border-gray-300 text-gray-400 hover:text-red-500 hover:border-red-300'
                    }`}
                    title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs text-green-700">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>In Stock ({product.stock} units available for instant dispatch)</span>
                </div>
              </div>

              {/* Pincode Delivery Checker */}
              <div className="border-t border-gray-100 pt-6 mb-6">
                <span className="text-xs font-semibold text-charcoal block mb-2">Check Delivery & Store Availability:</span>
                <form onSubmit={checkDelivery} className="flex gap-2 max-w-sm">
                  <input 
                    type="text" 
                    placeholder="Enter Postal / ZIP Code" 
                    value={pincode}
                    onChange={e => setPincode(e.target.value)}
                    className="flex-grow border border-gray-300 px-3 py-2 text-xs rounded-lg focus:outline-none focus:border-gold-500"
                  />
                  <button 
                    type="submit" 
                    className="px-4 py-2 bg-charcoal hover:bg-black text-white text-xs font-medium rounded-lg cursor-pointer"
                  >
                    Check
                  </button>
                </form>
                {pincodeResult && (
                  <p className="text-xs text-maroon-800 mt-2 font-medium">{pincodeResult}</p>
                )}
              </div>

              {/* Guarantees Box */}
              <div className="grid grid-cols-2 gap-3 text-xs text-gray-500 bg-cream-50/70 p-4 rounded-xl border border-cream-200">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-gold-600" />
                  <span>BIS Hallmarked Purity</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-gold-600" />
                  <span>Free Insured Transit</span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-gold-600" />
                  <span>Lifetime Exchange</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-gold-600" />
                  <span>15 Days Easy Returns</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Customer Reviews & Feedback Section */}
        <section className="mt-12 bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-100">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-6 mb-8">
            <div>
              <h2 className="text-2xl font-serif text-maroon-800 font-bold">Customer Reviews</h2>
              <p className="text-xs text-gray-500 mt-1">Verified feedback from connoisseurs and patrons</p>
            </div>
            
            <button
              onClick={() => setShowReviewModal(true)}
              className="px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs cursor-pointer flex items-center gap-2"
            >
              <Send className="w-3.5 h-3.5" /> Write a Review
            </button>
          </div>

          {product.reviews && product.reviews.length > 0 ? (
            <div className="space-y-6">
              {product.reviews.map((rev) => (
                <div key={rev.id} className="border-b border-gray-100 pb-6 last:border-none">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-bold text-gray-900 text-sm">{rev.userName}</span>
                      {rev.verifiedPurchase && (
                        <span className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-full border border-green-200">
                          Verified Buyer
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-400">{rev.date}</span>
                  </div>

                  <div className="flex text-gold-500 mb-2">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <p className="text-gray-600 text-xs md:text-sm font-light leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 text-xs mb-3">Be the first to share your thoughts on this exquisite piece.</p>
              <button
                onClick={() => setShowReviewModal(true)}
                className="text-xs text-maroon-800 font-semibold underline hover:text-gold-600"
              >
                Leave your rating & review
              </button>
            </div>
          )}
        </section>

        {/* Related Products Recommendations */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <div className="text-center mb-10">
              <span className="text-gold-600 font-serif text-xs tracking-widest uppercase mb-1 block">You May Also Love</span>
              <h2 className="text-2xl md:text-3xl font-serif text-maroon-800">Complementary Jewels</h2>
              <div className="w-12 h-0.5 bg-gold-500 mx-auto mt-3"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map(relProd => (
                <div key={relProd.id} className="group bg-white rounded-xl overflow-hidden shadow-xs hover:shadow-lg transition-all border border-gray-100 flex flex-col justify-between">
                  <Link to={`/product/${relProd.id}`} className="block relative aspect-square overflow-hidden bg-cream-50">
                    <img 
                      src={relProd.images[0]} 
                      alt={relProd.name} 
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700" 
                    />
                  </Link>
                  <div className="p-4 text-center">
                    <h4 className="text-xs font-serif font-medium text-gray-900 line-clamp-1 mb-1 hover:text-gold-600">
                      <Link to={`/product/${relProd.id}`}>{relProd.name}</Link>
                    </h4>
                    <span className="text-sm font-serif font-bold text-maroon-800">
                      ${(relProd.discountPrice || relProd.price).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>

      {/* Write a Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h3 className="text-lg font-serif text-maroon-800 font-bold">Write Your Review</h3>
              <button onClick={() => setShowReviewModal(false)} className="text-gray-400 hover:text-gray-600 text-sm">
                ✕
              </button>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Eleanor Vance"
                  value={reviewName}
                  onChange={e => setReviewName(e.target.value)}
                  className="w-full border border-gray-300 p-2.5 text-xs rounded-lg focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="cursor-pointer"
                    >
                      <Star className={`w-6 h-6 ${star <= reviewRating ? 'fill-gold-500 text-gold-500' : 'text-gray-300'}`} />
                    </button>
                  ))}
                  <span className="text-xs text-gray-500 font-medium ml-2">{reviewRating} Stars</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Your Review & Comments</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Share details about the shine, craftsmanship, packaging, or fit..."
                  value={reviewComment}
                  onChange={e => setReviewComment(e.target.value)}
                  className="w-full border border-gray-300 p-2.5 text-xs rounded-lg focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="flex-1 py-2.5 border border-gray-300 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-maroon-800 hover:bg-maroon-900 text-white rounded-lg text-xs font-semibold uppercase tracking-wider"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductDetails;
