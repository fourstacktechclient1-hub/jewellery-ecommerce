import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2 } from 'lucide-react';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalAmount } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center py-12">
        <h2 className="text-2xl font-serif text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any beautiful pieces yet.</p>
        <Link 
          to="/shop" 
          className="bg-gold-500 text-white px-8 py-3 font-medium uppercase tracking-wider hover:bg-gold-600 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif text-gray-900 mb-8 tracking-wide border-b border-gray-200 pb-4">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-grow">
          {items.map(item => (
            <div key={item.productId} className="flex flex-col sm:flex-row items-center py-6 border-b border-gray-100 gap-6">
              <Link to={`/product/${item.productId}`} className="w-24 h-24 flex-shrink-0 bg-gray-100">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </Link>
              
              <div className="flex-grow text-center sm:text-left">
                <h3 className="text-lg font-medium text-gray-900 hover:text-gold-500">
                  <Link to={`/product/${item.productId}`}>{item.name}</Link>
                </h3>
                <p className="text-gray-500 mt-1">${item.price}</p>
              </div>

              <div className="flex items-center border border-gray-300">
                <button 
                  onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-50"
                >-</button>
                <span className="px-4 py-1 font-medium text-gray-900">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-50"
                >+</button>
              </div>

              <div className="text-right font-medium text-gray-900 w-24">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              <button 
                onClick={() => removeFromCart(item.productId)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        <div className="w-full lg:w-96 flex-shrink-0">
          <div className="bg-gray-50 p-6 rounded-sm">
            <h2 className="text-xl font-serif text-gray-900 mb-6 border-b border-gray-200 pb-4">Order Summary</h2>
            
            <div className="flex justify-between text-gray-600 mb-4">
              <span>Subtotal</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between text-gray-600 mb-6">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            
            <div className="flex justify-between text-gray-900 font-medium text-lg border-t border-gray-200 pt-4 mb-8">
              <span>Total</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>

            <Link 
              to="/checkout"
              className="block w-full text-center bg-gray-900 text-white px-8 py-3 font-medium uppercase tracking-wider hover:bg-black transition-colors"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
