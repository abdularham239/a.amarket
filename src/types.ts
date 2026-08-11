export type UserRole = 'customer' | 'seller' | 'admin' | 'employee';

export type EmployeeRoleType = 
  | 'order_manager'
  | 'product_manager'
  | 'customer_support'
  | 'marketing_manager'
  | 'super_staff';

export interface EmployeeRole {
  id: string;
  name: string;
  permissions: string[];
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  roleId: EmployeeRoleType;
  roleName: string;
  status: 'active' | 'inactive';
  joinedDate: string;
  avatar: string;
}

export interface Seller {
  id: string;
  storeName: string;
  ownerName: string;
  email: string;
  phone: string;
  status: 'approved' | 'pending' | 'suspended';
  commissionRate: number; // percentage e.g. 10%
  balance: number;
  totalSales: number;
  rating: number;
  reviewCount: number;
  logo: string;
  joinedDate: string;
  bankDetails: {
    accountName: string;
    accountNumber: string;
    bankName: string;
  };
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  status: 'active' | 'blocked';
  joinedDate: string;
  address: string;
  city: string;
  country: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string; // Lucide icon name or image URL
  image: string;
  productCount: number;
  featured?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  productCount: number;
}

export interface ProductImage {
  id: string;
  url: string;
  isPrimary?: boolean;
}

export interface InventoryItem {
  sku: string;
  stockQuantity: number;
  lowStockThreshold: number;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  categoryId: string;
  categoryName: string;
  brandId?: string;
  brandName?: string;
  sellerId: string;
  sellerName: string;
  images: string[];
  thumbnail: string;
  rating: number;
  reviewCount: number;
  stock: number;
  sku: string;
  status: 'published' | 'pending' | 'draft' | 'rejected';
  featured?: boolean;
  isFlashDeal?: boolean;
  specifications: Record<string, string>;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  productTitle: string;
  customerId: string;
  customerName: string;
  customerAvatar: string;
  rating: number; // 1 to 5
  comment: string;
  createdAt: string;
  sellerReply?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type PaymentMethod = 'credit_card' | 'wallet' | 'easypaisa' | 'jazzcash' | 'cod';
export type PaymentStatus = 'paid' | 'unpaid' | 'refunded' | 'processing';

export interface OrderItem {
  productId: string;
  productTitle: string;
  productImage: string;
  price: number;
  quantity: number;
  sellerId: string;
  sellerName: string;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  trackingNumber?: string;
  carrier?: string;
}

export interface Order {
  id: string;
  trackingCode: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  totalAmount: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  shippingDetails: ShippingDetails;
  couponCode?: string;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

// Ads Management Platform Types
export type AdPositionType = 
  | 'homepage_slider'
  | 'header_banner'
  | 'sidebar_banner'
  | 'popup'
  | 'product_page'
  | 'category_page'
  | 'footer_banner';

export type AdPricingModel = 'CPC' | 'CPM';
export type AdMediaType = 'image' | 'video';

export interface TargetingCriteria {
  countries: string[];
  cities: string[];
  devices: ('desktop' | 'mobile' | 'tablet')[];
  ageRange: [number, number];
  gender: 'all' | 'male' | 'female';
}

export interface Advertisement {
  id: string;
  title: string;
  advertiserId: string; // Seller ID or Admin ID
  advertiserName: string;
  position: AdPositionType;
  mediaType: AdMediaType;
  mediaUrl: string;
  targetUrl: string;
  pricingModel: AdPricingModel;
  bidPrice: number; // Cost per click or cost per 1000 impressions
  dailyBudget: number;
  totalBudget: number;
  spentBudget: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'paused' | 'pending_approval' | 'completed' | 'rejected';
  targeting: TargetingCriteria;
  clicksCount: number;
  viewsCount: number;
  createdAt: string;
}

export interface AdClickLog {
  id: string;
  adId: string;
  adTitle: string;
  ipAddress: string;
  device: string;
  cost: number;
  timestamp: string;
}

export interface AdViewLog {
  id: string;
  adId: string;
  adTitle: string;
  device: string;
  cost: number;
  timestamp: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minSpend: number;
  maxDiscount?: number;
  usageLimit: number;
  usedCount: number;
  expiryDate: string;
  status: 'active' | 'expired' | 'disabled';
}

export interface WithdrawalRequest {
  id: string;
  sellerId: string;
  sellerName: string;
  amount: number;
  bankDetails: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAt: string;
  processedAt?: string;
}

export interface SupportTicket {
  id: string;
  senderName: string;
  senderEmail: string;
  senderRole: 'customer' | 'seller';
  subject: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  replies?: {
    id: string;
    sender: string;
    message: string;
    timestamp: string;
  }[];
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface SystemSettings {
  siteName: string;
  siteLogo: string;
  contactEmail: string;
  currencySymbol: string;
  defaultCommissionRate: number;
  enable2FA: boolean;
  enableReCAPTCHA: boolean;
  maintenanceMode: boolean;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  defaultCPC: number;
  defaultCPM: number;
}
