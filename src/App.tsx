import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/customer/Header';
import { Footer } from './components/customer/Footer';
import { HomePage } from './components/customer/HomePage';
import { ProductDetail } from './components/customer/ProductDetail';
import { CheckoutPage } from './components/customer/CheckoutPage';
import { OrderTrackingPage } from './components/customer/OrderTrackingPage';
import { WishlistPage } from './components/customer/WishlistPage';
import { ContactUsPage } from './components/customer/ContactUsPage';
import { BecomeSellerPage } from './components/customer/BecomeSellerPage';
import { CartDrawer } from './components/customer/CartDrawer';

import { SellerDashboard } from './components/seller/SellerDashboard';
import { SellerProductManager } from './components/seller/SellerProductManager';
import { SellerOrderManager } from './components/seller/SellerOrderManager';
import { SellerEarningsWithdraw } from './components/seller/SellerEarningsWithdraw';

import { AdminDashboard } from './components/admin/AdminDashboard';
import { ManageProducts } from './components/admin/ManageProducts';
import { ManageCategoriesBrands } from './components/admin/ManageCategoriesBrands';
import { ManageSellers } from './components/admin/ManageSellers';
import { ManageOrders } from './components/admin/ManageOrders';
import { ManageCustomersEmployees } from './components/admin/ManageCustomersEmployees';
import { AdsManagement } from './components/admin/AdsManagement';
import { ManageCouponsReports } from './components/admin/ManageCouponsReports';
import { WebsiteAndSecuritySettings } from './components/admin/WebsiteAndSecuritySettings';
import { DatabaseInspector } from './components/admin/DatabaseInspector';
import { AdminLockModal } from './components/admin/AdminLockModal';

import { EmployeeDashboard } from './components/employee/EmployeeDashboard';

import { AdPlacement } from './components/common/AdPlacement';
import { AdPopupModal } from './components/common/AdPopupModal';
import { ToastContainer } from './components/common/ToastContainer';

import { 
  Store, ShieldCheck, Users, Globe, LayoutDashboard, Package, 
  ShoppingBag, DollarSign, Tag, Megaphone, Settings, Database,
  ArrowRight, ShieldAlert, Sparkles, Lock
} from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentPortal, setCurrentPortal, websiteSettings, isAdminUnlocked, lockAdmin } = useApp();

  // Navigation state for Customer view
  const [activeView, setActiveView] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Tab state for Seller Portal
  const [sellerTab, setSellerTab] = useState<string>('overview');

  // Tab state for Admin Portal
  const [adminTab, setAdminTab] = useState<string>('overview');

  const handleNavigate = (view: string, param?: string) => {
    setActiveView(view);
    if (view === 'product-detail' && param) {
      setSelectedProductId(param);
    } else if (view === 'products' && param) {
      setSelectedCategory(param);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between selection:bg-amber-400 selection:text-slate-950">
      <ToastContainer />
      <AdPopupModal />

      {/* CUSTOMER PORTAL */}
      {currentPortal === 'customer' && (
        <>
          <AdPlacement placement="banner" className="bg-gradient-to-r from-amber-500 to-indigo-900 text-white" />
          <Header
            onNavigate={handleNavigate}
            activeView={activeView}
            onOpenCart={() => setIsCartOpen(true)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          <main className="flex-1 pb-16">
            {activeView === 'home' && (
              <HomePage
                onNavigate={handleNavigate}
                onSelectProduct={(id) => handleNavigate('product-detail', id)}
                onSelectCategory={(cat) => handleNavigate('products', cat)}
                searchQuery={searchQuery}
              />
            )}

            {activeView === 'products' && (
              <HomePage
                onNavigate={handleNavigate}
                onSelectProduct={(id) => handleNavigate('product-detail', id)}
                onSelectCategory={(cat) => handleNavigate('products', cat)}
                searchQuery={searchQuery}
                initialCategory={selectedCategory || undefined}
              />
            )}

            {activeView === 'product-detail' && selectedProductId && (
              <ProductDetail
                productId={selectedProductId}
                onBack={() => handleNavigate('home')}
                onSelectProduct={(id) => handleNavigate('product-detail', id)}
                onNavigateToCart={() => {
                  setIsCartOpen(false);
                  handleNavigate('checkout');
                }}
                onBuyNow={() => {
                  setIsCartOpen(false);
                  handleNavigate('checkout');
                }}
              />
            )}

            {activeView === 'checkout' && (
              <CheckoutPage 
                onOrderPlaced={() => handleNavigate('tracking')} 
                onBack={() => handleNavigate('home')}
              />
            )}

            {activeView === 'tracking' && (
              <OrderTrackingPage onBack={() => handleNavigate('home')} />
            )}

            {activeView === 'wishlist' && (
              <WishlistPage
                onBack={() => handleNavigate('home')}
                onSelectProduct={(id) => handleNavigate('product-detail', id)}
              />
            )}

            {activeView === 'contact' && (
              <ContactUsPage onBack={() => handleNavigate('home')} />
            )}

            {activeView === 'become-seller' && (
              <BecomeSellerPage
                onBack={() => handleNavigate('home')}
                onGoToDashboard={() => setCurrentPortal('seller')}
              />
            )}
          </main>

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            onCheckout={() => {
              setIsCartOpen(false);
              handleNavigate('checkout');
            }}
          />

          <Footer onNavigate={handleNavigate} />
        </>
      )}

      {/* SELLER PORTAL */}
      {currentPortal === 'seller' && (
        <>
          <div className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black">
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-black tracking-tight">{websiteSettings.siteName} Vendor Portal</h2>
                  <p className="text-[10px] text-slate-400">Independent Seller Control Hub</p>
                </div>
              </div>

              <button
                onClick={() => setCurrentPortal('customer')}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-3.5 py-1.5 rounded-xl transition-colors flex items-center gap-1"
              >
                <Globe className="w-3.5 h-3.5" /> Back to Storefront
              </button>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 flex-1 w-full">
            {/* Seller Nav Tabs */}
            <div className="bg-white p-2 rounded-2xl border border-slate-200 flex flex-wrap gap-1 shadow-xs">
              <button
                onClick={() => setSellerTab('overview')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 ${
                  sellerTab === 'overview' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-amber-400" /> Overview Dashboard
              </button>
              <button
                onClick={() => setSellerTab('products')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 ${
                  sellerTab === 'products' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Package className="w-4 h-4 text-amber-400" /> Catalog Inventory
              </button>
              <button
                onClick={() => setSellerTab('orders')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 ${
                  sellerTab === 'orders' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <ShoppingBag className="w-4 h-4 text-amber-400" /> Store Orders
              </button>
              <button
                onClick={() => setSellerTab('earnings')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 ${
                  sellerTab === 'earnings' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <DollarSign className="w-4 h-4 text-amber-400" /> Payout & Earnings
              </button>
            </div>

            {sellerTab === 'overview' && <SellerDashboard onNavigateTab={(t) => setSellerTab(t)} />}
            {sellerTab === 'products' && <SellerProductManager />}
            {sellerTab === 'orders' && <SellerOrderManager />}
            {sellerTab === 'earnings' && <SellerEarningsWithdraw />}
          </div>

          <Footer onNavigate={handleNavigate} />
        </>
      )}

      {/* ADMIN PORTAL */}
      {currentPortal === 'admin' && (
        <>
          {websiteSettings.adminPinEnabled !== false && !isAdminUnlocked && (
            <AdminLockModal />
          )}

          <div className="bg-slate-950 text-white border-b border-slate-800 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-black tracking-tight">{websiteSettings.siteName} Master Control Panel</h2>
                  <p className="text-[10px] text-slate-400">System Admin & Marketplace Governance</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {websiteSettings.adminPinEnabled !== false && (
                  <button
                    onClick={lockAdmin}
                    className="bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1 border border-slate-700"
                    title="Lock Admin Control Panel"
                  >
                    <Lock className="w-3.5 h-3.5 text-amber-400" /> Lock Panel
                  </button>
                )}

                <button
                  onClick={() => setCurrentPortal('customer')}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-3.5 py-1.5 rounded-xl transition-colors flex items-center gap-1"
                >
                  <Globe className="w-3.5 h-3.5" /> Back to Storefront
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 flex-1 w-full">
            {/* Admin Nav Tabs */}
            <div className="bg-white p-2 rounded-2xl border border-slate-200 flex flex-wrap gap-1 shadow-xs overflow-x-auto">
              <button
                onClick={() => setAdminTab('overview')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'overview' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-amber-400" /> Platform Overview
              </button>
              <button
                onClick={() => setAdminTab('products')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'products' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Package className="w-4 h-4 text-amber-400" /> Products
              </button>
              <button
                onClick={() => setAdminTab('categories')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'categories' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Tag className="w-4 h-4 text-amber-400" /> Categories & Brands
              </button>
              <button
                onClick={() => setAdminTab('sellers')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'sellers' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Store className="w-4 h-4 text-amber-400" /> Sellers & Payouts
              </button>
              <button
                onClick={() => setAdminTab('orders')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'orders' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <ShoppingBag className="w-4 h-4 text-amber-400" /> All Orders
              </button>
              <button
                onClick={() => setAdminTab('staff')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'staff' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Users className="w-4 h-4 text-amber-400" /> Staff & Roles
              </button>
              <button
                onClick={() => setAdminTab('ads')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'ads' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Megaphone className="w-4 h-4 text-amber-400" /> Google Ads Manager
              </button>
              <button
                onClick={() => setAdminTab('coupons')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'coupons' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Tag className="w-4 h-4 text-amber-400" /> Coupons & CSV Reports
              </button>
              <button
                onClick={() => setAdminTab('settings')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'settings' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Settings className="w-4 h-4 text-amber-400" /> Site Settings & SEO
              </button>
              <button
                onClick={() => setAdminTab('database')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  adminTab === 'database' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Database className="w-4 h-4 text-amber-400" /> Database & Logs
              </button>
            </div>

            {adminTab === 'overview' && <AdminDashboard onNavigateTab={(t) => setAdminTab(t)} />}
            {adminTab === 'products' && <ManageProducts />}
            {adminTab === 'categories' && <ManageCategoriesBrands />}
            {adminTab === 'sellers' && <ManageSellers />}
            {adminTab === 'orders' && <ManageOrders />}
            {adminTab === 'staff' && <ManageCustomersEmployees />}
            {adminTab === 'ads' && <AdsManagement />}
            {adminTab === 'coupons' && <ManageCouponsReports />}
            {adminTab === 'settings' && <WebsiteAndSecuritySettings />}
            {adminTab === 'database' && <DatabaseInspector />}
          </div>

          <Footer onNavigate={handleNavigate} />
        </>
      )}

      {/* EMPLOYEE PORTAL */}
      {currentPortal === 'employee' && (
        <>
          <div className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-black tracking-tight">{websiteSettings.siteName} Employee Workspace</h2>
                  <p className="text-[10px] text-slate-400">Granular Role Staff Portal</p>
                </div>
              </div>

              <button
                onClick={() => setCurrentPortal('customer')}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-3.5 py-1.5 rounded-xl transition-colors flex items-center gap-1"
              >
                <Globe className="w-3.5 h-3.5" /> Back to Storefront
              </button>
            </div>
          </div>

          <div className="flex-1 w-full">
            <EmployeeDashboard />
          </div>

          <Footer onNavigate={handleNavigate} />
        </>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
