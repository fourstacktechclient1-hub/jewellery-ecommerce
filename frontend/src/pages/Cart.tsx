import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { Trash2, Tag, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';

const Cart = () => {
  const { 
    items, 
    removeFromCart, 
    updateQuantity, 
    subtotal, 
    totalAmount, 
    appliedCoupon, 
    discountAmount, 
    applyCoupon, 
    removeCoupon 
  } = useCart();
  const { showToast } = useToast();

  const [couponCodeInput, setCouponCodeInput] = useState('');

  const handleApplyCoupon = (codeToApply?: string) => {
    const targetCode = codeToApply || couponCodeInput;
    if (!targetCode.trim()) return;
    const res = applyCoupon(targetCode);
    if (res.success) {
      showToast(res.message);
      setCouponCodeInput('');
    } else {
      showToast(res.message, 'error');
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    showToast('Coupon removed');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center py-16 bg-cream-100 px-4 text-center">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-gold-500 shadow-sm mb-4 border border-gold-200">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-serif text-maroon-800 mb-2">Your Jewellery Bag is Empty</h2>
        <p className="text-gray-500 text-sm mb-8 max-w-sm">Explore our heirloom necklaces, diamond solitaires, and gold bangles to add brilliance to your bag.</p>
        <Link 
          to="/shop" 
          className="bg-maroon-800 hover:bg-maroon-900 text-white px-8 py-3.5 text-xs font-semibold uppercase tracking-widest rounded-lg shadow-md transition-all"
        >
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-cream-100 min-h-screen py-10 md:py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-serif text-maroon-800 mb-8 border-b border-gray-200 pb-4">
          Shopping Bag <span className="text-sm font-sans font-normal text-gray-500">({items.length} {items.length === 1 ? 'creation' : 'creations'})</span>
        </h1>
        
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Cart Items List */}
          <div className="flex-grow space-y-4">
            {items.map(item => (
              <div 
                key={item.productId} 
                className="bg-white p-4 sm:p-6 rounded-2xl shadow-xs border border-gray-100 flex flex-col sm:flex-row items-center gap-5 justify-between"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <Link to={`/product/${item.productId}`} className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-cream-50 shrink-0 border border-gray-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </Link>
                  
                  <div>
                    <h3 className="text-sm sm:text-base font-serif font-semibold text-charcoal hover:text-gold-600 line-clamp-1">
                      <Link to={`/product/${item.productId}`}>{item.name}</Link>
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">{item.karat || item.material || 'BIS 916 Hallmarked'}</p>
                    <span className="text-sm font-semibold text-maroon-800 mt-1 block">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full sm:w-auto sm:gap-8 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                  {/* Quantity */}
                  <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                    <button 
                      onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                      className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 font-semibold text-xs text-charcoal">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Line Total */}
                  <div className="font-serif font-bold text-maroon-800 text-base sm:w-24 text-right">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                  {/* Remove Item */}
                  <button 
                    onClick={() => {
                      removeFromCart(item.productId);
                      showToast(`Removed "${item.name}" from bag`);
                    }}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
              <Link to="/shop" className="hover:text-maroon-800 flex items-center gap-1 font-medium">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary & Coupon Column */}
          <div className="w-full lg:w-96 flex-shrink-0 space-y-6">
            
            {/* Promo Code Box */}
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100">
              <h3 className="font-serif text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Tag className="w-4 h-4 text-gold-600" /> Apply Promo Code
              </h3>

              {appliedCoupon ? (
                <div className="bg-green-50 border border-green-200 p-3 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <span className="font-mono font-bold text-green-800">{appliedCoupon.code}</span>
                    <span className="text-green-700 block text-[11px]">{appliedCoupon.description}</span>
                  </div>
                  <button 
                    onClick={handleRemoveCoupon}
                    className="text-red-600 font-semibold underline text-xs cursor-pointer ml-2"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex gap-2 mb-3">
                    <input 
                      type="text"
                      placeholder="e.g. AURA10"
                      value={couponCodeInput}
                      onChange={e => setCouponCodeInput(e.target.value.toUpperCase())}
                      className="flex-grow border border-gray-300 px-3 py-2 text-xs rounded-lg uppercase font-mono focus:outline-none focus:border-gold-500"
                    />
                    <button 
                      onClick={() => handleApplyCoupon()}
                      className="bg-charcoal hover:bg-black text-white px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] text-gray-400 block mb-1">Available Vouchers:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['AURA10', 'GOLD20', 'WELCOME50'].map(coupon => (
                        <button
                          key={coupon}
                          onClick={() => handleApplyCoupon(coupon)}
                          className="text-[10px] font-mono bg-cream-100 hover:bg-gold-50 border border-gold-300 text-gold-700 px-2 py-1 rounded cursor-pointer transition-colors"
                        >
                          +{coupon}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Order Price Breakdown */}
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 space-y-4">
              <h2 className="text-lg font-serif text-maroon-800 font-bold border-b border-gray-100 pb-3">
                Order Summary
              </h2>
              
              <div className="flex justify-between text-xs text-gray-600">
                <span>Bag Subtotal</span>
                <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              
              {discountAmount > 0 && (
                <div className="flex justify-between text-xs text-green-700 font-medium">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-xs text-gray-600">
                <span>Insured Express Shipping</span>
                <span className="text-green-700 font-semibold uppercase tracking-wider text-[11px]">FREE</span>
              </div>
              
              <div className="flex justify-between text-gray-900 font-bold text-lg border-t border-gray-100 pt-4">
                <span className="font-serif">Estimated Total</span>
                <span className="font-serif text-maroon-800 text-xl">${totalAmount.toFixed(2)}</span>
              </div>

              <Link 
                to="/checkout"
                className="w-full flex items-center justify-center gap-2 bg-maroon-800 hover:bg-maroon-900 text-white py-3.5 text-xs font-semibold uppercase tracking-widest rounded-xl transition-all shadow-md mt-4"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="pt-3 text-[11px] text-gray-400 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-gold-600" />
                <span>256-bit Encrypted Secure Checkout</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
