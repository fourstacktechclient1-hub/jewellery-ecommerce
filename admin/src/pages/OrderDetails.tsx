import { useState } from 'react';
import { ArrowLeft, MapPin, CreditCard, Calendar, User } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const OrderDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [status, setStatus] = useState('Pending');

  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)]">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <button 
            onClick={() => navigate('/orders')}
            className="mr-4 p-2 text-gray-500 hover:text-amber-500 hover:bg-amber-50 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold text-gray-800">
            Order Details <span className="text-gray-400 font-normal ml-2">#{id || '1234'}</span>
          </h1>
        </div>
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
          status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
          status === 'Shipped' ? 'bg-blue-50 text-blue-600 border-blue-100' :
          status === 'Delivered' ? 'bg-green-50 text-green-600 border-green-100' :
          'bg-gray-50 text-gray-600 border-gray-100'
        }`}>
          <span className={`w-2 h-2 rounded-full mr-2 ${
            status === 'Pending' ? 'bg-amber-500' :
            status === 'Shipped' ? 'bg-blue-500' :
            status === 'Delivered' ? 'bg-green-500' :
            'bg-gray-500'
          }`}></span>
          {status}
        </span>
      </div>

      <div className="flex-1 grid grid-cols-1 gap-6">
        
        {/* Top Details Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
            <div className="p-3 bg-blue-50 text-blue-500 rounded-full">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-800 mb-1">Customer Info</h3>
              <p className="text-sm text-gray-600">Priya Sharma</p>
              <p className="text-sm text-gray-500">priya.s@example.com</p>
              <p className="text-sm text-gray-500">+91 98765 43210</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
            <div className="p-3 bg-amber-50 text-amber-500 rounded-full">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-800 mb-1">Order Info</h3>
              <p className="text-sm text-gray-600">Payment: Credit Card</p>
              <p className="text-sm text-gray-500 flex items-center mt-1">
                <Calendar className="w-3.5 h-3.5 mr-1" /> May 31, 2025
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
            <div className="p-3 bg-green-50 text-green-500 rounded-full">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-800 mb-1">Shipping Address</h3>
              <p className="text-sm text-gray-600">123, Rose Villa</p>
              <p className="text-sm text-gray-500">Bandra West</p>
              <p className="text-sm text-gray-500">Mumbai, Maharashtra 400050</p>
            </div>
          </div>
        </div>

        {/* Ordered Items */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800">Ordered Items</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Item</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Quantity</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <tr className="hover:bg-gray-50/80 transition-colors">
                  <td className="py-4 px-6 flex items-center space-x-4">
                    <img src="https://images.unsplash.com/photo-1546193430-c2d207739ed7?w=100&q=80" alt="Kundan Necklace" className="w-12 h-12 rounded-lg object-cover shadow-sm" />
                    <span className="text-sm font-medium text-gray-800">Kundan Necklace Set</span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">$245.00</td>
                  <td className="py-4 px-6 text-sm font-medium text-gray-800">2</td>
                  <td className="py-4 px-6 text-sm font-semibold text-gray-800 text-right">$490.00</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-end">
            
            {/* Update Status */}
            <div className="mb-6 md:mb-0">
              <label className="block text-sm font-medium text-gray-700 mb-2">Update Order Status</label>
              <div className="flex space-x-3">
                <select 
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-amber-500 bg-white"
                >
                  <option value="Pending">Pending</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
                <button className="px-4 py-2 bg-amber-500 text-white rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors shadow-sm shadow-amber-500/20">
                  Update
                </button>
              </div>
            </div>

            {/* Totals */}
            <div className="w-full md:w-64 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium text-gray-800">$490.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className="font-medium text-gray-800">$15.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tax</span>
                <span className="font-medium text-gray-800">$25.00</span>
              </div>
              <div className="pt-3 border-t border-gray-200 flex justify-between">
                <span className="font-semibold text-gray-800 text-base">Total</span>
                <span className="font-bold text-amber-500 text-lg">$530.00</span>
              </div>
            </div>

          </div>
        </div>
      </div>
      
    </div>
  );
};

export default OrderDetails;
