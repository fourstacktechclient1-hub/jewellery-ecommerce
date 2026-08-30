import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './components/AdminLayout';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import AddProduct from './pages/AddProduct';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import Login from './pages/Login';
// Categories can be added later

import ManageCustomers from './pages/ManageCustomers';
import ManageCoupons from './pages/ManageCoupons';
import ManageReviews from './pages/ManageReviews';
import Settings from './pages/Settings';
import ManageCategories from './pages/ManageCategories';

function App() {
  const isAuthenticated = localStorage.getItem('adminToken') === 'true';

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="products/new" element={<AddProduct />} />
        <Route path="products/edit/:id" element={<AddProduct />} />
        <Route path="categories" element={<ManageCategories />} />
        <Route path="orders" element={<Orders />} />
        <Route path="orders/:id" element={<OrderDetails />} />
        <Route path="customers" element={<ManageCustomers />} />
        <Route path="coupons" element={<ManageCoupons />} />
        <Route path="reviews" element={<ManageReviews />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
