import { Product, Category, Brand, Seller, Order, AdCampaign, Coupon, Review, WebsiteSettings, SEOSettings, User } from '../types';

export const initialCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Electronics & Tech',
    slug: 'electronics',
    icon: 'Smartphone',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80',
    itemCount: 42
  },
  {
    id: 'cat-2',
    name: 'Fashion & Apparel',
    slug: 'fashion',
    icon: 'Shirt',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&auto=format&fit=crop&q=80',
    itemCount: 88
  },
  {
    id: 'cat-3',
    name: 'Home & Living',
    slug: 'home-living',
    icon: 'Home',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80',
    itemCount: 35
  },
  {
    id: 'cat-4',
    name: 'Sports & Fitness',
    slug: 'sports',
    icon: 'Dumbbell',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
    itemCount: 29
  },
  {
    id: 'cat-5',
    name: 'Beauty & Wellness',
    slug: 'beauty',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80',
    itemCount: 19
  }
];

export const initialBrands: Brand[] = [
  { id: 'brand-1', name: 'AuraTech', logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80' },
  { id: 'brand-2', name: 'UrbanThreads', logo: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=150&auto=format&fit=crop&q=80' },
  { id: 'brand-3', name: 'NordicNest', logo: 'https://images.unsplash.com/photo-1534349735944-2b3a6f7a268f?w=150&auto=format&fit=crop&q=80' },
  { id: 'brand-4', name: 'FitPulse', logo: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=150&auto=format&fit=crop&q=80' }
];

export const initialSellers: Seller[] = [
  {
    id: 'seller-1',
    storeName: 'TechSphere Official Store',
    ownerName: 'Alex Mercer',
    email: 'alex@techsphere.com',
    phone: '+1 (555) 234-5678',
    logo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80',
    description: 'Premier authorized distributor of high-end consumer electronics and computing gadgets.',
    status: 'approved',
    commissionRate: 8,
    rating: 4.9,
    totalSales: 1240,
    totalEarnings: 84900,
    pendingBalance: 12500,
    withdrawnAmount: 72400,
    joinedDate: '2024-01-15'
  },
  {
    id: 'seller-2',
    storeName: 'StyleVibe Apparel',
    ownerName: 'Sophia Chen',
    email: 'sophia@stylevibe.shop',
    phone: '+1 (555) 876-5432',
    logo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop&q=80',
    description: 'Trendy streetwear, sustainable cotton apparel, and handcrafted accessories.',
    status: 'approved',
    commissionRate: 10,
    rating: 4.8,
    totalSales: 890,
    totalEarnings: 34200,
    pendingBalance: 4800,
    withdrawnAmount: 29400,
    joinedDate: '2024-02-10'
  },
  {
    id: 'seller-3',
    storeName: 'PureKitchen & Home',
    ownerName: 'Marcus Vance',
    email: 'marcus@purekitchen.com',
    phone: '+1 (555) 345-6789',
    logo: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&auto=format&fit=crop&q=80',
    description: 'Minimalist Scandinavian cookware, coffee drippers, and ergonomic home decor.',
    status: 'pending',
    commissionRate: 10,
    rating: 4.6,
    totalSales: 120,
    totalEarnings: 5600,
    pendingBalance: 5600,
    withdrawnAmount: 0,
    joinedDate: '2024-04-01'
  }
];

export const initialProducts: Product[] = [
  {
    id: 'prod-1',
    title: 'AuraSound Pro Noise-Cancelling Headphones',
    slug: 'aurasound-pro-headphones',
    description: 'Experience studio-grade acoustic clarity with active hybrid noise cancellation, 40-hour battery life, and spatial audio support.',
    price: 249.99,
    compareAtPrice: 299.99,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Electronics & Tech',
    brand: 'AuraTech',
    sellerId: 'seller-1',
    sellerName: 'TechSphere Official Store',
    stock: 45,
    rating: 4.9,
    reviewCount: 128,
    isFeatured: true,
    isApproved: true,
    tags: ['audio', 'wireless', 'bluetooth', 'noise-cancelling'],
    createdAt: '2024-02-01'
  },
  {
    id: 'prod-2',
    title: 'UltraSlim OLED Smart Watch Series X',
    slug: 'ultraslim-oled-smart-watch',
    description: 'Track real-time heart rate, sleep metrics, GPS activities, and seamless smartphone notifications on a vibrant curved Retina display.',
    price: 189.50,
    compareAtPrice: 220.00,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Electronics & Tech',
    brand: 'FitPulse',
    sellerId: 'seller-1',
    sellerName: 'TechSphere Official Store',
    stock: 28,
    rating: 4.7,
    reviewCount: 94,
    isFeatured: true,
    isApproved: true,
    tags: ['smartwatch', 'fitness', 'gadget'],
    createdAt: '2024-02-15'
  },
  {
    id: 'prod-3',
    title: 'Organic Heavyweight Cotton Hoodie - Oversized Fit',
    slug: 'organic-heavyweight-cotton-hoodie',
    description: 'Crafted from 100% GOTS certified organic heavyweight French Terry cotton. Double-stitched seams and relaxed drop-shoulder cut.',
    price: 79.00,
    compareAtPrice: 95.00,
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Fashion & Apparel',
    brand: 'UrbanThreads',
    sellerId: 'seller-2',
    sellerName: 'StyleVibe Apparel',
    stock: 120,
    rating: 4.8,
    reviewCount: 64,
    isFeatured: true,
    isApproved: true,
    tags: ['hoodie', 'streetwear', 'cotton', 'organic'],
    createdAt: '2024-03-01'
  },
  {
    id: 'prod-4',
    title: 'Nordic Ceramic Coffee Dripper & Carafe Set',
    slug: 'nordic-ceramic-coffee-dripper',
    description: 'Hand-glazed matte ceramic pour-over coffee maker set with heat-resistant borosilicate glass server and bamboo lid.',
    price: 49.99,
    compareAtPrice: 59.99,
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Home & Living',
    brand: 'NordicNest',
    sellerId: 'seller-3',
    sellerName: 'PureKitchen & Home',
    stock: 15,
    rating: 4.6,
    reviewCount: 31,
    isFeatured: false,
    isApproved: true,
    tags: ['coffee', 'kitchen', 'ceramic', 'nordic'],
    createdAt: '2024-03-10'
  },
  {
    id: 'prod-5',
    title: 'Ergonomic Non-Slip Yoga Mat & Carrying Strap',
    slug: 'ergonomic-yoga-mat',
    description: 'Eco-friendly TPE material with laser-engraved alignment lines. Provides optimal joint cushioning and superior sweat resistance.',
    price: 39.95,
    compareAtPrice: 48.00,
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Sports & Fitness',
    brand: 'FitPulse',
    sellerId: 'seller-2',
    sellerName: 'StyleVibe Apparel',
    stock: 60,
    rating: 4.9,
    reviewCount: 82,
    isFeatured: true,
    isApproved: true,
    tags: ['yoga', 'fitness', 'mat', 'exercise'],
    createdAt: '2024-03-12'
  }
];

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userName: 'David Miller',
    rating: 5,
    comment: 'The active noise cancellation is unmatched! Blocked out all background airplane engine noise on my flight.',
    date: '2024-02-18',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    userName: 'Elena Rostova',
    rating: 4,
    comment: 'Very comfortable build and crisp highs. Battery life lasts easily 3-4 days of continuous listening.',
    date: '2024-02-22',
    verifiedPurchase: true
  }
];

export const initialOrders: Order[] = [
  {
    id: 'ORD-98214',
    customerName: 'Jonathan Reed',
    customerEmail: 'jonathan@example.com',
    customerPhone: '+1 (555) 901-2345',
    shippingAddress: '742 Evergreen Terrace, Springfield, OR 97477',
    items: [
      {
        productId: 'prod-1',
        productTitle: 'AuraSound Pro Noise-Cancelling Headphones',
        productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
        sellerId: 'seller-1',
        sellerName: 'TechSphere Official Store',
        price: 249.99,
        quantity: 1
      }
    ],
    subtotal: 249.99,
    discount: 25.00,
    tax: 18.00,
    shippingFee: 0,
    total: 242.99,
    paymentMethod: 'credit_card',
    paymentStatus: 'paid',
    status: 'shipped',
    trackingNumber: 'TRK-98214-US',
    trackingSteps: [
      { status: 'pending', title: 'Order Placed', description: 'Order confirmed by store', timestamp: '2024-04-01 10:30 AM', completed: true },
      { status: 'processing', title: 'Processing', description: 'Seller packed and ready for carrier pickup', timestamp: '2024-04-01 02:15 PM', completed: true },
      { status: 'shipped', title: 'In Transit', description: 'Package dispatched via Express Shipping', timestamp: '2024-04-02 09:00 AM', completed: true },
      { status: 'delivered', title: 'Out for Delivery', description: 'Expected arrival today', timestamp: 'Estimated', completed: false }
    ],
    createdAt: '2024-04-01'
  },
  {
    id: 'ORD-98215',
    customerName: 'Samantha Green',
    customerEmail: 'sam@example.com',
    customerPhone: '+1 (555) 678-1234',
    shippingAddress: '100 Market Street, Suite 400, San Francisco, CA 94105',
    items: [
      {
        productId: 'prod-3',
        productTitle: 'Organic Heavyweight Cotton Hoodie - Oversized Fit',
        productImage: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
        sellerId: 'seller-2',
        sellerName: 'StyleVibe Apparel',
        price: 79.00,
        quantity: 2
      }
    ],
    subtotal: 158.00,
    discount: 0,
    tax: 12.60,
    shippingFee: 5.00,
    total: 175.60,
    paymentMethod: 'paypal',
    paymentStatus: 'paid',
    status: 'delivered',
    trackingNumber: 'TRK-98215-US',
    trackingSteps: [
      { status: 'pending', title: 'Order Placed', description: 'Order confirmed', timestamp: '2024-03-28 08:00 AM', completed: true },
      { status: 'processing', title: 'Processing', description: 'Item packaged', timestamp: '2024-03-28 11:30 AM', completed: true },
      { status: 'shipped', title: 'Shipped', description: 'Dispatched via FedEx', timestamp: '2024-03-29 02:00 PM', completed: true },
      { status: 'delivered', title: 'Delivered', description: 'Package left at front doorstep', timestamp: '2024-03-31 04:20 PM', completed: true }
    ],
    createdAt: '2024-03-28'
  }
];

export const initialAdCampaigns: AdCampaign[] = [
  {
    id: 'ad-1',
    title: 'Spring Tech Festival - Up to 40% Off',
    advertiserName: 'TechSphere Official Store',
    placement: 'homepage_slider',
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80',
    targetUrl: '/category/electronics',
    ctaText: 'Shop Tech Deals',
    status: 'active',
    budget: 500,
    spent: 245,
    impressions: 14200,
    clicks: 1280,
    startDate: '2024-04-01',
    endDate: '2024-04-30'
  },
  {
    id: 'ad-2',
    title: 'Minimalist Coffee Studio Banner',
    advertiserName: 'PureKitchen & Home',
    placement: 'banner',
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&auto=format&fit=crop&q=80',
    targetUrl: '/product/nordic-ceramic-coffee-dripper',
    ctaText: 'Discover Scandinavian Brews',
    status: 'active',
    budget: 300,
    spent: 110,
    impressions: 8900,
    clicks: 640,
    startDate: '2024-04-05',
    endDate: '2024-05-05'
  },
  {
    id: 'ad-3',
    title: 'New Streetwear Drop Alert',
    advertiserName: 'StyleVibe Apparel',
    placement: 'popup',
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80',
    targetUrl: '/category/fashion',
    ctaText: 'Claim 15% Extra Off',
    status: 'active',
    budget: 200,
    spent: 85,
    impressions: 4300,
    clicks: 410,
    startDate: '2024-04-02',
    endDate: '2024-04-20'
  },
  {
    id: 'ad-4',
    title: 'Fitness Gear Showcase',
    advertiserName: 'FitPulse',
    placement: 'sidebar',
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
    targetUrl: '/category/sports',
    ctaText: 'Upgrade Workout',
    status: 'active',
    budget: 150,
    spent: 60,
    impressions: 3100,
    clicks: 210,
    startDate: '2024-04-01',
    endDate: '2024-04-30'
  }
];

export const initialCoupons: Coupon[] = [
  {
    id: 'coup-1',
    code: 'WELCOME10',
    discountType: 'percentage',
    discountValue: 10,
    minSpend: 50,
    expiryDate: '2024-12-31',
    usageCount: 142,
    usageLimit: 500,
    isActive: true
  },
  {
    id: 'coup-2',
    code: 'SUPER20',
    discountType: 'fixed',
    discountValue: 20,
    minSpend: 150,
    expiryDate: '2024-06-30',
    usageCount: 56,
    usageLimit: 200,
    isActive: true
  }
];

export const initialWebsiteSettings: WebsiteSettings = {
  siteName: 'OmniVendor Marketplace',
  siteTagline: 'The Ultimate Multi-Vendor Commerce Platform',
  contactEmail: 'support@omnivendor.store',
  contactPhone: '+1 (800) 555-OMNI',
  currencySymbol: '$',
  freeShippingThreshold: 99,
  flatShippingRate: 7.99,
  taxRatePercent: 8,
  platformCommissionPercent: 10,
  enableCod: true,
  enableOnlinePayment: true,
  maintenanceMode: false,
  adminPin: '1234',
  adminPinEnabled: true
};

export const initialSEOSettings: SEOSettings = {
  metaTitle: 'OmniVendor - Buy & Sell Electronics, Fashion, Home & Sports',
  metaDescription: 'Discover thousands of curated products from top independent brands and certified sellers with fast shipping and buyer protection.',
  metaKeywords: 'e-commerce, multi-vendor, marketplace, online shopping, electronics, clothing',
  ogImage: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&auto=format&fit=crop&q=80',
  googleAnalyticsId: 'G-OMNIVENDOR123'
};

export const initialUsers: User[] = [
  {
    id: 'usr-admin',
    name: 'Eleanor Vance (Admin)',
    email: 'admin@omnivendor.store',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-01-01'
  },
  {
    id: 'usr-seller-1',
    name: 'Alex Mercer (TechSphere)',
    email: 'alex@techsphere.com',
    role: 'seller',
    sellerId: 'seller-1',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-01-15'
  },
  {
    id: 'usr-employee-1',
    name: 'Jordan Lee (Staff)',
    email: 'jordan@omnivendor.store',
    role: 'employee',
    employeePermissions: ['order_manager', 'customer_support'],
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-02-01'
  },
  {
    id: 'usr-customer-1',
    name: 'Jonathan Reed',
    email: 'jonathan@example.com',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 901-2345',
    address: '742 Evergreen Terrace, Springfield, OR 97477',
    createdAt: '2024-03-01'
  }
];
