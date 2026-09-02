import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_COUPONS, type Product, type Category, type Coupon, type ProductReview } from '../data/mockData';

// LocalStorage review helper to persist user-added reviews locally
const REVIEWS_STORAGE_KEY = 'aura_custom_reviews';

export const getStoredCustomReviews = (): Record<string, ProductReview[]> => {
  try {
    const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

export const addProductReview = (productId: string, review: Omit<ProductReview, 'id' | 'date' | 'verifiedPurchase'>): ProductReview => {
  const newReview: ProductReview = {
    id: `rev-${Date.now()}`,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    verifiedPurchase: true,
    ...review,
  };

  try {
    const stored = getStoredCustomReviews();
    const productReviews = stored[productId] || [];
    stored[productId] = [newReview, ...productReviews];
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(stored));
  } catch (e) {
    console.error('Failed to save review to localStorage', e);
  }

  return newReview;
};

export interface ProductFilterOptions {
  categoryId?: string | null;
  search?: string | null;
  material?: string | null;
  collection?: string | null;
  priceRange?: 'under500' | '500to1500' | 'over1500' | null;
  sort?: 'recommended' | 'lowToHigh' | 'highToLow' | 'rating' | 'newArrivals';
}

export const getProducts = (options: ProductFilterOptions = {}): Product[] => {
  const customReviews = getStoredCustomReviews();
  let results = MOCK_PRODUCTS.map(p => {
    const addedReviews = customReviews[p.id] || [];
    const allReviews = [...addedReviews, ...(p.reviews || [])];
    const avgRating = allReviews.length > 0 
      ? Number((allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length).toFixed(1))
      : p.rating;
    
    return {
      ...p,
      rating: avgRating,
      reviewCount: (p.reviewCount || 0) + addedReviews.length,
      reviews: allReviews
    };
  });

  // Filter by category or collection or material tag
  if (options.categoryId && options.categoryId !== 'all') {
    const cat = options.categoryId.toLowerCase().trim();
    results = results.filter(p => {
      // Direct category matching
      if (p.categoryId.toLowerCase() === cat) return true;
      // Collection matching (e.g. wedding, gifting, daily, royal)
      if (p.collection && p.collection.toLowerCase() === cat) return true;
      // Material matching (e.g. gold, diamond, platinum, rose gold)
      if (p.material && p.material.toLowerCase().includes(cat)) return true;
      return false;
    });
  }

  // Filter by search query
  if (options.search && options.search.trim()) {
    const query = options.search.toLowerCase().trim();
    results = results.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.material.toLowerCase().includes(query) ||
      p.categoryId.toLowerCase().includes(query) ||
      (p.karat && p.karat.toLowerCase().includes(query))
    );
  }

  // Filter by material
  if (options.material && options.material !== 'all') {
    results = results.filter(p => p.material.toLowerCase().includes(options.material!.toLowerCase()));
  }

  // Filter by price range
  if (options.priceRange) {
    if (options.priceRange === 'under500') {
      results = results.filter(p => (p.discountPrice || p.price) < 500);
    } else if (options.priceRange === '500to1500') {
      results = results.filter(p => {
        const val = p.discountPrice || p.price;
        return val >= 500 && val <= 1500;
      });
    } else if (options.priceRange === 'over1500') {
      results = results.filter(p => (p.discountPrice || p.price) > 1500);
    }
  }

  // Sorting
  if (options.sort === 'lowToHigh') {
    results.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
  } else if (options.sort === 'highToLow') {
    results.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
  } else if (options.sort === 'rating') {
    results.sort((a, b) => b.rating - a.rating);
  } else if (options.sort === 'newArrivals') {
    results.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
  }

  return results;
};

export const getProductById = (id: string): Product | undefined => {
  const products = getProducts();
  return products.find(p => p.id === id);
};

export const getCategories = (): Category[] => {
  return MOCK_CATEGORIES;
};

export const getFeaturedProducts = (limit = 8): Product[] => {
  return getProducts().slice(0, limit);
};

export const getRelatedProducts = (currentProductId: string, categoryId: string, limit = 4): Product[] => {
  return getProducts()
    .filter(p => p.id !== currentProductId && p.categoryId === categoryId)
    .slice(0, limit);
};

export const validateCoupon = (code: string, cartTotal: number): { valid: boolean; coupon?: Coupon; discount: number; message: string } => {
  const cleanCode = code.trim().toUpperCase();
  const coupon = MOCK_COUPONS.find(c => c.code === cleanCode);

  if (!coupon) {
    return { valid: false, discount: 0, message: 'Invalid coupon code. Try AURA10 or GOLD20' };
  }

  if (cartTotal < coupon.minOrder) {
    return {
      valid: false,
      discount: 0,
      message: `Minimum order amount for code ${coupon.code} is $${coupon.minOrder}`
    };
  }

  let calculatedDiscount = (cartTotal * coupon.discountPercent) / 100;
  if (coupon.maxDiscount && calculatedDiscount > coupon.maxDiscount) {
    calculatedDiscount = coupon.maxDiscount;
  }

  return {
    valid: true,
    coupon,
    discount: Number(calculatedDiscount.toFixed(2)),
    message: `${coupon.discountPercent}% discount applied successfully!`
  };
};
