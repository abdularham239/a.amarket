import React, { useState } from 'react';
import {
  ShoppingBag,
  Search,
  Heart,
  ShoppingCart,
  User,
  Shield,
  Store,
  Briefcase,
  Megaphone,
  Truck,
  Menu,
  X,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole, EmployeeRoleType } from '../../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  openCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  openCart
}) => {
  const {
    currentRole,
    setCurrentRole,
    employeeRole,
    setEmployeeRole,
    cart,
    wishlist,
    categories,
    settings,
    sellers,
    activeSellerId,
    setActiveSellerId,
    getActiveAdsByPosition
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portalDropdownOpen, setPortalDropdownOpen] = useState(false);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const topHeaderAds = getActiveAdsByPosition('header_banner');
  const activeHeaderAd = topHeaderAds[0];

  const handlePortalChange = (role: UserRole) => {
    setCurrentRole(role);
    setPortalDropdownOpen(false);
    if (role === 'customer') setActiveTab('home');
    else if (role === 'admin') setActiveTab('admin_dashboard');
    else if (role === 'seller') setActiveTab('seller_dashboard');
    else if (role === 'employee') setActiveTab('employee_dashboard');
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 shadow-xs">
      {/* Top Notification / Header Ad Bar */}
      {activeHeaderAd && (
        <div className="bg-slate-900 text-white text-xs py-1.5 px-4 text-center flex items-center justify-center gap-2 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>{activeHeaderAd.title}</span>
          <button
            onClick={() => {
              setActiveTab('products');
            }}
            className="underline ml-2 text-amber-300 hover:text-amber-200 font-semibold cursor-pointer"
          >
            Explore Now →
          </button>
        </div>
      )}

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => {
                setCurrentRole('customer');
                setActiveTab('home');
              }}
              className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shadow-xs">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-slate-900">{settings.siteName}</span>
              <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-amber-100 text-amber-800 rounded">
                Marketplace
              </span>
            </button>
          </div>

          {/* Search Bar (When in Storefront) */}
          {currentRole === 'customer' && (
            <div className="flex-1 max-w-xl mx-4 hidden md:block">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products, brands, sellers..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onFocus={() => setActiveTab('products')}
                  className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-100 border border-neutral-300 rounded-full focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all"
                />
                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
              </div>
            </div>
          )}

          {/* Right Actions & Portal Switcher */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Multi-Portal Quick Switcher */}
            <div className="relative">
              <button
                onClick={() => setPortalDropdownOpen(!portalDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 transition-colors text-neutral-800 cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="capitalize">
                  {currentRole === 'customer'
                    ? 'Customer View'
                    : currentRole === 'admin'
                    ? 'Admin Control'
                    : currentRole === 'seller'
                    ? 'Seller Portal'
                    : 'Employee Portal'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
              </button>

              {portalDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-neutral-200 py-2 z-50 text-xs font-medium">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                    Switch App Portal
                  </div>
                  
                  <button
                    onClick={() => handlePortalChange('customer')}
                    className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-neutral-50 ${
                      currentRole === 'customer' ? 'bg-amber-50 text-slate-900 font-bold' : 'text-neutral-700'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4 text-amber-600" />
                    Customer Website Storefront
                  </button>

                  <button
                    onClick={() => handlePortalChange('admin')}
                    className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-neutral-50 ${
                      currentRole === 'admin' ? 'bg-amber-50 text-slate-900 font-bold' : 'text-neutral-700'
                    }`}
                  >
                    <Shield className="w-4 h-4 text-indigo-600" />
                    Admin Executive Panel
                  </button>

                  <button
                    onClick={() => handlePortalChange('seller')}
                    className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-neutral-50 ${
                      currentRole === 'seller' ? 'bg-amber-50 text-slate-900 font-bold' : 'text-neutral-700'
                    }`}
                  >
                    <Store className="w-4 h-4 text-emerald-600" />
                    Seller (Employer) Dashboard
                  </button>

                  <button
                    onClick={() => handlePortalChange('employee')}
                    className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-neutral-50 ${
                      currentRole === 'employee' ? 'bg-amber-50 text-slate-900 font-bold' : 'text-neutral-700'
                    }`}
                  >
                    <Briefcase className="w-4 h-4 text-purple-600" />
                    Employee / Staff Dashboard
                  </button>

                  <div className="border-t border-neutral-100 my-1 pt-1"></div>
                  
                  <button
                    onClick={() => {
                      setCurrentRole('customer');
                      setActiveTab('ad_platform');
                      setPortalDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 flex items-center gap-2 text-amber-700 font-semibold hover:bg-amber-50"
                  >
                    <Megaphone className="w-4 h-4 text-amber-600" />
                    Self-Service Ad Manager
                  </button>
                </div>
              )}
            </div>

            {/* Customer Storefront Toolbar */}
            {currentRole === 'customer' && (
              <>
                <button
                  onClick={() => setActiveTab('tracking')}
                  className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-slate-900 transition-colors"
                >
                  <Truck className="w-4 h-4 text-neutral-500" />
                  <span>Track Order</span>
                </button>

                <button
                  onClick={() => setActiveTab('wishlist')}
                  className="relative p-2 text-neutral-600 hover:text-slate-900 transition-colors"
                  title="Wishlist"
                >
                  <Heart className="w-5 h-5" />
                  {wishlist.length > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {wishlist.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={openCart}
                  className="relative p-2 text-neutral-600 hover:text-slate-900 transition-colors cursor-pointer"
                  title="Cart"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartItemCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-slate-900 text-amber-400 text-[10px] font-bold flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </button>
              </>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-neutral-600 hover:text-slate-900"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Category Navigation Bar (Customer View) */}
      {currentRole === 'customer' && (
        <div className="bg-neutral-50 border-t border-neutral-200 py-2 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs font-medium text-neutral-700 overflow-x-auto">
            <div className="flex items-center gap-6">
              <button
                onClick={() => setActiveTab('products')}
                className="font-bold text-slate-900 flex items-center gap-1.5 hover:text-amber-600"
              >
                All Products
              </button>
              {categories.slice(0, 5).map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab('products')}
                  className="hover:text-slate-900 transition-colors whitespace-nowrap"
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setActiveTab('ad_platform')}
                className="flex items-center gap-1 text-amber-700 font-bold hover:underline"
              >
                <Megaphone className="w-3.5 h-3.5 text-amber-600" />
                <span>Advertise with Us</span>
              </button>

              <button
                onClick={() => {
                  setCurrentRole('seller');
                  setActiveTab('seller_dashboard');
                }}
                className="flex items-center gap-1 text-emerald-700 font-bold hover:underline"
              >
                <Store className="w-3.5 h-3.5 text-emerald-600" />
                <span>Become a Seller</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-neutral-200 px-4 py-3 space-y-3">
          {currentRole === 'customer' && (
            <div className="mb-2">
              <input
                type="text"
                placeholder="Search items..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onFocus={() => setActiveTab('products')}
                className="w-full px-3 py-2 text-sm bg-neutral-100 border border-neutral-300 rounded-lg"
              />
            </div>
          )}

          <div className="flex flex-col gap-2 text-sm font-semibold text-neutral-800">
            {currentRole === 'customer' && (
              <>
                <button onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} className="text-left py-1 hover:text-amber-600">Home Store</button>
                <button onClick={() => { setActiveTab('products'); setMobileMenuOpen(false); }} className="text-left py-1 hover:text-amber-600">Product Catalog</button>
                <button onClick={() => { setActiveTab('tracking'); setMobileMenuOpen(false); }} className="text-left py-1 hover:text-amber-600">Track Order</button>
                <button onClick={() => { setActiveTab('wishlist'); setMobileMenuOpen(false); }} className="text-left py-1 hover:text-amber-600">Wishlist ({wishlist.length})</button>
                <button onClick={() => { setActiveTab('contact'); setMobileMenuOpen(false); }} className="text-left py-1 hover:text-amber-600">Contact Support</button>
              </>
            )}

            {currentRole === 'admin' && (
              <>
                <button onClick={() => { setActiveTab('admin_dashboard'); setMobileMenuOpen(false); }} className="text-left py-1">Executive Dashboard</button>
                <button onClick={() => { setActiveTab('admin_products'); setMobileMenuOpen(false); }} className="text-left py-1">Manage Catalog</button>
                <button onClick={() => { setActiveTab('admin_orders'); setMobileMenuOpen(false); }} className="text-left py-1">Manage Orders</button>
                <button onClick={() => { setActiveTab('admin_sellers'); setMobileMenuOpen(false); }} className="text-left py-1">Manage Sellers</button>
                <button onClick={() => { setActiveTab('admin_db'); setMobileMenuOpen(false); }} className="text-left py-1 text-indigo-600">Database Inspector (24 Tables)</button>
              </>
            )}

            {currentRole === 'seller' && (
              <>
                <button onClick={() => { setActiveTab('seller_dashboard'); setMobileMenuOpen(false); }} className="text-left py-1">Seller Overview</button>
                <button onClick={() => { setActiveTab('seller_products'); setMobileMenuOpen(false); }} className="text-left py-1">My Products</button>
                <button onClick={() => { setActiveTab('seller_orders'); setMobileMenuOpen(false); }} className="text-left py-1">My Orders</button>
                <button onClick={() => { setActiveTab('seller_wallet'); setMobileMenuOpen(false); }} className="text-left py-1">Wallet & Earnings</button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
