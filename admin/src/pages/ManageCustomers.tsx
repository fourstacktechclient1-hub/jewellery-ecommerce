import { useState } from 'react';
import { Search, Filter, Eye, Ban, X, MapPin, Mail, Phone } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  status: 'Active' | 'Blocked';
  joinedDate: string;
}

const mockCustomers: Customer[] = [
  { id: '#CUST1001', name: 'Priya Sharma', email: 'priya.sharma@email.com', phone: '+91 98765 43210', address: 'B-402, Royal Palms, Bandra West, Mumbai, MH', totalOrders: 12, totalSpent: 24560, status: 'Active', joinedDate: '12 Jan 2024' },
  { id: '#CUST1002', name: 'Rahul Verma', email: 'rahul.verma@email.com', phone: '+91 98123 45678', address: '12/A, Connaught Place, New Delhi, DL', totalOrders: 8, totalSpent: 15230, status: 'Active', joinedDate: '24 Feb 2024' },
  { id: '#CUST1003', name: 'Anjali Mehta', email: 'anjali.mehta@email.com', phone: '+91 97654 32109', address: '78, Koramangala 4th Block, Bengaluru, KA', totalOrders: 15, totalSpent: 32890, status: 'Active', joinedDate: '05 Nov 2023' },
  { id: '#CUST1004', name: 'Neha Singh', email: 'neha.singh@email.com', phone: '+91 96543 21098', address: '45, Jubilee Hills, Hyderabad, TS', totalOrders: 3, totalSpent: 4560, status: 'Blocked', joinedDate: '18 Mar 2024' },
  { id: '#CUST1005', name: 'Vikram Iyer', email: 'vikram.iyer@email.com', phone: '+91 95432 10987', address: '22, T. Nagar, Chennai, TN', totalOrders: 7, totalSpent: 13450, status: 'Active', joinedDate: '02 Dec 2023' },
  { id: '#CUST1006', name: 'Karan Malhotra', email: 'karan.malhotra@email.com', phone: '+91 94321 09876', address: '104, Model Town, Ludhiana, PB', totalOrders: 10, totalSpent: 21780, status: 'Active', joinedDate: '14 Aug 2023' },
  { id: '#CUST1007', name: 'Pooja Patel', email: 'pooja.patel@email.com', phone: '+91 93210 98765', address: '56, C.G. Road, Ahmedabad, GJ', totalOrders: 5, totalSpent: 8670, status: 'Blocked', joinedDate: '30 Apr 2024' },
  { id: '#CUST1008', name: 'Sneha Reddy', email: 'sneha.reddy@email.com', phone: '+91 92109 87654', address: '89, Banjara Hills, Hyderabad, TS', totalOrders: 9, totalSpent: 19990, status: 'Active', joinedDate: '19 Jan 2024' },
];

const ManageCustomers = () => {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleStatus = (id: string) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: c.status === 'Active' ? 'Blocked' : 'Active' } : c
      )
    );
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 font-serif">Manage Customers</h1>
        <p className="text-sm text-gray-500 mt-1">View and manage all your customers</p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search customers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium rounded-lg border border-gray-200 transition-colors">
          <Filter className="w-4 h-4 text-gray-500" /> Filter
        </button>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                <th className="py-4 px-6">Customer ID</th>
                <th className="py-4 px-6">Name</th>
                <th className="py-4 px-6">Email</th>
                <th className="py-4 px-6">Total Orders</th>
                <th className="py-4 px-6">Total Spent (₹)</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-4 px-6 font-semibold text-gray-900">{customer.id}</td>
                  <td className="py-4 px-6 font-medium text-gray-900">{customer.name}</td>
                  <td className="py-4 px-6 text-gray-500">{customer.email}</td>
                  <td className="py-4 px-6 font-medium text-gray-800">{customer.totalOrders}</td>
                  <td className="py-4 px-6 font-semibold text-gray-900">
                    ₹{customer.totalSpent.toLocaleString('en-IN')}
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        customer.status === 'Active'
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => setSelectedCustomer(customer)}
                        className="p-1.5 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-100 border border-gray-200 transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleStatus(customer.id)}
                        className={`p-1.5 rounded-full border transition-colors ${
                          customer.status === 'Active'
                            ? 'text-red-500 hover:bg-red-50 border-red-200'
                            : 'text-green-600 hover:bg-green-50 border-green-200'
                        }`}
                        title={customer.status === 'Active' ? 'Block Customer' : 'Activate Customer'}
                      >
                        <Ban className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <span>Showing 1 to {filteredCustomers.length} of 48 customers</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              className="px-2.5 py-1 rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-50"
            >
              &lt;
            </button>
            {[1, 2, 3, 4, 5].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-7 h-7 rounded text-xs font-medium flex items-center justify-center transition-colors ${
                  currentPage === page
                    ? 'bg-amber-600 text-white font-bold'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(Math.min(5, currentPage + 1))}
              className="px-2.5 py-1 rounded border border-gray-200 hover:bg-gray-50"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>

      {/* Customer Detail Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => setSelectedCustomer(null)}
              className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-100">
              <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-800 font-bold font-serif text-xl flex items-center justify-center">
                {selectedCustomer.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 font-serif">{selectedCustomer.name}</h3>
                <span className="text-xs font-semibold text-gray-400">{selectedCustomer.id}</span>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{selectedCustomer.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Phone className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{selectedCustomer.phone}</span>
              </div>
              <div className="flex items-start gap-3 text-gray-700">
                <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{selectedCustomer.address}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-gray-100 bg-gray-50 p-4 rounded-xl">
                <div>
                  <span className="text-xs text-gray-400 block uppercase font-medium">Total Orders</span>
                  <span className="text-lg font-bold text-gray-900">{selectedCustomer.totalOrders} Orders</span>
                </div>
                <div>
                  <span className="text-xs text-gray-400 block uppercase font-medium">Total Spent</span>
                  <span className="text-lg font-bold text-amber-700">
                    ₹{selectedCustomer.totalSpent.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedCustomer(null)}
                className="px-5 py-2 bg-gray-900 text-white rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageCustomers;
