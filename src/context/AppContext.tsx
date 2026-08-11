import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  User, UserRole, Seller, Category, Brand, Product, Review, CartItem, 
  Order, OrderStatus, AdCampaign, Coupon, SellerWithdrawal, ActivityLog, 
  WebsiteSettings, SEOSettings, EmployeePermission, AdPlacementType 
} from '../types';
import { 
  initialUsers, initialCategories, initialBrands, initialSellers, 
  initialProducts, initialReviews, initialOrders, initialAdCampaigns, 
  initialCoupons, initialWebsiteSettings, initialSEOSettings 
} from '../data/mockData';
import { GoogleGenAI } from '@google/genai';

interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextType {
  // Portal & User Auth
  currentPortal: UserRole;
  setCurrentPortal: (portal: UserRole) => void;
  currentUser: User;
  setCurrentUser: (user: User) => void;
  users: User[];
  
  // Products, Categories, Brands
  products: Product[];
  categories: Category[];
  brands: Brand[];
  reviews: Review[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewCount'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleProductApproval: (id: string) => void;
  addCategory: (category: Omit<Category, 'id' | 'itemCount'>) => void;
  addBrand: (brand: Omit<Brand, 'id'>) => void;
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;

  // Sellers & Withdrawals
  sellers: Seller[];
  withdrawals: SellerWithdrawal[];
  registerSeller: (sellerData: Omit<Seller, 'id' | 'status' | 'rating' | 'totalSales' | 'totalEarnings' | 'pendingBalance' | 'withdrawnAmount' | 'joinedDate'>) => void;
  approveSeller: (id: string) => void;
  rejectSeller: (id: string) => void;
  updateSellerCommission: (id: string, rate: number) => void;
  requestWithdrawal: (sellerId: string, amount: number, accountDetails: string) => boolean;
  approveWithdrawal: (id: string) => void;

  // Cart & Wishlist
  cart: CartItem[];
  wishlist: string[]; // product IDs
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  activeCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };

  // Orders & Tracking
  orders: Order[];
  placeOrder: (orderData: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: string;
    paymentMethod: 'credit_card' | 'paypal' | 'upi' | 'cod';
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus, customNote?: string) => void;

  // Ads Platform
  adCampaigns: AdCampaign[];
  createAdCampaign: (campaign: Omit<AdCampaign, 'id' | 'spent' | 'impressions' | 'clicks'>) => void;
  toggleAdStatus: (id: string) => void;
  recordAdImpression: (id: string) => void;
  recordAdClick: (id: string) => void;

  // Coupons
  coupons: Coupon[];
  createCoupon: (coupon: Omit<Coupon, 'id' | 'usageCount'>) => void;
  deleteCoupon: (id: string) => void;

  // Settings & System
  websiteSettings: WebsiteSettings;
  updateWebsiteSettings: (settings: Partial<WebsiteSettings>) => void;
  seoSettings: SEOSettings;
  updateSEOSettings: (settings: Partial<SEOSettings>) => void;
  isAdminUnlocked: boolean;
  unlockAdmin: (pin: string) => boolean;
  lockAdmin: () => void;
  activityLogs: ActivityLog[];
  logActivity: (user: string, action: string, details: string, type?: ActivityLog['type']) => void;

  // Employees
  addEmployee: (employee: Omit<User, 'id' | 'role' | 'createdAt'>) => void;
  updateEmployeePermissions: (id: string, permissions: EmployeePermission[]) => void;

  // Utilities
  toasts: ToastMessage[];
  addToast: (title: string, description?: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  resetToDefaultData: () => void;
  generateAIProductDetails: (title: string, category: string) => Promise<{ description: string; tags: string[]; suggestedPrice: number }>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Persistent or initial states
  const [currentPortal, setCurrentPortal] = useState<UserRole>('customer');
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('omni_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });
  const [currentUser, setCurrentUser] = useState<User>(() => users[3] || initialUsers[3]);

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('omni_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('omni_categories');
    return saved ? JSON.parse(saved) : initialCategories;
  });

  const [brands, setBrands] = useState<Brand[]>(() => {
    const saved = localStorage.getItem('omni_brands');
    return saved ? JSON.parse(saved) : initialBrands;
  });

  const [sellers, setSellers] = useState<Seller[]>(() => {
    const saved = localStorage.getItem('omni_sellers');
    return saved ? JSON.parse(saved) : initialSellers;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('omni_reviews');
    return saved ? JSON.parse(saved) : initialReviews;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('omni_orders');
    return saved ? JSON.parse(saved) : initialOrders;
  });

  const [adCampaigns, setAdCampaigns] = useState<AdCampaign[]>(() => {
    const saved = localStorage.getItem('omni_ads');
    return saved ? JSON.parse(saved) : initialAdCampaigns;
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('omni_coupons');
    return saved ? JSON.parse(saved) : initialCoupons;
  });

  const [withdrawals, setWithdrawals] = useState<SellerWithdrawal[]>(() => {
    const saved = localStorage.getItem('omni_withdrawals');
    return saved ? JSON.parse(saved) : [];
  });

  const [websiteSettings, setWebsiteSettings] = useState<WebsiteSettings>(() => {
    const saved = localStorage.getItem('omni_website_settings');
    return saved ? JSON.parse(saved) : initialWebsiteSettings;
  });

  const [seoSettings, setSEOSettings] = useState<SEOSettings>(() => {
    const saved = localStorage.getItem('omni_seo_settings');
    return saved ? JSON.parse(saved) : initialSEOSettings;
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('omni_activity_logs');
    if (!saved) {
      return [
        { id: 'log-1', user: 'System', action: 'Platform Launch', details: 'OmniVendor initialized successfully.', timestamp: new Date().toLocaleString(), type: 'info' }
      ];
    }
    try {
      const parsed: ActivityLog[] = JSON.parse(saved);
      const seen = new Set<string>();
      return parsed.map((log, index) => {
        let id = log.id;
        if (!id || seen.has(id)) {
          id = `log-${Date.now()}-${index}-${Math.random().toString(36).substring(2, 7)}`;
        }
        seen.add(id);
        return { ...log, id };
      });
    } catch {
      return [
        { id: 'log-1', user: 'System', action: 'Platform Launch', details: 'OmniVendor initialized successfully.', timestamp: new Date().toLocaleString(), type: 'info' }
      ];
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('omni_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('omni_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to local storage
  useEffect(() => { localStorage.setItem('omni_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('omni_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('omni_categories', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('omni_brands', JSON.stringify(brands)); }, [brands]);
  useEffect(() => { localStorage.setItem('omni_sellers', JSON.stringify(sellers)); }, [sellers]);
  useEffect(() => { localStorage.setItem('omni_reviews', JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem('omni_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('omni_ads', JSON.stringify(adCampaigns)); }, [adCampaigns]);
  useEffect(() => { localStorage.setItem('omni_coupons', JSON.stringify(coupons)); }, [coupons]);
  useEffect(() => { localStorage.setItem('omni_withdrawals', JSON.stringify(withdrawals)); }, [withdrawals]);
  useEffect(() => { localStorage.setItem('omni_website_settings', JSON.stringify(websiteSettings)); }, [websiteSettings]);
  useEffect(() => { localStorage.setItem('omni_seo_settings', JSON.stringify(seoSettings)); }, [seoSettings]);
  useEffect(() => { localStorage.setItem('omni_activity_logs', JSON.stringify(activityLogs)); }, [activityLogs]);
  useEffect(() => { localStorage.setItem('omni_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('omni_wishlist', JSON.stringify(wishlist)); }, [wishlist]);

  // Toast Helpers
  const addToast = (title: string, description?: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const logActivity = (user: string, action: string, details: string, type: ActivityLog['type'] = 'info') => {
    const newLog: ActivityLog = {
      id: 'log-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      user,
      action,
      details,
      timestamp: new Date().toLocaleString(),
      type
    };
    setActivityLogs((prev) => [newLog, ...prev.slice(0, 99)]);
  };

  // Product Methods
  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewCount'>): Product => {
    const newProduct: Product = {
      ...productData,
      id: 'prod-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      rating: 5.0,
      reviewCount: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setProducts((prev) => [newProduct, ...prev]);
    logActivity(currentUser.name, 'Add Product', `Added product "${newProduct.title}"`);
    addToast('Product Added', `"${newProduct.title}" submitted successfully.`, 'success');
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => p.id === id ? { ...p, ...updates } : p));
    logActivity(currentUser.name, 'Update Product', `Updated product ID: ${id}`);
    addToast('Product Updated', 'Changes saved successfully.', 'success');
  };

  const deleteProduct = (id: string) => {
    const p = products.find(prod => prod.id === id);
    setProducts((prev) => prev.filter((item) => item.id !== id));
    logActivity(currentUser.name, 'Delete Product', `Deleted product ${p ? p.title : id}`, 'warning');
    addToast('Product Deleted', 'Item removed from catalog.', 'info');
  };

  const toggleProductApproval = (id: string) => {
    setProducts((prev) => prev.map((p) => {
      if (p.id === id) {
        const updated = !p.isApproved;
        logActivity(currentUser.name, 'Approval Toggle', `Product "${p.title}" approval: ${updated}`);
        addToast('Status Changed', `Product is now ${updated ? 'Approved' : 'Pending'}`, 'success');
        return { ...p, isApproved: updated };
      }
      return p;
    }));
  };

  const addCategory = (catData: Omit<Category, 'id' | 'itemCount'>) => {
    const newCat: Category = {
      ...catData,
      id: 'cat-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      itemCount: 0
    };
    setCategories((prev) => [...prev, newCat]);
    addToast('Category Added', `Category "${newCat.name}" created.`, 'success');
  };

  const addBrand = (brandData: Omit<Brand, 'id'>) => {
    const newBrand: Brand = {
      ...brandData,
      id: 'brand-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7)
    };
    setBrands((prev) => [...prev, newBrand]);
    addToast('Brand Added', `Brand "${newBrand.name}" registered.`, 'success');
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...reviewData,
      id: 'rev-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      date: new Date().toISOString().split('T')[0]
    };
    setReviews((prev) => [newReview, ...prev]);

    // Recalculate product rating
    const prodReviews = [...reviews.filter((r) => r.productId === reviewData.productId), newReview];
    const avgRating = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;

    setProducts((prev) => prev.map((p) => p.id === reviewData.productId ? {
      ...p,
      rating: parseFloat(avgRating.toFixed(1)),
      reviewCount: prodReviews.length
    } : p));

    addToast('Review Submitted', 'Thank you for your feedback!', 'success');
  };

  // Seller Methods
  const registerSeller = (sellerData: Omit<Seller, 'id' | 'status' | 'rating' | 'totalSales' | 'totalEarnings' | 'pendingBalance' | 'withdrawnAmount' | 'joinedDate'>) => {
    const newSeller: Seller = {
      ...sellerData,
      id: 'seller-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      status: 'pending',
      commissionRate: websiteSettings.platformCommissionPercent,
      rating: 5.0,
      totalSales: 0,
      totalEarnings: 0,
      pendingBalance: 0,
      withdrawnAmount: 0,
      joinedDate: new Date().toISOString().split('T')[0]
    };
    setSellers((prev) => [...prev, newSeller]);
    logActivity(newSeller.ownerName, 'Seller Registration', `Store "${newSeller.storeName}" registered and pending approval.`);
    addToast('Registration Submitted', 'Your seller application is under review by admin.', 'success');
  };

  const approveSeller = (id: string) => {
    setSellers((prev) => prev.map((s) => s.id === id ? { ...s, status: 'approved' } : s));
    const seller = sellers.find((s) => s.id === id);
    if (seller) {
      logActivity(currentUser.name, 'Approve Seller', `Approved seller "${seller.storeName}"`, 'success');
      addToast('Seller Approved', `"${seller.storeName}" is now an active vendor.`, 'success');
    }
  };

  const rejectSeller = (id: string) => {
    setSellers((prev) => prev.map((s) => s.id === id ? { ...s, status: 'rejected' } : s));
    addToast('Seller Application Rejected', 'Application was declined.', 'info');
  };

  const updateSellerCommission = (id: string, rate: number) => {
    setSellers((prev) => prev.map((s) => s.id === id ? { ...s, commissionRate: rate } : s));
    addToast('Commission Updated', `Commission set to ${rate}%`, 'success');
  };

  const requestWithdrawal = (sellerId: string, amount: number, accountDetails: string): boolean => {
    const seller = sellers.find((s) => s.id === sellerId);
    if (!seller || seller.pendingBalance < amount) {
      addToast('Withdrawal Failed', 'Insufficient pending balance.', 'error');
      return false;
    }

    const newReq: SellerWithdrawal = {
      id: 'wd-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      sellerId,
      sellerName: seller.storeName,
      amount,
      accountDetails,
      status: 'pending',
      requestedAt: new Date().toLocaleString()
    };

    setWithdrawals((prev) => [newReq, ...prev]);
    setSellers((prev) => prev.map((s) => s.id === sellerId ? {
      ...s,
      pendingBalance: s.pendingBalance - amount
    } : s));

    logActivity(seller.storeName, 'Withdrawal Requested', `Requested $${amount.toFixed(2)} payout.`);
    addToast('Request Submitted', 'Payout request submitted for approval.', 'success');
    return true;
  };

  const approveWithdrawal = (id: string) => {
    setWithdrawals((prev) => prev.map((w) => {
      if (w.id === id && w.status === 'pending') {
        // Update seller withdrawn amount
        setSellers((sPrev) => sPrev.map((sel) => sel.id === w.sellerId ? {
          ...sel,
          withdrawnAmount: sel.withdrawnAmount + w.amount
        } : sel));
        addToast('Payout Approved', `Disbursed $${w.amount.toFixed(2)} to ${w.sellerName}`, 'success');
        return { ...w, status: 'approved', processedAt: new Date().toLocaleString() };
      }
      return w;
    }));
  };

  // Cart & Wishlist
  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { product, quantity }];
    });
    addToast('Added to Cart', `Added ${quantity}x ${product.title}`, 'success');
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => prev.map((item) => item.product.id === productId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast('Removed from Wishlist', 'Item removed from saved list.', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        addToast('Saved to Wishlist', 'Item added to saved favorites.', 'success');
        return [...prev, productId];
      }
    });
  };

  const applyCoupon = (code: string) => {
    const found = coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase() && c.isActive);
    if (!found) {
      return { success: false, message: 'Invalid or expired promo code.' };
    }
    setActiveCoupon(found);
    addToast('Coupon Applied', `Code "${found.code}" applied!`, 'success');
    return { success: true, message: `Promo code ${found.code} applied successfully!` };
  };

  // Orders
  const placeOrder = (orderData: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: string;
    paymentMethod: 'credit_card' | 'paypal' | 'upi' | 'cod';
  }): Order => {
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    let discount = 0;
    if (activeCoupon) {
      discount = activeCoupon.discountType === 'percentage' 
        ? (subtotal * activeCoupon.discountValue) / 100 
        : activeCoupon.discountValue;
    }

    const shippingFee = subtotal >= websiteSettings.freeShippingThreshold ? 0 : websiteSettings.flatShippingRate;
    const tax = ((subtotal - discount) * websiteSettings.taxRatePercent) / 100;
    const total = Math.max(0, subtotal - discount + shippingFee + tax);

    const orderItems = cart.map((c) => ({
      productId: c.product.id,
      productTitle: c.product.title,
      productImage: c.product.images[0] || '',
      sellerId: c.product.sellerId,
      sellerName: c.product.sellerName,
      price: c.product.price,
      quantity: c.quantity
    }));

    const orderId = 'ORD-' + Math.floor(10000 + Math.random() * 90000);
    const trackingNumber = 'TRK-' + Math.floor(100000 + Math.random() * 900000) + '-US';

    const newOrder: Order = {
      id: orderId,
      customerName: orderData.customerName,
      customerEmail: orderData.customerEmail,
      customerPhone: orderData.customerPhone,
      shippingAddress: orderData.shippingAddress,
      items: orderItems,
      subtotal,
      discount,
      tax,
      shippingFee,
      total,
      paymentMethod: orderData.paymentMethod,
      paymentStatus: orderData.paymentMethod === 'cod' ? 'pending' : 'paid',
      status: 'pending',
      trackingNumber,
      trackingSteps: [
        { status: 'pending', title: 'Order Confirmed', description: 'Payment authorized and order received', timestamp: new Date().toLocaleString(), completed: true },
        { status: 'processing', title: 'Fulfillment in Progress', description: 'Seller packaging item', timestamp: 'Pending', completed: false },
        { status: 'shipped', title: 'Carrier Dispatch', description: 'Handed over to delivery courier', timestamp: 'Pending', completed: false },
        { status: 'delivered', title: 'Delivered', description: 'Expected arrival soon', timestamp: 'Pending', completed: false }
      ],
      createdAt: new Date().toISOString().split('T')[0]
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Update product stock and seller earnings
    orderItems.forEach((item) => {
      // Reduce product stock
      setProducts((pPrev) => pPrev.map((p) => p.id === item.productId ? { ...p, stock: Math.max(0, p.stock - item.quantity) } : p));
      
      // Credit seller pending balance (item price * qty minus platform commission)
      const seller = sellers.find((s) => s.id === item.sellerId);
      const commission = seller ? seller.commissionRate : websiteSettings.platformCommissionPercent;
      const itemTotal = item.price * item.quantity;
      const sellerShare = itemTotal * ((100 - commission) / 100);

      setSellers((sPrev) => sPrev.map((s) => s.id === item.sellerId ? {
        ...s,
        totalSales: s.totalSales + item.quantity,
        totalEarnings: s.totalEarnings + sellerShare,
        pendingBalance: s.pendingBalance + sellerShare
      } : s));
    });

    logActivity(orderData.customerName, 'Place Order', `Created order #${orderId} for $${total.toFixed(2)}`);
    clearCart();
    setActiveCoupon(null);
    addToast('Order Placed!', `Your order #${orderId} has been confirmed.`, 'success');

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, customNote?: string) => {
    setOrders((prev) => prev.map((o) => {
      if (o.id === orderId) {
        const updatedSteps = o.trackingSteps.map((step) => {
          if (step.status === status) {
            return {
              ...step,
              completed: true,
              timestamp: new Date().toLocaleString(),
              description: customNote || step.description
            };
          }
          return step;
        });

        // Mark previous steps completed as well
        const statusOrder: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered'];
        const targetIndex = statusOrder.indexOf(status);

        const markedSteps = updatedSteps.map((s) => {
          const sIdx = statusOrder.indexOf(s.status);
          if (sIdx <= targetIndex) {
            return { ...s, completed: true };
          }
          return s;
        });

        logActivity(currentUser.name, 'Order Status Updated', `Order #${orderId} changed to ${status.toUpperCase()}`);
        addToast('Order Updated', `Order #${orderId} is now ${status}.`, 'success');

        return {
          ...o,
          status,
          paymentStatus: status === 'delivered' ? 'paid' : o.paymentStatus,
          trackingSteps: markedSteps
        };
      }
      return o;
    }));
  };

  // Ads Engine
  const createAdCampaign = (campaignData: Omit<AdCampaign, 'id' | 'spent' | 'impressions' | 'clicks'>) => {
    const newAd: AdCampaign = {
      ...campaignData,
      id: 'ad-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      spent: 0,
      impressions: 0,
      clicks: 0
    };
    setAdCampaigns((prev) => [newAd, ...prev]);
    logActivity(currentUser.name, 'Create Ad Campaign', `Created campaign "${newAd.title}" (${newAd.placement})`);
    addToast('Ad Campaign Created', `Ad "${newAd.title}" published!`, 'success');
  };

  const toggleAdStatus = (id: string) => {
    setAdCampaigns((prev) => prev.map((ad) => ad.id === id ? {
      ...ad,
      status: ad.status === 'active' ? 'paused' : 'active'
    } : ad));
  };

  const recordAdImpression = (id: string) => {
    setAdCampaigns((prev) => prev.map((ad) => ad.id === id ? {
      ...ad,
      impressions: ad.impressions + 1
    } : ad));
  };

  const recordAdClick = (id: string) => {
    setAdCampaigns((prev) => prev.map((ad) => ad.id === id ? {
      ...ad,
      clicks: ad.clicks + 1,
      spent: Math.min(ad.budget, ad.spent + 0.25)
    } : ad));
  };

  // Coupons
  const createCoupon = (couponData: Omit<Coupon, 'id' | 'usageCount'>) => {
    const newCoupon: Coupon = {
      ...couponData,
      id: 'coup-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      usageCount: 0
    };
    setCoupons((prev) => [...prev, newCoupon]);
    addToast('Coupon Created', `Code "${newCoupon.code}" active!`, 'success');
  };

  const deleteCoupon = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    addToast('Coupon Deleted', 'Promo code removed.', 'info');
  };

  // Settings
  const updateWebsiteSettings = (settings: Partial<WebsiteSettings>) => {
    setWebsiteSettings((prev) => ({ ...prev, ...settings }));
    logActivity(currentUser.name, 'Update Site Settings', 'Global platform configuration updated.');
    addToast('Settings Saved', 'Platform settings updated.', 'success');
  };

  const updateSEOSettings = (settings: Partial<SEOSettings>) => {
    setSEOSettings((prev) => ({ ...prev, ...settings }));
    addToast('SEO Settings Saved', 'Search engine metadata updated.', 'success');
  };

  // Employees
  const addEmployee = (empData: Omit<User, 'id' | 'role' | 'createdAt'>) => {
    const newEmp: User = {
      ...empData,
      id: 'emp-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      role: 'employee',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setUsers((prev) => [...prev, newEmp]);
    logActivity(currentUser.name, 'Add Employee', `Added staff user "${newEmp.name}"`);
    addToast('Employee Created', `Staff account for ${newEmp.name} ready.`, 'success');
  };

  const updateEmployeePermissions = (id: string, permissions: EmployeePermission[]) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, employeePermissions: permissions } : u));
    addToast('Permissions Updated', 'Staff roles updated.', 'success');
  };

  const resetToDefaultData = () => {
    localStorage.clear();
    setUsers(initialUsers);
    setCurrentUser(initialUsers[3]);
    setProducts(initialProducts);
    setCategories(initialCategories);
    setBrands(initialBrands);
    setSellers(initialSellers);
    setReviews(initialReviews);
    setOrders(initialOrders);
    setAdCampaigns(initialAdCampaigns);
    setCoupons(initialCoupons);
    setWithdrawals([]);
    setWebsiteSettings(initialWebsiteSettings);
    setSEOSettings(initialSEOSettings);
    setCart([]);
    setWishlist([]);
    addToast('Database Reset', 'All data restored to factory defaults.', 'info');
  };

  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(false);

  const unlockAdmin = (pin: string): boolean => {
    const currentPin = websiteSettings.adminPin || '1234';
    if (pin === currentPin) {
      setIsAdminUnlocked(true);
      addToast('Admin Panel Unlocked', 'Granted access to Master Control Panel.', 'success');
      logActivity('Admin Security', 'Unlock Success', 'Admin Panel unlocked successfully with PIN.', 'success');
      return true;
    } else {
      addToast('Incorrect Admin PIN', 'Access Denied! Check your security PIN.', 'error');
      logActivity('Security System', 'Unlock Failed', 'Attempted Admin Panel access with invalid PIN.', 'danger');
      return false;
    }
  };

  const lockAdmin = () => {
    setIsAdminUnlocked(false);
    addToast('Admin Panel Locked', 'Admin portal security lock re-engaged.', 'info');
    logActivity('Admin Security', 'Manual Lock', 'Admin Panel locked manually.', 'info');
  };

  // Gemini AI Product Detail Generator
  const generateAIProductDetails = async (title: string, category: string) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY || '';
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        // Fallback simulation
        return {
          description: `Discover the top-tier quality of ${title}. Engineered for durability, modern style, and premium performance in the ${category} collection.`,
          tags: [category.toLowerCase(), 'premium', 'popular', 'new-arrival'],
          suggestedPrice: 99.99
        };
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Generate a compelling ecommerce product description, 4 relevant tags, and a realistic price for a product titled "${title}" in category "${category}". Respond with ONLY valid JSON like: {"description": "...", "tags": ["tag1", "tag2"], "suggestedPrice": 89.99}`
      });

      const text = response.text || '';
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);
      return {
        description: parsed.description || `Premium quality ${title}.`,
        tags: Array.isArray(parsed.tags) ? parsed.tags : ['featured', category.toLowerCase()],
        suggestedPrice: Number(parsed.suggestedPrice) || 79.99
      };
    } catch (err) {
      console.error('AI generation error:', err);
      return {
        description: `Premium grade ${title}. Designed with elegance and modern craftsmanship for ${category}.`,
        tags: [category.toLowerCase(), 'trending', 'quality'],
        suggestedPrice: 89.99
      };
    }
  };

  return (
    <AppContext.Provider value={{
      currentPortal,
      setCurrentPortal,
      currentUser,
      setCurrentUser,
      users,
      products,
      categories,
      brands,
      reviews,
      addProduct,
      updateProduct,
      deleteProduct,
      toggleProductApproval,
      addCategory,
      addBrand,
      addReview,
      sellers,
      withdrawals,
      registerSeller,
      approveSeller,
      rejectSeller,
      updateSellerCommission,
      requestWithdrawal,
      approveWithdrawal,
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      activeCoupon,
      applyCoupon,
      orders,
      placeOrder,
      updateOrderStatus,
      adCampaigns,
      createAdCampaign,
      toggleAdStatus,
      recordAdImpression,
      recordAdClick,
      coupons,
      createCoupon,
      deleteCoupon,
      websiteSettings,
      updateWebsiteSettings,
      seoSettings,
      updateSEOSettings,
      isAdminUnlocked,
      unlockAdmin,
      lockAdmin,
      activityLogs,
      logActivity,
      addEmployee,
      updateEmployeePermissions,
      toasts,
      addToast,
      removeToast,
      resetToDefaultData,
      generateAIProductDetails
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
