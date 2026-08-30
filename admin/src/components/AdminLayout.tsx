import { useState } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Package, 
  Tags, 
  Users, 
  Ticket, 
  Star, 
  Settings, 
  LogOut,
  Search,
  Bell,
  Sun,
  Moon,
  Diamond
} from 'lucide-react';

const AdminLayout = () => {
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isOrdersExpanded, setIsOrdersExpanded] = useState(location.pathname.startsWith('/orders'));
  
  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    window.location.href = '/login';
  };

  const navItems = [
    { key: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: '/orders', label: 'Orders', icon: ShoppingBag },
    { key: '/products', label: 'Products', icon: Package },
    { key: '/categories', label: 'Categories', icon: Tags },
    { key: '/customers', label: 'Customers', icon: Users },
    { key: '/coupons', label: 'Coupons', icon: Ticket },
    { key: '/reviews', label: 'Reviews', icon: Star },
    { key: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className={`min-h-screen flex ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col h-screen sticky top-0 border-r border-gray-800">
        
        {/* Logo */}
        <div className="flex flex-col items-center pt-8 pb-6 border-b border-gray-800">
          <Diamond className="w-8 h-8 text-amber-500 mb-2" />
          <h1 className="text-xl font-serif tracking-[0.2em] text-white">AURA JEWELS</h1>
          <p className="text-[9px] tracking-[0.3em] text-gray-400 mt-1 uppercase">Timeless Beauty</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1 scrollbar-hide">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.key) && (item.key !== '/dashboard' || location.pathname === '/dashboard');
            const Icon = item.icon;
            
            if (item.key === '/orders') {
              const isOrdersActive = location.pathname.startsWith('/orders');
              return (
                <div key="orders-group" className="flex flex-col space-y-1">
                  <button
                    onClick={() => setIsOrdersExpanded(!isOrdersExpanded)}
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                      isOrdersActive && !isOrdersExpanded
                        ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20' 
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </div>
                    {isOrdersExpanded ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" /></svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    )}
                  </button>
                  
                  {isOrdersExpanded && (
                    <div className="flex flex-col space-y-1 pl-11 pr-2 pt-1">
                      <Link
                        to="/orders"
                        className={`text-sm py-1.5 transition-colors block ${
                          location.pathname === '/orders' && (!location.search || location.search === '?tab=All')
                            ? 'text-amber-500 font-semibold'
                            : 'text-gray-400 hover:text-white font-medium'
                        }`}
                      >
                        All Orders
                      </Link>
                      <Link
                        to="/orders?tab=Pending"
                        className={`text-sm py-1.5 transition-colors block ${
                          location.search.includes('Pending')
                            ? 'text-amber-500 font-semibold'
                            : 'text-gray-400 hover:text-white font-medium'
                        }`}
                      >
                        Pending
                      </Link>
                      <Link
                        to="/orders?tab=Shipped"
                        className={`text-sm py-1.5 transition-colors block ${
                          location.search.includes('Shipped')
                            ? 'text-amber-500 font-semibold'
                            : 'text-gray-400 hover:text-white font-medium'
                        }`}
                      >
                        Shipped
                      </Link>
                      <Link
                        to="/orders?tab=Delivered"
                        className={`text-sm py-1.5 transition-colors block ${
                          location.search.includes('Delivered')
                            ? 'text-amber-500 font-semibold'
                            : 'text-gray-400 hover:text-white font-medium'
                        }`}
                      >
                        Completed / Delivered
                      </Link>
                      <Link
                        to="/orders?tab=Cancelled"
                        className={`text-sm py-1.5 transition-colors block ${
                          location.search.includes('Cancelled')
                            ? 'text-amber-500 font-semibold'
                            : 'text-gray-400 hover:text-white font-medium'
                        }`}
                      >
                        Cancelled
                      </Link>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.key}
                to={item.key}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                  isActive 
                    ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-gray-800 space-y-4">
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors text-sm font-medium w-full"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
          
          <div className="bg-gray-800 rounded-lg p-1 flex justify-between items-center relative">
            <button 
              className={`flex-1 py-2 flex justify-center items-center rounded-md transition-colors z-10 ${!isDarkMode ? 'text-white' : 'text-gray-400'}`}
              onClick={() => setIsDarkMode(false)}
            >
              <Sun className="w-4 h-4 mr-2" /> <span className="text-xs">Light Mode</span>
            </button>
            <button 
              className={`flex-1 py-2 flex justify-center items-center rounded-md transition-colors z-10 ${isDarkMode ? 'text-white' : 'text-gray-400'}`}
              onClick={() => setIsDarkMode(true)}
            >
              <Moon className="w-4 h-4 mr-2" /> <span className="text-xs">Dark Mode</span>
            </button>
            {/* Toggle Switch Background */}
            <div 
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-gray-700 rounded-md transition-transform duration-300 ease-in-out ${
                isDarkMode ? 'translate-x-[calc(100%+4px)]' : 'translate-x-0'
              }`}
            ></div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        
        {/* Topbar */}
        <header className="bg-white h-20 px-8 flex items-center justify-between sticky top-0 z-20 border-b border-gray-100 shadow-sm">
          <div className="flex items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Welcome, <span className="text-amber-500">Admin 👋</span>
            </h2>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search orders, products, customers..." 
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-72 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            
            <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center space-x-3 border-l border-gray-200 pl-6 cursor-pointer">
              <div className="w-9 h-9 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 font-semibold border border-amber-200">
                A
              </div>
              <span className="text-sm font-medium text-gray-700">Admin</span>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 pb-12">
          <Outlet />
        </div>
        
      </main>
      
    </div>
  );
};

export default AdminLayout;
