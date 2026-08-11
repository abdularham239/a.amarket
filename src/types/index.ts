export type UserRole = 'customer' | 'admin' | 'seller' | 'employee';

export type EmployeePermission = 'order_manager' | 'product_manager' | 'customer_support' | 'marketing_manager';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  employeePermissions?: EmployeePermission[];
  sellerId?: string;
  phone?: string;
  address?: string;
  createdAt: string;
}

export interface Seller {
  id: string;
  storeName: string;
  ownerName: string;
  email: string;
  phone: string;
  logo: string;
  banner: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  commissionRate: number; // percentage e.g. 10%
  rating: number;
  totalSales: number;
  totalEarnings: number;
  pendingBalance: number;
  withdrawnAmount: number;
  joinedDate: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  itemCount: number;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  costPrice?: number;
  images: string[];
  category: string;
  brand: string;
  sellerId: string;
  sellerName: string;
  stock: number;
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  isApproved: boolean;
  tags: string[];
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  productId: string;
  productTitle: string;
  productImage: string;
  sellerId: string;
  sellerName: string;
  price: number;
  quantity: number;
}

export interface OrderTrackingStep {
  status: OrderStatus;
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  shippingFee: number;
  total: number;
  paymentMethod: 'credit_card' | 'paypal' | 'upi' | 'cod';
  paymentStatus: 'paid' | 'pending' | 'failed';
  status: OrderStatus;
  trackingNumber: string;
  trackingSteps: OrderTrackingStep[];
  createdAt: string;
}

export type AdPlacementType = 
  | 'banner' 
  | 'video' 
  | 'popup' 
  | 'sidebar' 
  | 'homepage_slider' 
  | 'product_page' 
  | 'category_page';

export interface AdCampaign {
  id: string;
  title: string;
  advertiserName: string;
  placement: AdPlacementType;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  targetUrl: string;
  ctaText: string;
  status: 'active' | 'paused' | 'pending_approval';
  budget: number;
  spent: number;
  impressions: number;
  clicks: number;
  startDate: string;
  endDate: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minSpend: number;
  expiryDate: string;
  usageCount: number;
  usageLimit: number;
  isActive: boolean;
}

export interface SellerWithdrawal {
  id: string;
  sellerId: string;
  sellerName: string;
  amount: number;
  accountDetails: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAt: string;
  processedAt?: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  details: string;
  timestamp: string;
  type: 'info' | 'warning' | 'success' | 'danger';
}

export interface WebsiteSettings {
  siteName: string;
  siteTagline: string;
  contactEmail: string;
  contactPhone: string;
  currencySymbol: string;
  freeShippingThreshold: number;
  flatShippingRate: number;
  taxRatePercent: number;
  platformCommissionPercent: number;
  enableCod: boolean;
  enableOnlinePayment: boolean;
  maintenanceMode: boolean;
  adminPin?: string;
  adminPinEnabled?: boolean;
}

export interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  ogImage: string;
  googleAnalyticsId: string;
}
