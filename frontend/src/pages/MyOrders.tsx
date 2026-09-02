import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Clock, CheckCircle2, ArrowLeft, XCircle, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
  image?: string;
  karat?: string;
}

interface CustomerOrder {
  id: string;
  date: string;
  total: number;
  subtotal?: number;
  discount?: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  paymentMethod?: string;
  shippingAddress?: any;
  items: OrderItem[];
}

const initialMockOrders: CustomerOrder[] = [
  {
    id: 'ORD-9TBD927',
    date: 'August 28, 2026',
    total: 1299.00,
    status: 'Shipped',
    paymentMethod: 'Credit Card (Stripe)',
    items: [
      { 
        name: 'Eternal Solitaire Diamond Ring', 
        price: 1299.00, 
        quantity: 1, 
        image: 'https://images.unsplash.com/photo-1605100804763-247f66126e28?w=200&q=80',
        karat: '18K White Gold'
      }
    ]
  },
  {
    id: 'ORD-8KLA142',
    date: 'August 14, 2026',
    total: 3600.00,
    status: 'Delivered',
    paymentMethod: 'Net Banking / UPI',
    items: [
      { 
        name: 'Royal Kundan & Polki Choker Necklace', 
        price: 2850.00, 
        quantity: 1, 
        image: 'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?w=200&q=80',
        karat: '22K Solid Gold'
      },
      { 
        name: 'Dazzling Ruby & Diamond Drop Earrings', 
        price: 750.00, 
        quantity: 1, 
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=200&q=80',
        karat: '18K Rose Gold'
      }
    ]
  }
];

const MyOrders = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [orders, setOrders] = useState<CustomerOrder[]>(() => {
    try {
      const stored = localStorage.getItem('aura_placed_orders');
      if (stored) {
        const parsed = JSON.parse(stored);
        return [...parsed, ...initialMockOrders];
      }
    } catch {}
    return initialMockOrders;
  });

  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<CustomerOrder | null>(null);

  const handleCancelOrder = (orderId: string) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status: 'Cancelled' as const } : o);
    setOrders(updated);
    try {
      const stored = localStorage.getItem('aura_placed_orders');
      if (stored) {
        const parsed = JSON.parse(stored).map((o: any) => o.id === orderId ? { ...o, status: 'Cancelled' } : o);
        localStorage.setItem('aura_placed_orders', JSON.stringify(parsed));
      }
    } catch {}
    showToast(`Order ${orderId} has been cancelled.`);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Pending':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200"><Clock className="w-3.5 h-3.5" /> Order Confirmed (In Crafting)</span>;
      case 'Shipped':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200"><Package className="w-3.5 h-3.5" /> Insured In Transit</span>;
      case 'Delivered':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200"><CheckCircle2 className="w-3.5 h-3.5" /> Delivered & Hallmarked</span>;
      case 'Cancelled':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200"><XCircle className="w-3.5 h-3.5" /> Cancelled</span>;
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
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Catalogue
              </Link>
            </div>
            <h1 className="text-3xl font-serif text-maroon-800 font-bold">My Orders & Tracking</h1>
            <p className="text-xs text-gray-500 mt-1">
              {user ? `Logged in as ${user.name || user.email}` : 'Track and review all your luxury jewellery orders'}
            </p>
          </div>
          
          <Link 
            to="/shop" 
            className="px-5 py-2.5 bg-maroon-800 hover:bg-maroon-900 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
          >
            Explore Catalogue
          </Link>
        </div>

        {/* Orders List */}
        {orders.length > 0 ? (
          <div className="space-y-6">
            {orders.map((order) => {
              const isPending = order.status === 'Pending';
              return (
                <div key={order.id} className="bg-white rounded-2xl p-6 shadow-xs border border-gray-100 space-y-6">
                  
                  {/* Order Header */}
                  <div className="flex flex-wrap justify-between items-center gap-4 pb-4 border-b border-gray-100">
                    <div>
                      <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Order Reference</span>
                      <h3 className="text-lg font-bold text-maroon-800 font-mono mt-0.5">{order.id}</h3>
                      <span className="text-xs text-gray-500 block mt-0.5">Placed on {order.date}</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div>{getStatusBadge(order.status)}</div>
                      <button
                        onClick={() => setSelectedInvoiceOrder(order)}
                        className="p-1.5 text-gray-400 hover:text-maroon-800 transition-colors"
                        title="View Order Receipt"
                      >
                        <FileText className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Tracking Timeline */}
                  {order.status !== 'Cancelled' && (
                    <div className="bg-cream-50/70 p-4 rounded-xl border border-cream-200">
                      <span className="text-[11px] font-semibold text-charcoal uppercase tracking-wider block mb-3">
                        Live Delivery Progression:
                      </span>
                      <div className="grid grid-cols-3 md:grid-cols-4 gap-2 text-center text-[11px]">
                        <div className="flex flex-col items-center">
                          <span className="w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-xs mb-1">✓</span>
                          <span className="font-semibold text-gray-800">Confirmed</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mb-1 ${
                            order.status === 'Shipped' || order.status === 'Delivered' ? 'bg-green-600 text-white' : 'bg-gold-500 text-white'
                          }`}>
                            {order.status === 'Shipped' || order.status === 'Delivered' ? '✓' : '2'}
                          </span>
                          <span className="font-semibold text-gray-800">Quality Verified</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mb-1 ${
                            order.status === 'Delivered' ? 'bg-green-600 text-white' : order.status === 'Shipped' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                          }`}>
                            {order.status === 'Delivered' ? '✓' : order.status === 'Shipped' ? '3' : '3'}
                          </span>
                          <span className={order.status === 'Shipped' || order.status === 'Delivered' ? 'font-semibold text-gray-800' : 'text-gray-400'}>
                            Insured Transit
                          </span>
                        </div>
                        <div className="hidden md:flex flex-col items-center">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mb-1 ${
                            order.status === 'Delivered' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
                          }`}>
                            {order.status === 'Delivered' ? '✓' : '4'}
                          </span>
                          <span className={order.status === 'Delivered' ? 'font-semibold text-gray-800' : 'text-gray-400'}>
                            Delivered
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Ordered Items */}
                  <div className="divide-y divide-gray-50">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="py-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          {item.image && (
                            <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover border border-gray-100 shadow-2xs" />
                          )}
                          <div>
                            <h4 className="font-serif font-semibold text-gray-900 text-sm">{item.name}</h4>
                            <span className="text-xs text-gray-500">
                              Qty: {item.quantity} × ${item.price.toFixed(2)}
                              {item.karat && <span className="ml-2 text-gold-600 font-medium">({item.karat})</span>}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-maroon-800 text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Footer */}
                  <div className="pt-4 border-t border-gray-100 flex flex-wrap justify-between items-center bg-gray-50/50 -mx-6 -mb-6 p-6 rounded-b-2xl gap-4">
                    <div className="text-xs text-gray-500">
                      Payment: <strong className="text-gray-700">{order.paymentMethod || 'Credit Card / Prepaid'}</strong>
                    </div>

                    <div className="flex items-center gap-4">
                      {isPending && (
                        <button
                          onClick={() => handleCancelOrder(order.id)}
                          className="text-xs text-red-600 hover:text-red-800 underline font-medium cursor-pointer"
                        >
                          Cancel Order
                        </button>
                      )}
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Total Paid:</span>
                        <span className="text-xl font-bold text-maroon-800 font-serif">${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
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

      {/* Order Receipt Modal */}
      {selectedInvoiceOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <div>
                <h3 className="font-serif text-lg text-maroon-800 font-bold">AURA JEWELS</h3>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Official Purchase Receipt</span>
              </div>
              <button onClick={() => setSelectedInvoiceOrder(null)} className="text-gray-400 hover:text-gray-600 text-sm">
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Invoice No:</span>
                <span className="font-mono font-bold text-gray-900">{selectedInvoiceOrder.id}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Date:</span>
                <span>{selectedInvoiceOrder.date}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Status:</span>
                <span className="font-semibold text-maroon-800">{selectedInvoiceOrder.status}</span>
              </div>
              
              <div className="border-t border-gray-100 pt-3">
                <span className="font-semibold text-gray-800 block mb-2">Purchased Creations:</span>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {selectedInvoiceOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-[11px] text-gray-600">
                      <span>{item.quantity} × {item.name}</span>
                      <span className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-sm text-gray-900">
                <span>Total Amount</span>
                <span className="text-maroon-800 font-serif text-base">${selectedInvoiceOrder.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setSelectedInvoiceOrder(null)}
                className="w-full py-2.5 bg-maroon-800 text-white rounded-lg text-xs font-semibold uppercase tracking-wider"
              >
                Close Receipt
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default MyOrders;
