import { useState } from 'react';
import { Plus, Edit2, Trash2, X, Tag } from 'lucide-react';

interface Coupon {
  id: string;
  code: string;
  type: 'Percentage' | 'Fixed';
  value: number;
  expiryDate: string;
  usageCount: number;
  status: 'Active' | 'Expired';
}

const mockCoupons: Coupon[] = [
  { id: '1', code: 'AURA10', type: 'Percentage', value: 10, expiryDate: '31 May 2025', usageCount: 120, status: 'Active' },
  { id: '2', code: 'AURA20', type: 'Percentage', value: 20, expiryDate: '15 Jun 2025', usageCount: 85, status: 'Active' },
  { id: '3', code: 'FLAT100', type: 'Fixed', value: 100, expiryDate: '25 May 2025', usageCount: 60, status: 'Active' },
  { id: '4', code: 'NEWS50', type: 'Fixed', value: 50, expiryDate: '10 May 2025', usageCount: 200, status: 'Expired' },
  { id: '5', code: 'SUMMER15', type: 'Percentage', value: 15, expiryDate: '30 Apr 2025', usageCount: 150, status: 'Expired' },
  { id: '6', code: 'WELCOME25', type: 'Percentage', value: 25, expiryDate: '20 May 2025', usageCount: 95, status: 'Active' },
  { id: '7', code: 'FESTIVE200', type: 'Fixed', value: 200, expiryDate: '05 Apr 2025', usageCount: 180, status: 'Expired' },
  { id: '8', code: 'GOLDS', type: 'Percentage', value: 5, expiryDate: '30 Jun 2025', usageCount: 35, status: 'Active' },
];

const ManageCoupons = () => {
  const [coupons, setCoupons] = useState<Coupon[]>(mockCoupons);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const [formData, setFormData] = useState({
    code: '',
    type: 'Percentage' as 'Percentage' | 'Fixed',
    value: 10,
    expiryDate: '31 Dec 2025',
    status: 'Active' as 'Active' | 'Expired',
  });

  const openAddModal = () => {
    setEditingCoupon(null);
    setFormData({
      code: '',
      type: 'Percentage',
      value: 10,
      expiryDate: '31 Dec 2025',
      status: 'Active',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (coupon: Coupon) => {
    setEditingCoupon(coupon);
    setFormData({
      code: coupon.code,
      type: coupon.type,
      value: coupon.value,
      expiryDate: coupon.expiryDate,
      status: coupon.status,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this coupon?')) {
      setCoupons((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.code) return;

    if (editingCoupon) {
      setCoupons((prev) =>
        prev.map((c) =>
          c.id === editingCoupon.id
            ? { ...c, ...formData }
            : c
        )
      );
    } else {
      const newCoupon: Coupon = {
        id: Date.now().toString(),
        code: formData.code.toUpperCase(),
        type: formData.type,
        value: Number(formData.value),
        expiryDate: formData.expiryDate,
        usageCount: 0,
        status: formData.status,
      };
      setCoupons((prev) => [newCoupon, ...prev]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-serif">Manage Coupons</h1>
          <p className="text-sm text-gray-500 mt-1">Create, edit and manage discount coupons</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-medium shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Coupon
        </button>
      </div>

      {/* Coupons Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                <th className="py-4 px-6">Coupon Code</th>
                <th className="py-4 px-6">Discount Type</th>
                <th className="py-4 px-6">Value</th>
                <th className="py-4 px-6">Expiry Date</th>
                <th className="py-4 px-6">Usage Count</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {coupons.map((coupon) => (
                <tr key={coupon.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-4 px-6 font-mono font-bold text-gray-900 tracking-wider">
                    {coupon.code}
                  </td>
                  <td className="py-4 px-6 text-gray-600 font-medium">{coupon.type}</td>
                  <td className="py-4 px-6 font-semibold text-gray-900">
                    {coupon.type === 'Percentage' ? `${coupon.value}%` : `₹${coupon.value}`}
                  </td>
                  <td className="py-4 px-6 text-gray-500">{coupon.expiryDate}</td>
                  <td className="py-4 px-6 font-medium text-gray-800">{coupon.usageCount}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        coupon.status === 'Active'
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : 'bg-gray-100 text-gray-600 border border-gray-200'
                      }`}
                    >
                      {coupon.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => openEditModal(coupon)}
                        className="p-1.5 text-gray-500 hover:text-gray-900 transition-colors"
                        title="Edit Coupon"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(coupon.id)}
                        className="p-1.5 text-red-500 hover:text-red-700 transition-colors"
                        title="Delete Coupon"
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
          <span>Showing 1 to {coupons.length} of 25 coupons</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              className="px-2.5 py-1 rounded border border-gray-200 hover:bg-gray-50"
            >
              &lt;
            </button>
            {[1, 2, 3, 4].map((page) => (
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
              onClick={() => setCurrentPage(Math.min(4, currentPage + 1))}
              className="px-2.5 py-1 rounded border border-gray-200 hover:bg-gray-50"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Coupon Modal */}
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
                <Tag className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 font-serif">
                {editingCoupon ? 'Edit Coupon' : 'Add New Coupon'}
              </h3>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-gray-700 mb-1">
                  Coupon Code
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. FESTIVE30"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium text-gray-700 mb-1">
                    Discount Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value as 'Percentage' | 'Fixed' })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
                  >
                    <option value="Percentage">Percentage (%)</option>
                    <option value="Fixed">Fixed Amount (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium text-gray-700 mb-1">
                    Value
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-gray-700 mb-1">
                  Expiry Date
                </label>
                <input
                  type="text"
                  placeholder="30 Jun 2025"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value as 'Active' | 'Expired' })
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
                >
                  <option value="Active">Active</option>
                  <option value="Expired">Expired</option>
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
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageCoupons;
