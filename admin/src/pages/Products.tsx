import { useState, useMemo } from 'react';
import { Search, Plus, Filter, Edit2, Trash2, ChevronLeft, ChevronRight, X, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'Active' | 'Draft';
  image: string;
}

const initialProducts: ProductItem[] = [
  { id: '1', name: 'Kundan Necklace Set', category: 'Necklaces', price: 245.00, stock: 25, status: 'Active', image: 'https://images.unsplash.com/photo-1546193430-c2d207739ed7?w=300&q=80' },
  { id: '2', name: 'Solitaire Pearl Ring', category: 'Rings', price: 89.00, stock: 40, status: 'Active', image: 'https://images.unsplash.com/photo-1605100804763-247f66126e28?w=300&q=80' },
  { id: '3', name: 'Classic Diamond Studs', category: 'Earrings', price: 120.00, stock: 30, status: 'Active', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&q=80' },
  { id: '4', name: '22k Gold Bangles', category: 'Bracelets', price: 850.00, stock: 18, status: 'Active', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=300&q=80' },
  { id: '5', name: 'Royal Emerald Pendant', category: 'Pendants', price: 210.00, stock: 12, status: 'Active', image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=300&q=80' },
  { id: '6', name: 'Bridal Choker Set', category: 'Sets', price: 1250.00, stock: 5, status: 'Active', image: 'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?w=300&q=80' },
  { id: '7', name: 'Diamond Eternity Band', category: 'Rings', price: 450.00, stock: 15, status: 'Draft', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=300&q=80' },
  { id: '8', name: 'Rose Gold Drop Earrings', category: 'Earrings', price: 195.00, stock: 22, status: 'Active', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&q=80' },
];

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (selectedCategory !== 'all' && product.category.toLowerCase() !== selectedCategory.toLowerCase()) {
        return false;
      }
      // Status filter
      if (statusFilter !== 'all' && product.status.toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      // Search term filter
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesCat = product.category.toLowerCase().includes(query);
        const matchesPrice = `$${product.price}`.includes(query);
        if (!matchesName && !matchesCat && !matchesPrice) return false;
      }
      return true;
    });
  }, [products, selectedCategory, statusFilter, searchTerm]);

  const totalPages = Math.ceil(filteredProducts.length / pageSize) || 1;
  const currentProducts = filteredProducts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setStatusFilter('all');
    setCurrentPage(1);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col min-h-[calc(100vh-8rem)]">
      
      {/* Header & Controls */}
      <div className="p-6 border-b border-gray-100 flex flex-col space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-800 font-serif">Manage Products</h1>
            <p className="text-xs text-gray-500 mt-0.5">View, edit, and organize your jewellery inventory</p>
          </div>
          
          <button 
            onClick={() => navigate('/products/new')}
            className="flex items-center px-4 py-2.5 bg-amber-500 text-white rounded-lg text-sm font-semibold hover:bg-amber-600 transition-colors shadow-sm shadow-amber-500/20 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4 mr-2" /> Add New Product
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by name, category, price..." 
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-8 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          
          {/* Category Dropdown Filter */}
          <select 
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3.5 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-amber-500 bg-white cursor-pointer"
          >
            <option value="all">All Categories</option>
            <option value="rings">Rings</option>
            <option value="necklaces">Necklaces</option>
            <option value="earrings">Earrings</option>
            <option value="bracelets">Bracelets & Bangles</option>
            <option value="pendants">Pendants</option>
            <option value="sets">Sets</option>
          </select>

          {/* Status Dropdown Filter */}
          <select 
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3.5 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-amber-500 bg-white cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
          </select>

          {(searchTerm || selectedCategory !== 'all' || statusFilter !== 'all') && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs text-amber-600 hover:text-amber-700 bg-amber-50 px-3 py-2 rounded-lg border border-amber-200 cursor-pointer font-medium"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-x-auto">
        {currentProducts.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Image</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product Name</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {currentProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="py-4 px-6">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-12 h-12 rounded-lg object-cover shadow-xs border border-gray-100" 
                    />
                  </td>
                  <td className="py-4 px-6 text-sm font-semibold text-gray-900">{product.name}</td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    <span className="bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-full text-xs font-medium">
                      {product.category}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm font-bold text-gray-900">${product.price.toFixed(2)}</td>
                  <td className="py-4 px-6 text-sm text-gray-700 font-medium">{product.stock} in stock</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                      product.status === 'Active' 
                        ? 'bg-green-50 text-green-700 border-green-200' 
                        : 'bg-gray-100 text-gray-700 border-gray-200'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${product.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                      {product.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => navigate(`/products/edit/${product.id}`)}
                        className="p-1.5 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                        title="Edit Product"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteProduct(product.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center mb-3 text-amber-500">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-semibold text-gray-800">No products found</h3>
            <p className="text-xs text-gray-500 mt-1">Try clearing filters or changing search query.</p>
            <button
              onClick={resetFilters}
              className="mt-4 px-4 py-2 bg-amber-500 text-white rounded-lg text-xs font-semibold hover:bg-amber-600 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="p-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        <p className="text-sm text-gray-500">
          Showing <span className="font-semibold text-gray-800">{filteredProducts.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}</span> to{' '}
          <span className="font-semibold text-gray-800">{Math.min(currentPage * pageSize, filteredProducts.length)}</span> of{' '}
          <span className="font-semibold text-gray-800">{filteredProducts.length}</span> products
        </p>
        <div className="flex items-center space-x-1">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            className="p-1.5 text-gray-400 hover:text-gray-600 disabled:opacity-30 rounded-lg hover:bg-gray-50 cursor-pointer"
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
            className="p-1.5 text-gray-400 hover:text-gray-600 disabled:opacity-30 rounded-lg hover:bg-gray-50 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      
    </div>
  );
};

export default Products;
