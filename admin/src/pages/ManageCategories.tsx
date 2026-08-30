import { useState } from 'react';
import { Search, Filter, Plus, Edit2, Trash2, X, Tags } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  productCount: number;
  status: 'Active' | 'Draft';
  description: string;
}

const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Gold',
    slug: 'gold',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=150&auto=format&fit=crop',
    productCount: 45,
    status: 'Active',
    description: 'Pure 22k and 18k hallmark yellow & rose gold jewellery.',
  },
  {
    id: '2',
    name: 'Diamond',
    slug: 'diamond',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=150&auto=format&fit=crop',
    productCount: 32,
    status: 'Active',
    description: 'Certified solitaire and diamond cluster rings, pendants & bangles.',
  },
  {
    id: '3',
    name: 'Earrings',
    slug: 'earrings',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=150&auto=format&fit=crop',
    productCount: 58,
    status: 'Active',
    description: 'Studs, jhumkas, drops, and traditional chandbalis.',
  },
  {
    id: '4',
    name: 'Rings',
    slug: 'rings',
    image: 'https://images.unsplash.com/photo-1605100804763-247f66126e28?q=80&w=150&auto=format&fit=crop',
    productCount: 64,
    status: 'Active',
    description: 'Engagement bands, cocktail rings, and gold stackables.',
  },
  {
    id: '5',
    name: 'Necklaces',
    slug: 'necklaces',
    image: 'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=150&auto=format&fit=crop',
    productCount: 28,
    status: 'Active',
    description: 'Layered chains, chokers, and royal Kundan neckpieces.',
  },
  {
    id: '6',
    name: 'Wedding',
    slug: 'wedding',
    image: 'https://images.unsplash.com/photo-1546193430-c2d207739ed7?q=80&w=150&auto=format&fit=crop',
    productCount: 20,
    status: 'Active',
    description: 'Bridal trousseau sets, mangalsutras, and heritage bridal sets.',
  },
  {
    id: '7',
    name: 'Gifting',
    slug: 'gifting',
    image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=150&auto=format&fit=crop',
    productCount: 18,
    status: 'Active',
    description: 'Gold coins, light pendants, and silver charms for loved ones.',
  },
  {
    id: '8',
    name: 'Bangles',
    slug: 'bangles',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=150&auto=format&fit=crop',
    productCount: 15,
    status: 'Draft',
    description: 'Traditional kadas, thin daily wear bangles, and diamond bracelets.',
  },
];

const ManageCategories = () => {
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    image: '',
    description: '',
    status: 'Active' as 'Active' | 'Draft',
  });

  const filteredCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.slug.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openAddModal = () => {
    setEditingCategory(null);
    setFormData({
      name: '',
      slug: '',
      image: 'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=150&auto=format&fit=crop',
      description: '',
      status: 'Active',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (cat: Category) => {
    setEditingCategory(cat);
    setFormData({
      name: cat.name,
      slug: cat.slug,
      image: cat.image,
      description: cat.description,
      status: cat.status,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this category?')) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    const generatedSlug = formData.slug || formData.name.toLowerCase().replace(/\s+/g, '-');

    if (editingCategory) {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editingCategory.id
            ? { ...c, ...formData, slug: generatedSlug }
            : c
        )
      );
    } else {
      const newCategory: Category = {
        id: Date.now().toString(),
        name: formData.name,
        slug: generatedSlug,
        image: formData.image || 'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=150&auto=format&fit=crop',
        productCount: 0,
        status: formData.status,
        description: formData.description,
      };
      setCategories((prev) => [newCategory, ...prev]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-serif">Manage Categories</h1>
          <p className="text-sm text-gray-500 mt-1">Create, edit and manage product categories</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-medium shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium rounded-lg border border-gray-200 transition-colors">
          <Filter className="w-4 h-4 text-gray-500" /> Filter
        </button>
      </div>

      {/* Categories Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Slug</th>
                <th className="py-4 px-6">Products Count</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {filteredCategories.map((category) => (
                <tr key={category.id} className="hover:bg-gray-50/60 transition-colors">
                  {/* Category Image + Name */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-12 h-12 rounded-lg object-cover border border-gray-200 shrink-0"
                      />
                      <div>
                        <span className="font-bold text-gray-900 font-serif block">
                          {category.name}
                        </span>
                        <span className="text-xs text-gray-400 truncate max-w-xs block">
                          {category.description}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Slug */}
                  <td className="py-4 px-6 font-mono text-gray-600 text-xs">{category.slug}</td>

                  {/* Product Count */}
                  <td className="py-4 px-6 font-semibold text-gray-800">
                    {category.productCount} Products
                  </td>

                  {/* Status */}
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        category.status === 'Active'
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : 'bg-gray-100 text-gray-600 border border-gray-200'
                      }`}
                    >
                      {category.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => openEditModal(category)}
                        className="p-1.5 text-gray-500 hover:text-gray-900 transition-colors"
                        title="Edit Category"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="p-1.5 text-red-500 hover:text-red-700 transition-colors"
                        title="Delete Category"
                      >
                        <Trash2 className="w-4 h-4" />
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
          <span>Showing 1 to {filteredCategories.length} of 12 categories</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              className="px-2.5 py-1 rounded border border-gray-200 hover:bg-gray-50"
            >
              &lt;
            </button>
            {[1, 2].map((page) => (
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
              onClick={() => setCurrentPage(Math.min(2, currentPage + 1))}
              className="px-2.5 py-1 rounded border border-gray-200 hover:bg-gray-50"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
                <Tags className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 font-serif">
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </h3>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-gray-700 mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Diamond Rings"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-gray-700 mb-1">
                  Slug (URL path)
                </label>
                <input
                  type="text"
                  placeholder="diamond-rings"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-gray-700 mb-1">
                  Image URL
                </label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Category description..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value as 'Active' | 'Draft' })
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold uppercase tracking-wider shadow-sm"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageCategories;
