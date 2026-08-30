import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, Clock, CheckCircle2, ChevronRight, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CustomerOrder {
  id: string;
  date: string;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: OrderItem[];
}

const mockCustomerOrders: CustomerOrder[] = [
  {
    id: 'ORD-9TBD927',
    date: 'August 26, 2026',
    total: 850.00,
    status: 'Pending',
    items: [
      { name: '22k Gold Bangle', price: 850.00, quantity: 1, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=200&q=80' }
    ]
  },
  {
    id: 'ORD-8KLA142',
    date: 'August 14, 2026',
    total: 334.00,
    status: 'Delivered',
    items: [
      { name: 'Kundan Necklace Set', price: 245.00, quantity: 1, image: 'https://images.unsplash.com/photo-1546193430-c2d207739ed7?w=200&q=80' },
      { name: 'Solitaire Pearl Ring', price: 89.00, quantity: 1, image: 'https://images.unsplash.com/photo-1605100804763-247f66126e28?w=200&q=80' }
    ]
  }
];

const MyOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<CustomerOrder[]>(() => {
    try {
      const stored = localStorage.getItem('aura_placed_orders');
      if (stored) {
        return [...JSON.parse(stored), ...mockCustomerOrders];
      }
    } catch {}
    return mockCustomerOrders;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Pending':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200"><Clock className="w-3.5 h-3.5" /> Order Placed (Pending)</span>;
      case 'Shipped':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200"><Package className="w-3.5 h-3.5" /> In Transit (Shipped)</span>;
      case 'Delivered':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200"><CheckCircle2 className="w-3.5 h-3.5" /> Delivered</span>;
      default:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gray-50 text-gray-700 border border-gray-200">{status}</span>;
    }
  };

  return (
    <div className="bg-cream-100 min-h-screen py-10 md:py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link to="/shop" className="text-xs text-gray-500 hover:text-maroon-800 flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
              </Link>
            </div>
            <h1 className="text-3xl font-serif text-maroon-800 font-bold">My Orders & Tracking</h1>
            <p className="text-xs text-gray-500 mt-1">
              {user ? `Logged in as ${user.name || user.email}` : 'Track and review all your jewellery purchases'}
            </p>
          </div>
          
          <Link 
            to="/shop" 
            className="px-5 py-2.5 bg-maroon-800 hover:bg-maroon-900 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
          >
            Continue Shopping
          </Link>
        </div>

        {/* Orders List */}
        {orders.length > 0 ? (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
                
                {/* Order Header */}
                <div className="flex flex-wrap justify-between items-center gap-4 pb-4 border-b border-gray-100">
                  <div>
                    <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Order ID</span>
                    <h3 className="text-lg font-bold text-gray-900 font-mono mt-0.5">{order.id}</h3>
                    <span className="text-xs text-gray-500 block mt-0.5">Placed on {order.date}</span>
                  </div>
                  <div>{getStatusBadge(order.status)}</div>
                </div>

                {/* Ordered Items */}
                <div className="divide-y divide-gray-50">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        {item.image && (
                          <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover border border-gray-100 shadow-xs" />
                        )}
                        <div>
                          <h4 className="font-serif font-medium text-gray-900 text-sm">{item.name}</h4>
                          <span className="text-xs text-gray-500">Qty: {item.quantity} × ${item.price.toFixed(2)}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-maroon-800 text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="pt-4 border-t border-gray-100 flex flex-wrap justify-between items-center bg-gray-50/50 -mx-6 -mb-6 p-6 rounded-b-2xl">
                  <div className="text-xs text-gray-500">
                    Payment Method: <strong className="text-gray-700">Credit Card / Prepaid</strong>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">Total Paid:</span>
                    <span className="text-xl font-bold text-maroon-800 font-serif">${order.total.toFixed(2)}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center max-w-md mx-auto shadow-sm border border-gray-100">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-serif text-gray-800 font-semibold mb-1">No orders yet</h3>
            <p className="text-xs text-gray-500 mb-6">You haven't placed any orders yet.</p>
            <Link to="/shop" className="px-6 py-2.5 bg-maroon-800 text-white rounded-lg text-xs font-semibold uppercase tracking-wider">
              Start Shopping
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};

export default MyOrders;
