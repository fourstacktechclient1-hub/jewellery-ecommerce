export interface ProductReview {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice: number | null;
  stock: number;
  images: string[];
  categoryId: string;
  material: '22K Gold' | '18K Gold' | 'Diamond' | 'Platinum' | 'Rose Gold' | 'Silver';
  collection: 'wedding' | 'daily' | 'gifting' | 'royal' | 'contemporary';
  karat?: string;
  weight?: string;
  rating: number;
  reviewCount: number;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  reviews?: ProductReview[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
  itemCount: number;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  maxDiscount?: number;
  minOrder: number;
  description: string;
}

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'rings',
    name: 'Rings',
    image: 'https://images.unsplash.com/photo-1605100804763-247f66126e28?q=80&w=600&auto=format&fit=crop',
    description: 'Solitaires, cocktail rings, and gold bands crafted with precision.',
    itemCount: 8
  },
  {
    id: 'earrings',
    name: 'Earrings',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop',
    description: 'Dazzling studs, jhumkas, and chandelier drops.',
    itemCount: 6
  },
  {
    id: 'necklaces',
    name: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=600&auto=format&fit=crop',
    description: 'Regal chokers, layered chains, and temple jewellery.',
    itemCount: 8
  },
  {
    id: 'bangles',
    name: 'Bangles & Bracelets',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop',
    description: 'Intricately carved kada bangles and diamond tennis bracelets.',
    itemCount: 6
  },
  {
    id: 'pendants',
    name: 'Pendants',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600&auto=format&fit=crop',
    description: 'Delicate gemstone and diamond accents for daily grace.',
    itemCount: 5
  },
  {
    id: 'sets',
    name: 'Bridal & Party Sets',
    image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=600&auto=format&fit=crop',
    description: 'Grand matching necklace, earring, and maang tikka ensembles.',
    itemCount: 5
  },
  {
    id: 'gold',
    name: 'Gold Collections',
    image: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=600&auto=format&fit=crop',
    description: 'Pure 22K & 18K yellow gold fine jewellery.',
    itemCount: 12
  },
  {
    id: 'diamond',
    name: 'Diamond Solitaires',
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600&auto=format&fit=crop',
    description: 'Certified VVS-EF natural & lab-grown diamonds.',
    itemCount: 10
  },
  {
    id: 'wedding',
    name: 'Wedding Collection',
    image: 'https://images.unsplash.com/photo-1546193430-c2d207739ed7?q=80&w=600&auto=format&fit=crop',
    description: 'Bespoke bridal heirlooms for your special day.',
    itemCount: 8
  },
  {
    id: 'gifting',
    name: 'Gifts & Keepsakes',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600&auto=format&fit=crop',
    description: 'Thoughtful fine jewellery pieces presented in luxury gift packaging.',
    itemCount: 7
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-001',
    name: 'Eternal Solitaire Diamond Ring',
    description: 'A breathtaking 1.50 Carat brilliant round-cut solitaire diamond set in an 18K white gold crown setting. Flawless sparkle with certified VVS1 clarity and E color grade.',
    price: 1450,
    discountPrice: 1299,
    stock: 8,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f66126e28?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'rings',
    material: 'Diamond',
    collection: 'wedding',
    karat: '18K White Gold',
    weight: '3.8g',
    rating: 4.9,
    reviewCount: 38,
    isBestseller: true,
    reviews: [
      { id: 'rev-1', userName: 'Eleanor Vance', rating: 5, date: 'May 12, 2026', comment: 'Absolutely mesmerizing sparkle! Received so many compliments on my engagement.', verifiedPurchase: true },
      { id: 'rev-2', userName: 'Rajesh Malhotra', rating: 5, date: 'April 28, 2026', comment: 'The hallmark certificate and packaging were supreme. Very pleased.', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-002',
    name: 'Royal Kundan & Polki Choker Necklace',
    description: 'Handcrafted by master artisans with uncut Polki diamonds, real South Sea pearls, and green emerald drop beads set in 22K yellow gold.',
    price: 3200,
    discountPrice: 2850,
    stock: 3,
    images: [
      'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1546193430-c2d207739ed7?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'necklaces',
    material: '22K Gold',
    collection: 'wedding',
    karat: '22K Solid Gold',
    weight: '48.5g',
    rating: 5.0,
    reviewCount: 24,
    isBestseller: true,
    reviews: [
      { id: 'rev-3', userName: 'Ananya Sharma', rating: 5, date: 'June 04, 2026', comment: 'Wore this on my reception day and felt like royalty. Weight and finish are top-tier.', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-003',
    name: '22K Filigree Heritage Gold Bangle',
    description: 'A traditional masterpiece featuring intricate floral jaali carving and embossed peacocks in 22K BIS hallmarked yellow gold.',
    price: 1150,
    discountPrice: 990,
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'bangles',
    material: '22K Gold',
    collection: 'royal',
    karat: '22K Gold (916 Hallmarked)',
    weight: '24.2g',
    rating: 4.8,
    reviewCount: 45,
    isBestseller: true,
    reviews: [
      { id: 'rev-4', userName: 'Pooja V.', rating: 5, date: 'July 15, 2026', comment: 'The gold finish is deep and rich. Screws fit smoothly.', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-004',
    name: 'Dazzling Ruby & Diamond Drop Earrings',
    description: 'Pigeon-blood red Burmese rubies surrounded by a double halo of micro-pave diamonds hanging gracefully from 18K rose gold studs.',
    price: 890,
    discountPrice: 750,
    stock: 6,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'earrings',
    material: 'Rose Gold',
    collection: 'gifting',
    karat: '18K Rose Gold',
    weight: '8.4g',
    rating: 4.9,
    reviewCount: 19,
    isNewArrival: true,
    reviews: [
      { id: 'rev-5', userName: 'Katherine Morris', rating: 5, date: 'August 10, 2026', comment: 'The red rubies have such an intense fire. Very light on the ears.', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-005',
    name: 'Celestial Diamond Pearl Pendant',
    description: 'A luminous Australian South Sea cultured pearl crowned by a starburst of round brilliant cut diamonds on a dainty 18K gold chain.',
    price: 480,
    discountPrice: 420,
    stock: 15,
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'pendants',
    material: 'Diamond',
    collection: 'daily',
    karat: '18K Yellow Gold',
    weight: '4.2g',
    rating: 4.7,
    reviewCount: 31,
    isBestseller: true,
    reviews: [
      { id: 'rev-6', userName: 'Meera Deshmukh', rating: 5, date: 'August 22, 2026', comment: 'Simple, elegant, and perfect for office as well as dinner parties.', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-006',
    name: 'Imperial Emerald & Polki Bridal Set',
    description: 'A grand bridal set consisting of a layered rani haar, matching chandelier earrings, matha patti, and dual hathphool embellished with Zambian emeralds.',
    price: 4900,
    discountPrice: 4350,
    stock: 2,
    images: [
      'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1546193430-c2d207739ed7?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'sets',
    material: '22K Gold',
    collection: 'wedding',
    karat: '22K Gold',
    weight: '112.0g',
    rating: 5.0,
    reviewCount: 14,
    isBestseller: true,
    reviews: [
      { id: 'rev-7', userName: 'Sanyukta Kapoor', rating: 5, date: 'July 01, 2026', comment: 'Pure luxury. The craft work is extraordinary.', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-007',
    name: 'Floral Diamond Cluster Ring',
    description: 'Seven sparkling diamonds clustered in a blooming flower motif, symbolizing prosperity and eternal love. 0.85 ct total diamond weight.',
    price: 720,
    discountPrice: 650,
    stock: 14,
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605100804763-247f66126e28?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'rings',
    material: 'Diamond',
    collection: 'gifting',
    karat: '18K Yellow Gold',
    weight: '3.2g',
    rating: 4.8,
    reviewCount: 22,
    isNewArrival: true,
    reviews: []
  },
  {
    id: 'prod-008',
    name: 'Classic 22K Gold Jhumka Earrings',
    description: 'Timeless bell-shaped Indian jhumkas with hanging pearl droplets, hand-engraved motifs, and lightweight ergonomic hooks.',
    price: 640,
    discountPrice: null,
    stock: 10,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'earrings',
    material: '22K Gold',
    collection: 'daily',
    karat: '22K Pure Gold',
    weight: '11.5g',
    rating: 4.9,
    reviewCount: 52,
    isBestseller: true,
    reviews: []
  },
  {
    id: 'prod-009',
    name: 'Platinum & Diamond Eternity Band',
    description: '950 pure Platinum channel-set with brilliant round diamonds encircling the entire band. Sleek, scratch-resistant, and hypoallergenic.',
    price: 1350,
    discountPrice: 1190,
    stock: 7,
    images: [
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605100804763-247f66126e28?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'rings',
    material: 'Platinum',
    collection: 'contemporary',
    karat: 'Pt 950 Platinum',
    weight: '5.1g',
    rating: 4.9,
    reviewCount: 29,
    isNewArrival: true,
    reviews: []
  },
  {
    id: 'prod-010',
    name: 'Sapphire Symphony Layered Necklace',
    description: 'Natural Ceylon blue sapphires and marquise-cut diamonds alternating on a fluid two-tone 18K gold and white gold chain.',
    price: 2100,
    discountPrice: 1890,
    stock: 4,
    images: [
      'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'necklaces',
    material: 'Diamond',
    collection: 'royal',
    karat: '18K Dual Gold',
    weight: '19.8g',
    rating: 4.8,
    reviewCount: 16,
    reviews: []
  },
  {
    id: 'prod-011',
    name: 'Diamond Tennis Bracelet in 18K White Gold',
    description: 'A continuous line of 55 perfectly matched brilliant-cut diamonds totaling 3.00 carats with double-safety lock clasp.',
    price: 2400,
    discountPrice: 2150,
    stock: 5,
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'bangles',
    material: 'Diamond',
    collection: 'contemporary',
    karat: '18K White Gold',
    weight: '14.0g',
    rating: 5.0,
    reviewCount: 27,
    isBestseller: true,
    reviews: []
  },
  {
    id: 'prod-012',
    name: 'Rose Gold Geometric Heart Pendant',
    description: 'Modern origami-inspired sculpted heart pendant featuring pavé-set diamond edge in warm 18K rose gold.',
    price: 340,
    discountPrice: 295,
    stock: 20,
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'pendants',
    material: 'Rose Gold',
    collection: 'gifting',
    karat: '18K Rose Gold',
    weight: '2.9g',
    rating: 4.7,
    reviewCount: 63,
    isNewArrival: true,
    reviews: []
  },
  {
    id: 'prod-013',
    name: 'Vintage Victorian Gold Kada Pair',
    description: 'Pair of antique matte-finished 22K gold kadas with floral repoussé work and ruby gemstone eyes on lion-head terminals.',
    price: 2750,
    discountPrice: 2490,
    stock: 3,
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'bangles',
    material: '22K Gold',
    collection: 'royal',
    karat: '22K Antique Gold',
    weight: '52.0g',
    rating: 4.9,
    reviewCount: 18,
    reviews: []
  },
  {
    id: 'prod-014',
    name: 'Solitaire Diamond Studs (0.50 ct each)',
    description: 'Classic four-prong basket solitaire earrings featuring two perfectly matched certified diamonds with screw backs for ultimate security.',
    price: 890,
    discountPrice: 799,
    stock: 15,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605100804763-247f66126e28?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'earrings',
    material: 'Diamond',
    collection: 'daily',
    karat: '18K White Gold',
    weight: '2.1g',
    rating: 4.9,
    reviewCount: 88,
    isBestseller: true,
    reviews: []
  },
  {
    id: 'prod-015',
    name: 'Mangalsutra Contemporary Diamond Chain',
    description: 'Sacred black onyx beads intertwined with dainty 18K yellow gold and a modern infinity-shaped diamond pendant.',
    price: 620,
    discountPrice: 560,
    stock: 11,
    images: [
      'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'necklaces',
    material: 'Diamond',
    collection: 'daily',
    karat: '18K Yellow Gold',
    weight: '6.5g',
    rating: 4.8,
    reviewCount: 42,
    reviews: []
  },
  {
    id: 'prod-016',
    name: 'Emerald Cut Aquamarine & Diamond Cocktail Ring',
    description: 'An eye-catching 4.2 ct natural sky-blue aquamarine gemstone flanked by baguette diamonds on an 18K white gold band.',
    price: 1120,
    discountPrice: 980,
    stock: 6,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f66126e28?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'rings',
    material: 'Diamond',
    collection: 'contemporary',
    karat: '18K White Gold',
    weight: '5.6g',
    rating: 4.9,
    reviewCount: 15,
    isNewArrival: true,
    reviews: []
  },
  {
    id: 'prod-017',
    name: 'Temple Goddess Laxmi Coin Gold Necklace',
    description: 'Auspicious Kasu Mala featuring 32 embossed Goddess Laxmi gold coins with ruby and emerald accents in antique 22K matte gold.',
    price: 3800,
    discountPrice: 3450,
    stock: 4,
    images: [
      'https://images.unsplash.com/photo-1546193430-c2d207739ed7?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'necklaces',
    material: '22K Gold',
    collection: 'royal',
    karat: '22K Solid Gold',
    weight: '64.0g',
    rating: 5.0,
    reviewCount: 33,
    isBestseller: true,
    reviews: []
  },
  {
    id: 'prod-018',
    name: 'Princess Cut Solitaire Diamond Pendant',
    description: '0.75 ct sparkling princess square diamond set diagonally with invisible bail on a 16-inch 18K rose gold chain.',
    price: 680,
    discountPrice: 599,
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'pendants',
    material: 'Rose Gold',
    collection: 'daily',
    karat: '18K Rose Gold',
    weight: '3.4g',
    rating: 4.8,
    reviewCount: 28,
    reviews: []
  },
  {
    id: 'prod-019',
    name: 'Moroccan Filigree Chandbali Earrings',
    description: 'Crescent moon shaped chandbalis with intricate jaal filigree, tiny pearls fringe, and hand-cut uncut diamonds.',
    price: 940,
    discountPrice: 820,
    stock: 7,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1546193430-c2d207739ed7?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'earrings',
    material: '22K Gold',
    collection: 'wedding',
    karat: '22K Gold',
    weight: '16.8g',
    rating: 4.9,
    reviewCount: 37,
    isNewArrival: true,
    reviews: []
  },
  {
    id: 'prod-020',
    name: 'Regal Polki Diamond Bridal Matha Patti',
    description: 'Exquisite bridal forehead ornament with cascading pearls, kundan polki work, and vibrant meenakari back-enameling.',
    price: 1850,
    discountPrice: 1650,
    stock: 4,
    images: [
      'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1546193430-c2d207739ed7?q=80&w=800&auto=format&fit=crop'
    ],
    categoryId: 'sets',
    material: '22K Gold',
    collection: 'wedding',
    karat: '22K Gold',
    weight: '36.5g',
    rating: 5.0,
    reviewCount: 19,
    reviews: []
  }
];

export const MOCK_COUPONS: Coupon[] = [
  {
    code: 'AURA10',
    discountPercent: 10,
    minOrder: 100,
    description: '10% discount on all orders above $100'
  },
  {
    code: 'GOLD20',
    discountPercent: 20,
    maxDiscount: 400,
    minOrder: 500,
    description: '20% off on premium collections (Up to $400)'
  },
  {
    code: 'WELCOME50',
    discountPercent: 15,
    minOrder: 200,
    description: 'Special 15% Welcome Gift for new VIP patrons'
  }
];

export const MOCK_DEMO_USER = {
  id: 'usr-demo-001',
  name: 'Sophia Reynolds',
  email: 'sophia@example.com',
  phone: '+1 (555) 234-5678',
  address: '742 Evergreen Terrace, Suite 101',
  city: 'Beverly Hills',
  zipCode: '90210',
  country: 'United States'
};
