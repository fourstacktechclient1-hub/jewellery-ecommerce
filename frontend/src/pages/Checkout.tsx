import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight, ShieldCheck, CreditCard, Banknote, Landmark, Lock } from 'lucide-react';

const Checkout = () => {
  const { items, totalAmount, subtotal, discountAmount, appliedCoupon, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  
  const [loading, setLoading] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');

  const [formData, setFormData] = useState({
    firstName: user?.name ? user.name.split(' ')[0] : 'Sophia',
    lastName: user?.name ? user.name.split(' ').slice(1).join(' ') : 'Reynolds',
    email: user?.email || 'sophia@example.com',
    phone: user?.phone || '+1 (555) 234-5678',
    address: user?.address || '742 Evergreen Terrace, Suite 101',
    city: user?.city || 'Beverly Hills',
    zipCode: user?.zipCode || '90210',
    country: user?.country || 'United States',
    cardNumber: '•••• •••• •••• 4242',
    cardExpiry: '08/29',
    cardCvv: '•••'
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        firstName: user.name ? user.name.split(' ')[0] : prev.firstName,
        lastName: user.name ? user.name.split(' ').slice(1).join(' ') : prev.lastName,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
        address: user.address || prev.address,
        city: user.city || prev.city,
        zipCode: user.zipCode || prev.zipCode,
        country: user.country || prev.country
      }));
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate luxury order verification & processing
    setTimeout(() => {
      const orderId = `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
      const newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        total: totalAmount,
        subtotal: subtotal,
        discount: discountAmount,
        couponCode: appliedCoupon?.code || null,
        status: 'Pending',
        paymentMethod: paymentMethod === 'card' ? 'Credit Card (Stripe Verified)' : paymentMethod === 'upi' ? 'Net Banking / UPI' : 'Cash On Delivery',
        shippingAddress: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          zipCode: formData.zipCode,
          country: formData.country
        },
        items: items.map(item => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          karat: item.karat
        }))
      };

      try {
        const stored = localStorage.getItem('aura_placed_orders');
        const existing = stored ? JSON.parse(stored) : [];
        localStorage.setItem('aura_placed_orders', JSON.stringify([newOrder, ...existing]));
      } catch (err) {
        console.error('Failed to store order in localStorage', err);
      }

      setCompletedOrder(newOrder);
      clearCart();
      setLoading(false);
      showToast('Order confirmed! We have initiated crafting & insurance for your jewels.');
    }, 1200);
  };

  if (completedOrder) {
    return (
      <div className="bg-cream-100 min-h-screen py-16 px-4">
        <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 shadow-xl border border-gray-100 text-center rounded-3xl">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 border border-green-200">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          
          <span className="text-gold-600 font-serif text-xs tracking-widest uppercase mb-2 block font-semibold">
            Order Confirmed & Insured
          </span>
          <h1 className="text-3xl md:text-4xl font-serif text-maroon-800 mb-3">Thank You for Your Patronage</h1>
          <p className="text-gray-600 mb-8 font-light text-sm max-w-md mx-auto">
            Your jewellery order has been placed with hallmarked quality assurance. We are preparing your insured luxury package.
          </p>

          <div className="bg-cream-50 p-6 border border-gold-300/60 mb-8 text-left rounded-2xl space-y-3">
            <div className="flex justify-between items-center text-xs border-b border-gold-200/60 pb-3">
              <span className="text-gray-500 uppercase tracking-wider">Order Reference</span>
              <span className="font-mono font-bold text-maroon-800 text-sm">{completedOrder.id}</span>
            </div>
            <div className="flex justify-between items-center text-xs border-b border-gold-200/60 pb-3">
              <span className="text-gray-500">Estimated Delivery</span>
              <span className="font-medium text-gray-800">3 - 5 Business Days (Insured)</span>
            </div>
            <div className="flex justify-between items-center text-xs border-b border-gold-200/60 pb-3">
              <span className="text-gray-500">Payment Status</span>
              <span className="font-semibold text-green-700">{completedOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between items-center text-sm pt-1">
              <span className="font-serif text-gray-800 font-bold">Total Paid</span>
              <span className="font-serif font-bold text-maroon-800 text-lg">${completedOrder.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/my-orders"
              className="flex-1 inline-flex items-center justify-center bg-gold-500 hover:bg-gold-600 text-white px-6 py-3.5 text-xs uppercase tracking-widest font-semibold transition-all shadow-sm rounded-xl"
            >
              Track in My Orders
            </Link>
            <Link
              to="/shop"
              className="flex-1 inline-flex items-center justify-center bg-maroon-800 hover:bg-maroon-900 text-white px-6 py-3.5 text-xs uppercase tracking-widest font-semibold transition-all shadow-sm rounded-xl"
            >
              Continue Shopping <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center py-16 bg-cream-100 px-4 text-center">
        <Package className="w-16 h-16 text-gold-500 mb-4" />
        <h2 className="text-2xl font-serif text-maroon-800 mb-2">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-6 font-light text-sm">Please select your fine jewellery pieces before proceeding to checkout.</p>
        <Link 
          to="/shop" 
          className="bg-maroon-800 hover:bg-maroon-900 text-white px-8 py-3 text-xs uppercase tracking-widest font-semibold rounded-lg shadow-sm transition-all"
        >
          Explore Catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-cream-100 min-h-screen py-10 md:py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-serif text-maroon-800 mb-8 border-b border-gray-200 pb-4">
          Secure Checkout
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-10">
          
          {/* Left Form: Shipping & Payment */}
          <div className="flex-grow space-y-8">
            
            {/* Shipping Address */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xs border border-gray-100">
              <h2 className="text-lg font-serif text-maroon-800 mb-6 flex items-center gap-2 font-bold">
                <ShieldCheck className="w-5 h-5 text-gold-600" /> 1. Shipping & Insured Delivery Details
              </h2>
              
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">First Name</label>
                    <input 
                      required 
                      type="text" 
                      name="firstName" 
                      value={formData.firstName} 
                      onChange={handleChange} 
                      className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-gold-500" 
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">Last Name</label>
                    <input 
                      required 
                      type="text" 
                      name="lastName" 
                      value={formData.lastName} 
                      onChange={handleChange} 
                      className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-gold-500" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">Email (For Order Updates)</label>
                    <input 
                      required 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange} 
                      className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-gold-500" 
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">Contact Phone</label>
                    <input 
                      required 
                      type="tel" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange} 
                      className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-gold-500" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">Street Address</label>
                  <input 
                    required 
                    type="text" 
                    name="address" 
                    value={formData.address} 
                    onChange={handleChange} 
                    className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-gold-500" 
                    placeholder="e.g. 742 Evergreen Terrace, Suite 101" 
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1">
                    <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">City</label>
                    <input 
                      required 
                      type="text" 
                      name="city" 
                      value={formData.city} 
                      onChange={handleChange} 
                      className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-gold-500" 
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">Postal / ZIP Code</label>
                    <input 
                      required 
                      type="text" 
                      name="zipCode" 
                      value={formData.zipCode} 
                      onChange={handleChange} 
                      className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-gold-500" 
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">Country</label>
                    <input 
                      required 
                      type="text" 
                      name="country" 
                      value={formData.country} 
                      onChange={handleChange} 
                      className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-gold-500" 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xs border border-gray-100">
              <h2 className="text-lg font-serif text-maroon-800 mb-6 flex items-center gap-2 font-bold">
                <Lock className="w-5 h-5 text-gold-600" /> 2. Payment Method
              </h2>

              <div className="space-y-3 mb-6">
                <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'card' ? 'border-maroon-800 bg-cream-50/50 shadow-xs' : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="flex items-center gap-3">
                    <input 
                      type="radio" 
                      name="payment" 
                      checked={paymentMethod === 'card'} 
                      onChange={() => setPaymentMethod('card')} 
                      className="accent-maroon-800"
                    />
                    <div>
                      <span className="font-semibold text-xs text-charcoal block">Credit or Debit Card</span>
                      <span className="text-[11px] text-gray-400">Visa, MasterCard, American Express</span>
                    </div>
                  </div>
                  <CreditCard className="w-5 h-5 text-gray-500" />
                </label>

                <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'upi' ? 'border-maroon-800 bg-cream-50/50 shadow-xs' : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="flex items-center gap-3">
                    <input 
                      type="radio" 
                      name="payment" 
                      checked={paymentMethod === 'upi'} 
                      onChange={() => setPaymentMethod('upi')} 
                      className="accent-maroon-800"
                    />
                    <div>
                      <span className="font-semibold text-xs text-charcoal block">Instant Net Banking / UPI</span>
                      <span className="text-[11px] text-gray-400">Direct transfer or QR payment</span>
                    </div>
                  </div>
                  <Landmark className="w-5 h-5 text-gray-500" />
                </label>

                <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'cod' ? 'border-maroon-800 bg-cream-50/50 shadow-xs' : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="flex items-center gap-3">
                    <input 
                      type="radio" 
                      name="payment" 
                      checked={paymentMethod === 'cod'} 
                      onChange={() => setPaymentMethod('cod')} 
                      className="accent-maroon-800"
                    />
                    <div>
                      <span className="font-semibold text-xs text-charcoal block">Cash On Delivery</span>
                      <span className="text-[11px] text-gray-400">Pay on physical delivery at your doorstep</span>
                    </div>
                  </div>
                  <Banknote className="w-5 h-5 text-gray-500" />
                </label>
              </div>

              {/* Card Inputs Simulation */}
              {paymentMethod === 'card' && (
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3 text-xs">
                  <div>
                    <label className="block uppercase tracking-wider font-medium text-gray-600 mb-1">Card Number</label>
                    <input 
                      type="text" 
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      className="w-full border border-gray-300 bg-white p-2.5 rounded-lg font-mono text-xs focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block uppercase tracking-wider font-medium text-gray-600 mb-1">Expires (MM/YY)</label>
                      <input 
                        type="text" 
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleChange}
                        className="w-full border border-gray-300 bg-white p-2.5 rounded-lg font-mono text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block uppercase tracking-wider font-medium text-gray-600 mb-1">CVV / CVC</label>
                      <input 
                        type="password" 
                        name="cardCvv"
                        value={formData.cardCvv}
                        onChange={handleChange}
                        className="w-full border border-gray-300 bg-white p-2.5 rounded-lg font-mono text-xs focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-maroon-800 hover:bg-maroon-900 text-white py-4 font-semibold uppercase tracking-widest text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {loading ? 'Authorizing & Placing Insured Order...' : `Authorize & Place Order • $${totalAmount.toFixed(2)}`}
            </button>

          </div>

          {/* Right Summary Column */}
          <div className="w-full lg:w-96 flex-shrink-0 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 sticky top-28">
              <h2 className="text-lg font-serif text-maroon-800 mb-4 border-b border-gray-100 pb-3 font-bold">
                Order Review ({items.length})
              </h2>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1 mb-4 divide-y divide-gray-50">
                {items.map(item => (
                  <div key={item.productId} className="flex justify-between items-center py-2.5 text-xs">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg border border-gray-100" />
                      <div>
                        <span className="font-serif font-semibold text-charcoal block line-clamp-1 w-36">{item.name}</span>
                        <span className="text-gray-400">Qty: {item.quantity} × ${item.price.toFixed(2)}</span>
                      </div>
                    </div>
                    <span className="font-semibold text-maroon-800 font-serif">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-700 font-semibold">
                    <span>Coupon ({appliedCoupon?.code})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Insured Express Shipping</span>
                  <span className="text-green-700 font-semibold uppercase">Free</span>
                </div>
                <div className="flex justify-between text-gray-900 font-bold text-base border-t border-gray-100 pt-3">
                  <span className="font-serif">Total Payable</span>
                  <span className="font-serif text-maroon-800 text-lg">${totalAmount.toFixed(2)}</span>
                </div>
              </div>

            </div>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Checkout;
