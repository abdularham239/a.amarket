import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Flame,
  ArrowRight,
  ShieldCheck,
  Star,
  Heart,
  ShoppingCart,
  Store,
  Clock,
  Filter
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { AdBanner } from '../ads/AdBanner';

interface CustomerHomeProps {
  onSelectProduct: (product: Product) => void;
  onNavigateCatalog: () => void;
}

export const CustomerHome: React.FC<CustomerHomeProps> = ({
  onSelectProduct,
  onNavigateCatalog
}) => {
  const {
    products,
    categories,
    sellers,
    addToCart,
    wishlist,
    toggleWishlist,
    settings
  } = useApp();

  // Flash Deal Timer Countdown state (e.g. 14 hours remaining)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashDeals = products.filter(p => p.isFlashDeal || p.discountPercent).slice(0, 4);
  const featuredProducts = products.filter(p => p.featured).slice(0, 8);

  return (
    <div className="space-y-12 pb-12">
      
      {/* Hero Section with Ad Banner Slider */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Main Hero Ad Slider */}
          <div className="lg:col-span-3">
            <AdBanner position="homepage_slider" className="min-h-[380px]" />
          </div>

          {/* Right Sidebar Ad */}
          <div className="hidden lg:block lg:col-span-1">
            <AdBanner position="sidebar_banner" className="h-full flex flex-col justify-between" />
          </div>
        </div>
      </section>

      {/* Categories Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Browse Popular Categories</h2>
            <p className="text-xs text-neutral-500">Discover top verified multi-vendor departments</p>
          </div>
          <button
            onClick={onNavigateCatalog}
            className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map(cat => (
            <div
              key={cat.id}
              onClick={onNavigateCatalog}
              className="group cursor-pointer bg-white border border-neutral-200 rounded-2xl p-4 text-center shadow-xs hover:shadow-md hover:border-amber-400 transition-all"
            >
              <div className="w-16 h-16 mx-auto mb-3 rounded-2xl overflow-hidden bg-neutral-100 group-hover:scale-105 transition-transform">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-extrabold text-xs text-slate-900 group-hover:text-amber-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-[10px] text-neutral-400 mt-0.5">{cat.productCount} Items Available</p>
            </div>
          ))}
        </div>
      </section>

      {/* Flash Sales & Deals Countdown */}
      <section className="bg-slate-900 text-white py-10 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-rose-500/20 text-rose-400 rounded-2xl border border-rose-500/30 animate-pulse">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                  <span>Flash Deals & Daily Discounts</span>
                  <span className="px-2 py-0.5 bg-rose-500 text-white text-[10px] font-extrabold rounded-full uppercase">
                    Up to 40% OFF
                  </span>
                </h2>
                <p className="text-xs text-slate-400">Limited quantity deals refreshed daily</p>
              </div>
            </div>

            {/* Countdown Box */}
            <div className="flex items-center gap-2 text-xs font-bold font-mono">
              <Clock className="w-4 h-4 text-amber-400" />
              <span className="text-slate-400 mr-1">Ends in:</span>
              <span className="px-2.5 py-1.5 bg-slate-800 rounded-lg text-amber-400 border border-slate-700">
                {String(timeLeft.hours).padStart(2, '0')}h
              </span>
              <span>:</span>
              <span className="px-2.5 py-1.5 bg-slate-800 rounded-lg text-amber-400 border border-slate-700">
                {String(timeLeft.minutes).padStart(2, '0')}m
              </span>
              <span>:</span>
              <span className="px-2.5 py-1.5 bg-slate-800 rounded-lg text-amber-400 border border-slate-700">
                {String(timeLeft.seconds).padStart(2, '0')}s
              </span>
            </div>
          </div>

          {/* Flash Deal Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {flashDeals.map(product => {
              const isLiked = wishlist.includes(product.id);
              return (
                <div
                  key={product.id}
                  className="bg-slate-800/80 rounded-2xl border border-slate-700/80 overflow-hidden shadow-lg group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 bg-slate-950 overflow-hidden">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        onClick={() => onSelectProduct(product)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                      />
                      {product.discountPercent && (
                        <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md shadow-xs">
                          -{product.discountPercent}% OFF
                        </span>
                      )}
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
                          isLiked ? 'bg-rose-500 text-white' : 'bg-slate-900/60 text-slate-300 hover:text-white'
                        }`}
                      >
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                        {product.sellerName}
                      </div>
                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="font-bold text-sm text-white line-clamp-2 hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        {product.title}
                      </h3>
                      <div className="flex items-center gap-1 text-amber-400 text-xs">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="font-bold">{product.rating}</span>
                        <span className="text-slate-400 text-[10px]">({product.reviewCount})</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 pt-0 space-y-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-black text-white">
                        {settings.currencySymbol} {product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-slate-500 line-through">
                          {settings.currencySymbol} {product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition-transform active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add To Cart</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Featured Products</h2>
            <p className="text-xs text-neutral-500">Handpicked items from top-rated store merchants</p>
          </div>
          <button
            onClick={onNavigateCatalog}
            className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 cursor-pointer"
          >
            <span>Explore All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map(product => {
            const isLiked = wishlist.includes(product.id);
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs hover:border-amber-400 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-neutral-100 overflow-hidden">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      onClick={() => onSelectProduct(product)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                    />
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
                        isLiked ? 'bg-rose-500 text-white' : 'bg-white/80 text-neutral-600 hover:text-slate-900'
                      }`}
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="text-[10px] font-extrabold text-neutral-400 uppercase tracking-wider flex items-center gap-1">
                      <Store className="w-3 h-3 text-emerald-600" />
                      <span>{product.sellerName}</span>
                    </div>
                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="font-bold text-sm text-slate-900 line-clamp-2 hover:text-amber-600 transition-colors cursor-pointer"
                    >
                      {product.title}
                    </h3>
                    <div className="flex items-center gap-1 text-amber-500 text-xs">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="font-bold text-slate-800">{product.rating}</span>
                      <span className="text-neutral-400 text-[10px]">({product.reviewCount})</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0 space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-black text-slate-900">
                      {settings.currencySymbol} {product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-neutral-400 line-through">
                        {settings.currencySymbol} {product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-extrabold text-xs rounded-xl shadow-xs transition-transform active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add To Cart</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Verified Sellers Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-100 rounded-3xl p-6 border border-neutral-200 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-900">Verified Marketplace Stores</h3>
              <p className="text-xs text-neutral-500">Shop directly from official merchant outlets</p>
            </div>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Vetted Sellers
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {sellers.map(seller => (
              <div key={seller.id} className="bg-white p-4 rounded-2xl border border-neutral-200 flex items-center gap-4">
                <img src={seller.logo} alt={seller.storeName} className="w-12 h-12 rounded-xl object-cover border border-neutral-200" />
                <div>
                  <h4 className="font-extrabold text-xs text-slate-900">{seller.storeName}</h4>
                  <p className="text-[10px] text-neutral-500">Owner: {seller.ownerName}</p>
                  <div className="flex items-center gap-1 text-[11px] text-amber-500 font-bold mt-1">
                    <Star className="w-3 h-3 fill-current" />
                    <span>{seller.rating} Rating</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
