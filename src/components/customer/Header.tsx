import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { 
  ShoppingBag, Heart, Search, ShieldCheck, Store, Users, 
  ChevronDown, Sparkles, SlidersHorizontal, PackageSearch, Menu, X, Globe, UserCheck
} from 'lucide-react';

interface HeaderProps {
  onNavigate?: (view: string, param?: string) => void;
  activeView: string;
  onOpenCart: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onNavigate, 
  activeView, 
  onOpenCart,
  searchQuery,
  setSearchQuery
}) => {
  const { 
    currentPortal, 
    setCurrentPortal, 
    cart, 
    wishlist, 
    currentUser, 
    setCurrentUser, 
    users,
    websiteSettings 
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPortalDropdownOpen, setIsPortalDropdownOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handlePortalSwitch = (portal: UserRole) => {
    setCurrentPortal(portal);
    setIsPortalDropdownOpen(false);

    // Switch default active user matching portal
    if (portal === 'admin') {
      const admin = users.find((u) => u.role === 'admin');
      if (admin) setCurrentUser(admin);
    } else if (portal === 'seller') {
      const seller = users.find((u) => u.role === 'seller');
      if (seller) setCurrentUser(seller);
    } else if (portal === 'employee') {
      const emp = users.find((u) => u.role === 'employee');
      if (emp) setCurrentUser(emp);
    } else {
      const cust = users.find((u) => u.role === 'customer');
      if (cust) setCurrentUser(cust);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      {/* Top Banner & Portal Switcher Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
              Multi-Vendor System
            </span>
            <p className="hidden md:block text-slate-300 text-xs">
              Free shipping on orders over {websiteSettings.currencySymbol}{websiteSettings.freeShippingThreshold}!
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick Portal Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsPortalDropdownOpen(!isPortalDropdownOpen)}
                className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white font-medium px-2.5 py-1 rounded-lg text-xs transition-colors"
              >
                <span className="capitalize">{currentPortal} Portal</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {isPortalDropdownOpen && (
                <div className="absolute right-0 mt-1 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-xl z-50 p-1 text-slate-200">
                  <div className="px-3 py-1.5 border-b border-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Switch Workspace
                  </div>
                  <button
                    onClick={() => handlePortalSwitch('customer')}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                      currentPortal === 'customer' ? 'bg-amber-400 text-slate-950 font-bold' : 'hover:bg-slate-800'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" /> Customer Website
                  </button>
                  <button
                    onClick={() => handlePortalSwitch('seller')}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                      currentPortal === 'seller' ? 'bg-amber-400 text-slate-950 font-bold' : 'hover:bg-slate-800'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5" /> Seller Dashboard
                  </button>
                  <button
                    onClick={() => handlePortalSwitch('admin')}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                      currentPortal === 'admin' ? 'bg-amber-400 text-slate-950 font-bold' : 'hover:bg-slate-800'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" /> Admin Control Panel
                  </button>
                  <button
                    onClick={() => handlePortalSwitch('employee')}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                      currentPortal === 'employee' ? 'bg-amber-400 text-slate-950 font-bold' : 'hover:bg-slate-800'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" /> Employee Staff Workspace
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 text-slate-400 text-xs">
              <UserCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-medium text-slate-200">{currentUser.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
        {/* Logo */}
        <div 
          onClick={() => onNavigate?.('home')} 
          className="flex items-center gap-2.5 cursor-pointer group shrink-0"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-slate-950 to-indigo-900 flex items-center justify-center text-amber-400 shadow-md group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-black text-slate-900 tracking-tight leading-none block">
              {websiteSettings.siteName}
            </span>
            <span className="text-[10px] text-slate-500 font-semibold tracking-wide">
              {websiteSettings.siteTagline}
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="hidden lg:flex flex-1 max-w-md mx-4 relative">
          <input
            type="text"
            placeholder="Search products, brands, or sellers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onNavigate?.('products');
            }}
            className="w-full bg-slate-100 hover:bg-slate-100/80 focus:bg-white text-slate-900 text-xs rounded-2xl py-2.5 pl-10 pr-10 border border-slate-200 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-all outline-none"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Nav Items & Actions */}
        <div className="flex items-center gap-3">
          <nav className="hidden md:flex items-center gap-5 text-xs font-bold text-slate-700 mr-2">
            <button 
              onClick={() => onNavigate?.('home')}
              className={`hover:text-slate-950 transition-colors ${activeView === 'home' ? 'text-slate-950 font-extrabold border-b-2 border-slate-900 pb-0.5' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => onNavigate?.('products')}
              className={`hover:text-slate-950 transition-colors ${activeView === 'products' ? 'text-slate-950 font-extrabold border-b-2 border-slate-900 pb-0.5' : ''}`}
            >
              Catalog
            </button>
            <button 
              onClick={() => onNavigate?.('tracking')}
              className={`hover:text-slate-950 transition-colors ${activeView === 'tracking' ? 'text-slate-950 font-extrabold border-b-2 border-slate-900 pb-0.5' : ''}`}
            >
              Order Tracking
            </button>
            <button 
              onClick={() => onNavigate?.('contact')}
              className={`hover:text-slate-950 transition-colors ${activeView === 'contact' ? 'text-slate-950 font-extrabold border-b-2 border-slate-900 pb-0.5' : ''}`}
            >
              Contact Us
            </button>
          </nav>

          {/* Wishlist Button */}
          <button
            onClick={() => onNavigate?.('wishlist')}
            className="relative p-2.5 text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-2xl transition-colors"
            title="Saved Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 bg-rose-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Drawer Toggle Button */}
          <button
            onClick={onOpenCart}
            className="relative bg-slate-900 hover:bg-slate-800 text-white p-2.5 px-4 rounded-2xl transition-colors flex items-center gap-2 shadow-sm font-bold text-xs"
          >
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="bg-amber-400 text-slate-950 text-[11px] font-extrabold rounded-full px-2 py-0.5">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 p-4 bg-white space-y-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 text-slate-900 text-xs rounded-xl py-2.5 pl-9 pr-3 border border-slate-200 outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-bold pt-2">
            <button 
              onClick={() => { onNavigate?.('home'); setIsMobileMenuOpen(false); }}
              className="p-3 bg-slate-100 rounded-xl text-slate-800 text-center"
            >
              Home
            </button>
            <button 
              onClick={() => { onNavigate?.('products'); setIsMobileMenuOpen(false); }}
              className="p-3 bg-slate-100 rounded-xl text-slate-800 text-center"
            >
              Catalog
            </button>
            <button 
              onClick={() => { onNavigate?.('tracking'); setIsMobileMenuOpen(false); }}
              className="p-3 bg-slate-100 rounded-xl text-slate-800 text-center"
            >
              Order Tracking
            </button>
            <button 
              onClick={() => { onNavigate?.('wishlist'); setIsMobileMenuOpen(false); }}
              className="p-3 bg-slate-100 rounded-xl text-slate-800 text-center"
            >
              Wishlist ({wishlist.length})
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
