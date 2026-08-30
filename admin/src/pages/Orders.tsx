import { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  RotateCcw, 
  SlidersHorizontal,
  DollarSign,
  Check
} from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface Order {
  id: string;
  customer: string;
  email?: string;
  date: string;
  rawDate: string; // YYYY-MM-DD for easy filtering
  items: number;
  amount: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
}

const initialOrders: Order[] = [
  { id: '#1234', customer: 'Priya Sharma', email: 'priya@gmail.com', date: 'May 31, 2025', rawDate: '2025-05-31', items: 2, amount: 120.00, status: 'Pending' },
  { id: '#1233', customer: 'Rahul Verma', email: 'rahul@gmail.com', date: 'May 31, 2025', rawDate: '2025-05-31', items: 1, amount: 89.00, status: 'Shipped' },
  { id: '#1232', customer: 'Anjali Mehta', email: 'anjali@gmail.com', date: 'May 30, 2025', rawDate: '2025-05-30', items: 3, amount: 245.00, status: 'Delivered' },
  { id: '#1231', customer: 'Neha Singh', email: 'neha@gmail.com', date: 'May 30, 2025', rawDate: '2025-05-30', items: 2, amount: 150.00, status: 'Pending' },
  { id: '#1230', customer: 'Vikram Iyer', email: 'vikram@gmail.com', date: 'May 29, 2025', rawDate: '2025-05-29', items: 1, amount: 75.00, status: 'Cancelled' },
  { id: '#1229', customer: 'Karan Malhotra', email: 'karan@gmail.com', date: 'May 29, 2025', rawDate: '2025-05-29', items: 4, amount: 320.00, status: 'Delivered' },
  { id: '#1228', customer: 'Pooja Patel', email: 'pooja@gmail.com', date: 'May 28, 2025', rawDate: '2025-05-28', items: 2, amount: 110.00, status: 'Shipped' },
  { id: '#1227', customer: 'Rohan Gupta', email: 'rohan@gmail.com', date: 'May 27, 2025', rawDate: '2025-05-27', items: 1, amount: 195.00, status: 'Delivered' },
  { id: '#1226', customer: 'Sneha Reddy', email: 'sneha@gmail.com', date: 'May 26, 2025', rawDate: '2025-05-26', items: 3, amount: 410.00, status: 'Pending' },
  { id: '#1225', customer: 'Amitabh Sen', email: 'amitabh@gmail.com', date: 'May 25, 2025', rawDate: '2025-05-25', items: 2, amount: 260.00, status: 'Shipped' },
  { id: '#1224', customer: 'Kavita Joshi', email: 'kavita@gmail.com', date: 'May 24, 2025', rawDate: '2025-05-24', items: 1, amount: 65.00, status: 'Cancelled' },
  { id: '#1223', customer: 'Manish Chawla', email: 'manish@gmail.com', date: 'May 23, 2025', rawDate: '2025-05-23', items: 5, amount: 550.00, status: 'Delivered' }
];

const Orders = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [orders] = useState<Order[]>(initialOrders);
  
  // Read initial tab from URL query param (?tab=Pending, ?tab=Delivered, etc.)
  const rawTabParam = searchParams.get('tab') || searchParams.get('status') || 'All';
  const initialTab = rawTabParam.toLowerCase() === 'completed' ? 'Delivered' : rawTabParam;

  // Filtering States
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  
  // Drawer Advanced Filter States
  const [drawerStatus, setDrawerStatus] = useState<string>(initialTab);
  const [minAmount, setMinAmount] = useState<string>('');
  const [maxAmount, setMaxAmount] = useState<string>('');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('date-desc');
  
  // Applied Drawer Filters
  const [appliedFilters, setAppliedFilters] = useState({
    status: initialTab,
    minAmount: '',
    maxAmount: '',
    dateFilter: 'all',
    sortBy: 'date-desc'
  });

  // Sync state when URL searchParams (?tab=...) changes from sidebar or external link
  useEffect(() => {
    const currentParam = searchParams.get('tab') || searchParams.get('status');
    let normalized = 'All';
    if (currentParam) {
      if (currentParam.toLowerCase() === 'completed') normalized = 'Delivered';
      else if (['pending', 'shipped', 'delivered', 'cancelled', 'all'].includes(currentParam.toLowerCase())) {
        normalized = currentParam.charAt(0).toUpperCase() + currentParam.slice(1).toLowerCase();
      } else {
        normalized = currentParam;
      }
    }
    setActiveTab(normalized);
    setDrawerStatus(normalized);
    setAppliedFilters(prev => ({ ...prev, status: normalized }));
  }, [searchParams]);

  // Dynamic tab counts based on current full orders list
  const tabs = useMemo(() => {
    return [
      { name: 'All', count: orders.length },
      { name: 'Pending', count: orders.filter(o => o.status === 'Pending').length },
      { name: 'Shipped', count: orders.filter(o => o.status === 'Shipped').length },
      { name: 'Delivered', count: orders.filter(o => o.status === 'Delivered').length },
      { name: 'Cancelled', count: orders.filter(o => o.status === 'Cancelled').length },
    ];
  }, [orders]);

  // Handle Tab Click & sync URL param
  const handleTabChange = (tabName: string) => {
    setActiveTab(tabName);
    setDrawerStatus(tabName);
    setAppliedFilters(prev => ({ ...prev, status: tabName }));
    if (tabName === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ tab: tabName });
    }
  };

  // Apply Drawer Filters
  const handleApplyDrawerFilters = () => {
    setAppliedFilters({
      status: drawerStatus,
      minAmount,
      maxAmount,
      dateFilter,
      sortBy
    });
    setActiveTab(drawerStatus);
    if (drawerStatus === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ tab: drawerStatus });
    }
    setIsDrawerOpen(false);
  };

  // Reset Drawer Filters
  const handleResetFilters = () => {
    setDrawerStatus('All');
    setMinAmount('');
    setMaxAmount('');
    setDateFilter('all');
    setSortBy('date-desc');
    setAppliedFilters({
      status: 'All',
      minAmount: '',
      maxAmount: '',
      dateFilter: 'all',
      sortBy: 'date-desc'
    });
    setActiveTab('All');
    setSearchTerm('');
    setSearchParams({});
  };

  // Check if any filter is active
  const hasActiveFilters = useMemo(() => {
    return (
      activeTab !== 'All' ||
      appliedFilters.status !== 'All' ||
      appliedFilters.minAmount !== '' ||
      appliedFilters.maxAmount !== '' ||
      appliedFilters.dateFilter !== 'all' ||
      appliedFilters.sortBy !== 'date-desc' ||
      searchTerm !== ''
    );
  }, [activeTab, appliedFilters, searchTerm]);

  // Filter & Sort Logic
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      // 1. Status Filter (Active Tab has highest priority)
      const targetStatus = activeTab !== 'All' ? activeTab : appliedFilters.status;
      if (targetStatus !== 'All' && order.status.toLowerCase() !== targetStatus.toLowerCase()) {
        return false;
      }

      // 2. Search Term Filter
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase().trim();
        const matchesId = order.id.toLowerCase().includes(query);
        const matchesCustomer = order.customer.toLowerCase().includes(query);
        const matchesEmail = order.email?.toLowerCase().includes(query) || false;
        const matchesDate = order.date.toLowerCase().includes(query);
        const matchesAmount = `$${order.amount.toFixed(2)}`.includes(query);
        if (!matchesId && !matchesCustomer && !matchesEmail && !matchesDate && !matchesAmount) {
          return false;
        }
      }

      // 3. Amount Range Filter
      const min = appliedFilters.minAmount ? parseFloat(appliedFilters.minAmount) : null;
      const max = appliedFilters.maxAmount ? parseFloat(appliedFilters.maxAmount) : null;
      if (min !== null && !isNaN(min) && order.amount < min) return false;
      if (max !== null && !isNaN(max) && order.amount > max) return false;

      return true;
    }).sort((a, b) => {
      // 4. Sort logic
      switch (appliedFilters.sortBy) {
        case 'amount-asc':
          return a.amount - b.amount;
        case 'amount-desc':
          return b.amount - a.amount;
        case 'date-asc':
          return a.rawDate.localeCompare(b.rawDate);
        case 'date-desc':
        default:
          return b.rawDate.localeCompare(a.rawDate);
      }
    });
  }, [orders, activeTab, searchTerm, appliedFilters]);

  // Pagination states
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 7;
  const totalPages = Math.ceil(filteredOrders.length / pageSize) || 1;
  const currentOrders = filteredOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'Pending': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Shipped': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Delivered': return 'bg-green-50 text-green-700 border-green-200';
      case 'Cancelled': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getDotColor = (status: string) => {
    switch(status) {
      case 'Pending': return 'bg-amber-500';
      case 'Shipped': return 'bg-blue-500';
      case 'Delivered': return 'bg-green-500';
      case 'Cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col min-h-[calc(100vh-8rem)] relative">
      
      {/* Header & Tabs */}
      <div className="p-6 pb-0 border-b border-gray-100 flex flex-col space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-xl font-semibold text-gray-800">Manage Orders</h1>
            <p className="text-xs text-gray-500 mt-0.5">Track, filter, and manage all customer purchases</p>
          </div>
          {hasActiveFilters && (
            <button 
              onClick={handleResetFilters}
              className="text-xs font-medium text-amber-600 hover:text-amber-700 flex items-center gap-1 bg-amber-50 px-2.5 py-1.5 rounded-lg border border-amber-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear All Filters
            </button>
          )}
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          {/* Tabs */}
          <div className="flex space-x-6 overflow-x-auto w-full md:w-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => handleTabChange(tab.name)}
                className={`pb-4 whitespace-nowrap text-sm font-medium transition-colors border-b-2 cursor-pointer ${
                  activeTab.toLowerCase() === tab.name.toLowerCase() 
                    ? 'border-amber-500 text-amber-600 font-semibold' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.name} <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full ml-1 font-normal">{tab.count}</span>
              </button>
            ))}
          </div>

          {/* Search & Filter Drawer Trigger */}
          <div className="flex items-center space-x-3 pb-4 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search by ID, name, amount..." 
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-8 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-colors"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            
            <button 
              onClick={() => {
                setDrawerStatus(activeTab);
                setMinAmount(appliedFilters.minAmount);
                setMaxAmount(appliedFilters.maxAmount);
                setDateFilter(appliedFilters.dateFilter);
                setSortBy(appliedFilters.sortBy);
                setIsDrawerOpen(true);
              }}
              className={`flex items-center px-3.5 py-2 border rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                hasActiveFilters 
                  ? 'bg-amber-500 text-white border-amber-600 shadow-sm shadow-amber-500/20' 
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <Filter className="w-4 h-4 mr-2" /> 
              Filter
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-white ml-1.5"></span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Active Filter Badges */}
      {hasActiveFilters && (
        <div className="px-6 py-2.5 bg-amber-50/40 border-b border-amber-100/60 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-gray-500 font-medium">Active Filters:</span>
          {activeTab !== 'All' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-amber-200 text-amber-800">
              Status: <strong>{activeTab}</strong>
              <X className="w-3 h-3 cursor-pointer hover:text-red-500" onClick={() => handleTabChange('All')} />
            </span>
          )}
          {(appliedFilters.minAmount || appliedFilters.maxAmount) && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-amber-200 text-amber-800">
              Amount: <strong>${appliedFilters.minAmount || '0'} - ${appliedFilters.maxAmount || '∞'}</strong>
              <X className="w-3 h-3 cursor-pointer hover:text-red-500" onClick={() => {
                setMinAmount('');
                setMaxAmount('');
                setAppliedFilters(prev => ({ ...prev, minAmount: '', maxAmount: '' }));
              }} />
            </span>
          )}
          {appliedFilters.sortBy !== 'date-desc' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-amber-200 text-amber-800">
              Sort: <strong>{appliedFilters.sortBy}</strong>
              <X className="w-3 h-3 cursor-pointer hover:text-red-500" onClick={() => {
                setSortBy('date-desc');
                setAppliedFilters(prev => ({ ...prev, sortBy: 'date-desc' }));
              }} />
            </span>
          )}
          {searchTerm && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-amber-200 text-amber-800">
              Search: <strong>"{searchTerm}"</strong>
              <X className="w-3 h-3 cursor-pointer hover:text-red-500" onClick={() => setSearchTerm('')} />
            </span>
          )}
        </div>
      )}

      {/* Table Content */}
      <div className="flex-1 overflow-x-auto">
        {currentOrders.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer Name</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Items</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {currentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="py-4 px-6 text-sm font-semibold text-gray-800">{order.id}</td>
                  <td className="py-4 px-6 text-sm text-gray-700 font-medium">
                    {order.customer}
                    {order.email && <span className="block text-xs text-gray-400 font-normal">{order.email}</span>}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-500">{order.date}</td>
                  <td className="py-4 px-6 text-sm text-gray-600">{order.items} {order.items === 1 ? 'item' : 'items'}</td>
                  <td className="py-4 px-6 text-sm font-bold text-gray-800">${order.amount.toFixed(2)}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyle(order.status)}`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${getDotColor(order.status)}`}></span>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end">
                      <button 
                        onClick={() => navigate(`/orders/${order.id.replace('#', '')}`)}
                        className="p-1.5 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                        title="View Order Details"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <div className="w-14 h-14 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center mb-3">
              <Search className="w-6 h-6 text-amber-500" />
            </div>
            <h3 className="text-base font-semibold text-gray-800">No {activeTab !== 'All' ? `"${activeTab}"` : ''} orders found</h3>
            <p className="text-xs text-gray-500 max-w-sm mt-1">
              There are no orders matching your current criteria. Try switching tabs or resetting filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 bg-amber-500 text-white rounded-lg text-xs font-medium hover:bg-amber-600 transition-colors shadow-sm cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="p-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        <p className="text-sm text-gray-500">
          Showing <span className="font-semibold text-gray-700">{filteredOrders.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}</span> to{' '}
          <span className="font-semibold text-gray-700">{Math.min(currentPage * pageSize, filteredOrders.length)}</span> of{' '}
          <span className="font-semibold text-gray-700">{filteredOrders.length}</span> orders
        </p>
        
        <div className="flex items-center space-x-1">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            className="p-1.5 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg hover:bg-gray-50 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === page
                  ? 'bg-amber-500 text-white shadow-sm shadow-amber-500/20'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {page}
            </button>
          ))}

          <button 
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            className="p-1.5 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg hover:bg-gray-50 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 🚀 Filter Drawer (Slide-Over Panel) */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in"
            onClick={() => setIsDrawerOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-gray-100 animate-in slide-in-from-right duration-300">
              
              {/* Drawer Header */}
              <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-amber-50/30">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-amber-500 text-white rounded-lg shadow-sm shadow-amber-500/20">
                    <SlidersHorizontal className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Filter Orders</h2>
                    <p className="text-xs text-gray-500">Refine order results with multiple criteria</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body Form */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Status Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">
                    Order Status
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['All', 'Pending', 'Shipped', 'Delivered', 'Cancelled'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setDrawerStatus(st)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                          drawerStatus.toLowerCase() === st.toLowerCase()
                            ? 'bg-amber-500 text-white border-amber-600 shadow-sm shadow-amber-500/20'
                            : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        <span>{st}</span>
                        {drawerStatus.toLowerCase() === st.toLowerCase() && <Check className="w-3.5 h-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Amount Range */}
                <div className="pt-4 border-t border-gray-100">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-3 flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-amber-600" /> Price Range ($)
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-[11px] text-gray-500 block mb-1">Min Price</span>
                      <input 
                        type="number"
                        placeholder="0"
                        value={minAmount}
                        onChange={(e) => setMinAmount(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 bg-gray-50"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-gray-500 block mb-1">Max Price</span>
                      <input 
                        type="number"
                        placeholder="1000"
                        value={maxAmount}
                        onChange={(e) => setMaxAmount(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 bg-gray-50"
                      />
                    </div>
                  </div>
                </div>

                {/* Sort Criteria */}
                <div className="pt-4 border-t border-gray-100">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">
                    Sort Orders By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 bg-gray-50 focus:outline-none focus:ring-1 focus:ring-amber-500 cursor-pointer"
                  >
                    <option value="date-desc">Date: Newest First</option>
                    <option value="date-asc">Date: Oldest First</option>
                    <option value="amount-desc">Amount: High to Low</option>
                    <option value="amount-asc">Amount: Low to High</option>
                  </select>
                </div>

              </div>

              {/* Drawer Footer Actions */}
              <div className="p-6 border-t border-gray-100 bg-gray-50 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="flex-1 py-2.5 px-4 rounded-lg border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Reset
                </button>
                <button
                  type="button"
                  onClick={handleApplyDrawerFilters}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors shadow-md shadow-amber-500/20 cursor-pointer"
                >
                  Apply Filters
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Orders;
