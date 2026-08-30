import { useState } from 'react';
import { Search, Filter, Star, Check, X } from 'lucide-react';

interface Review {
  id: string;
  productName: string;
  sku: string;
  productImage: string;
  customerName: string;
  customerEmail: string;
  rating: number;
  comment: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  date: string;
}

const mockReviews: Review[] = [
  {
    id: '1',
    productName: 'Kundan Necklace Set',
    sku: 'SKU: KNI-001',
    productImage: 'https://images.unsplash.com/photo-1546193430-c2d207739ed7?q=80&w=150&auto=format&fit=crop',
    customerName: 'Priya Sharma',
    customerEmail: 'priya@email.com',
    rating: 5,
    comment: 'Absolutely stunning! The quality is top-notch.',
    status: 'Pending',
    date: '14 May 2025',
  },
  {
    id: '2',
    productName: 'Pearl Drop Earrings',
    sku: 'SKU: PE-002',
    productImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=150&auto=format&fit=crop',
    customerName: 'Anjali Mehta',
    customerEmail: 'anjali@email.com',
    rating: 5,
    comment: 'Beautiful earrings, very elegant. Loved it!',
    status: 'Pending',
    date: '12 May 2025',
  },
  {
    id: '3',
    productName: 'Zirconia Ring',
    sku: 'SKU: ZR-003',
    productImage: 'https://images.unsplash.com/photo-1605100804763-247f66126e28?q=80&w=150&auto=format&fit=crop',
    customerName: 'Neha Singh',
    customerEmail: 'neha@email.com',
    rating: 5,
    comment: 'Perfect fit and amazing shine. Highly recommend!',
    status: 'Approved',
    date: '10 May 2025',
  },
  {
    id: '4',
    productName: 'Gold Plated Bangles',
    sku: 'SKU: GB-004',
    productImage: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=150&auto=format&fit=crop',
    customerName: 'Rahul Verma',
    customerEmail: 'rahul@email.com',
    rating: 3,
    comment: 'Nice design but size was small for me.',
    status: 'Rejected',
    date: '08 May 2025',
  },
  {
    id: '5',
    productName: 'Emerald Pendant',
    sku: 'SKU: EP-005',
    productImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=150&auto=format&fit=crop',
    customerName: 'Vikram Iyer',
    customerEmail: 'vikram@email.com',
    rating: 5,
    comment: 'Gorgeous pendant! Looks premium.',
    status: 'Pending',
    date: '05 May 2025',
  },
];

const ManageReviews = () => {
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const [activeTab, setActiveTab] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('Pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const pendingCount = reviews.filter((r) => r.status === 'Pending').length;
  const approvedCount = reviews.filter((r) => r.status === 'Approved').length;
  const rejectedCount = reviews.filter((r) => r.status === 'Rejected').length;

  const filteredReviews = reviews.filter((review) => {
    const matchesTab = activeTab === 'All' || review.status === activeTab;
    const matchesSearch =
      review.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const updateReviewStatus = (id: string, newStatus: 'Approved' | 'Rejected') => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 font-serif">Manage Reviews</h1>
        <p className="text-sm text-gray-500 mt-1">View and moderate product reviews</p>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        {/* Tabs */}
        <div className="flex items-center gap-2 bg-white p-1 rounded-xl shadow-sm border border-gray-100">
          <button
            onClick={() => setActiveTab('All')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'All'
                ? 'bg-amber-100 text-amber-900'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            All ({reviews.length})
          </button>
          <button
            onClick={() => setActiveTab('Pending')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'Pending'
                ? 'bg-amber-100 text-amber-900'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Pending ({pendingCount})
          </button>
          <button
            onClick={() => setActiveTab('Approved')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'Approved'
                ? 'bg-amber-100 text-amber-900'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Approved ({approvedCount})
          </button>
          <button
            onClick={() => setActiveTab('Rejected')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'Rejected'
                ? 'bg-amber-100 text-amber-900'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Rejected ({rejectedCount})
          </button>
        </div>

        {/* Search & Filter */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-grow md:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg border border-gray-200 shadow-sm transition-colors">
            <Filter className="w-4 h-4 text-gray-500" /> Filter
          </button>
        </div>
      </div>

      {/* Reviews Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                <th className="py-4 px-6">Product</th>
                <th className="py-4 px-6">Customer</th>
                <th className="py-4 px-6">Rating</th>
                <th className="py-4 px-6 w-1/3">Comment</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {filteredReviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50/60 transition-colors">
                  {/* Product */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={review.productImage}
                        alt={review.productName}
                        className="w-12 h-12 rounded-lg object-cover border border-gray-200 shrink-0"
                      />
                      <div>
                        <span className="font-semibold text-gray-900 block font-serif">
                          {review.productName}
                        </span>
                        <span className="text-xs text-gray-400 font-mono">{review.sku}</span>
                      </div>
                    </div>
                  </td>

                  {/* Customer */}
                  <td className="py-4 px-6">
                    <div>
                      <span className="font-medium text-gray-900 block">{review.customerName}</span>
                      <span className="text-xs text-gray-400">{review.customerEmail}</span>
                    </div>
                  </td>

                  {/* Rating */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  </td>

                  {/* Comment */}
                  <td className="py-4 px-6 text-gray-700 leading-relaxed font-light text-sm">
                    "{review.comment}"
                  </td>

                  {/* Status */}
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        review.status === 'Approved'
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : review.status === 'Pending'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {review.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-center">
                    {review.status === 'Pending' ? (
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => updateReviewStatus(review.id, 'Approved')}
                          className="w-8 h-8 rounded-lg bg-green-600 hover:bg-green-700 text-white flex items-center justify-center shadow-sm transition-colors"
                          title="Approve Review"
                        >
                          <Check className="w-4 h-4 stroke-[3]" />
                        </button>
                        <button
                          onClick={() => updateReviewStatus(review.id, 'Rejected')}
                          className="w-8 h-8 rounded-lg bg-white border border-red-300 text-red-600 hover:bg-red-50 flex items-center justify-center shadow-sm transition-colors"
                          title="Reject Review"
                        >
                          <X className="w-4 h-4 stroke-[3]" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-400 text-sm">--</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <span>Showing 1 to {filteredReviews.length} of 8 reviews</span>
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
    </div>
  );
};

export default ManageReviews;
