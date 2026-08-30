import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  DollarSign, ShoppingBag, Package, AlertTriangle, Eye, TrendingUp, Minus, MoreVertical, ChevronDown 
} from 'lucide-react';

const salesData = [
  { name: 'May 1', value: 25000 },
  { name: 'May 6', value: 45000 },
  { name: 'May 11', value: 35000 },
  { name: 'May 16', value: 65000 },
  { name: 'May 21', value: 50000 },
  { name: 'May 26', value: 85000 },
  { name: 'May 31', value: 112893 },
];

const topProducts = [
  { id: 1, name: 'Kundan Set', orders: 128, revenue: 24560, image: 'https://images.unsplash.com/photo-1546193430-c2d207739ed7?w=200&q=80' },
  { id: 2, name: 'Solitaire Pearl Ring', orders: 96, revenue: 18230, image: 'https://images.unsplash.com/photo-1605100804763-247f66126e28?w=200&q=80' },
  { id: 3, name: 'AD Diamond Studs', orders: 74, revenue: 12890, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=200&q=80' },
];

const recentOrders = [
  { id: '#1234', customer: 'Priya Sharma', amount: '$120.00', status: 'Pending', date: 'May 31, 2025' },
  { id: '#1235', customer: 'Rahul Verma', amount: '$50.00', status: 'Delivered', date: 'May 31, 2025' },
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 border border-amber-100">
              <DollarSign className="w-6 h-6" />
            </div>
            <div className="text-right">
              <p className="text-gray-500 text-sm font-medium">Total Sales</p>
              <h3 className="text-2xl font-bold text-gray-800">$112k</h3>
            </div>
          </div>
          <div className="flex items-center text-sm z-10">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500 font-medium mr-2">12%</span>
            <span className="text-gray-400">vs last month</span>
          </div>
          <svg className="absolute bottom-0 right-0 w-32 h-16 text-amber-100 opacity-50" viewBox="0 0 100 50" preserveAspectRatio="none">
            <path d="M0 50 Q 25 20 50 30 T 100 10 L 100 50 Z" fill="currentColor" />
            <path d="M0 50 Q 25 20 50 30 T 100 10" fill="none" stroke="#d4af37" strokeWidth="2" />
          </svg>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 border border-orange-100">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div className="text-right">
              <p className="text-gray-500 text-sm font-medium">Total Orders</p>
              <h3 className="text-2xl font-bold text-gray-800">423</h3>
            </div>
          </div>
          <div className="flex items-center text-sm z-10">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500 font-medium mr-2">5%</span>
            <span className="text-gray-400">vs last month</span>
          </div>
          <svg className="absolute bottom-0 right-0 w-32 h-16 text-orange-100 opacity-50" viewBox="0 0 100 50" preserveAspectRatio="none">
            <path d="M0 50 Q 20 40 40 20 T 100 5 L 100 50 Z" fill="currentColor" />
            <path d="M0 50 Q 20 40 40 20 T 100 5" fill="none" stroke="#f97316" strokeWidth="2" />
          </svg>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 border border-gray-200">
              <Package className="w-6 h-6" />
            </div>
            <div className="text-right">
              <p className="text-gray-500 text-sm font-medium">Total Products</p>
              <h3 className="text-2xl font-bold text-gray-800">86</h3>
            </div>
          </div>
          <div className="flex items-center text-sm z-10">
            <Minus className="w-4 h-4 text-gray-400 mr-1" />
            <span className="text-gray-500 font-medium mr-2">No change</span>
          </div>
          <svg className="absolute bottom-0 right-0 w-32 h-16 text-gray-100 opacity-50" viewBox="0 0 100 50" preserveAspectRatio="none">
            <path d="M0 50 Q 25 35 50 35 T 100 35 L 100 50 Z" fill="currentColor" />
            <path d="M0 50 Q 25 35 50 35 T 100 35" fill="none" stroke="#9ca3af" strokeWidth="2" />
          </svg>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-600 border border-yellow-200">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="text-right">
              <p className="text-gray-500 text-sm font-medium">Low Stock Alerts</p>
              <h3 className="text-2xl font-bold text-gray-800">12</h3>
            </div>
          </div>
          <div className="flex items-center text-sm z-10">
            <Minus className="w-4 h-4 text-amber-500 mr-1" />
            <span className="text-gray-500 font-medium mr-2">Action required</span>
          </div>
          <svg className="absolute bottom-0 right-0 w-32 h-16 text-yellow-100 opacity-50" viewBox="0 0 100 50" preserveAspectRatio="none">
            <path d="M0 50 Q 20 40 40 30 T 70 40 T 100 20 L 100 50 Z" fill="currentColor" />
            <path d="M0 50 Q 20 40 40 30 T 70 40 T 100 20" fill="none" stroke="#eab308" strokeWidth="2" />
          </svg>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Overview Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Sales Overview</h3>
            <div className="flex items-center space-x-2">
              <div className="flex items-center px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-600 cursor-pointer hover:bg-gray-50">
                This Month <ChevronDown className="w-4 h-4 ml-2" />
              </div>
              <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#d4af37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Sales']}
                />
                <Area type="monotone" dataKey="value" stroke="#d4af37" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Selling Products */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Top Selling Products</h3>
          </div>
          
          <div className="flex-1 flex flex-col space-y-6">
            {topProducts.map((product, index) => (
              <div key={product.id} className="flex items-center">
                <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold mr-4 shrink-0">
                  {index + 1}
                </div>
                <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover mr-4" />
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-800">{product.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">{product.orders} Orders</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-800">${product.revenue.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="mt-6 w-full text-center text-sm font-medium text-amber-500 hover:text-amber-600">
            View all products &gt;
          </button>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Recent Orders</h3>
          <button className="text-sm font-medium text-amber-500 hover:text-amber-600">
            View all orders &gt;
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer Name</th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4 text-sm font-medium text-gray-800">{order.id}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{order.customer}</td>
                  <td className="py-4 px-4 text-sm font-medium text-gray-800">{order.amount}</td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      order.status === 'Pending' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-green-50 text-green-600 border border-green-100'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        order.status === 'Pending' ? 'bg-amber-500' : 'bg-green-500'
                      }`}></span>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-500">{order.date}</td>
                  <td className="py-4 px-4 text-center">
                    <button className="text-amber-500 hover:text-amber-600 p-1.5 rounded-full hover:bg-amber-50 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
    </div>
  );
};

export default Dashboard;
