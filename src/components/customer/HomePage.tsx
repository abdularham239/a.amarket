import React from 'react';
import { useApp } from '../../context/AppContext';
import { AdPlacement } from '../common/AdPlacement';
import { 
  ArrowRight, Star, ShoppingBag, Heart, ShieldCheck, Sparkles, 
  TrendingUp, CheckCircle, Tag, Store, Flame
} from 'lucide-react';

interface HomePageProps {
  onNavigate?: (view: string, param?: string) => void;
  onSelectProduct?: (productId: string) => void;
  onSelectCategory?: (category: string) => void;
  searchQuery?: string;
  initialCategory?: string;
}

export const HomePage: React.FC<HomePageProps> = ({ 
  onNavigate, 
  onSelectProduct,
  onSelectCategory
}) => {
  const { 
    products, 
    categories, 
    sellers, 
    reviews, 
    addToCart, 
    toggleWishlist, 
    wishlist, 
    websiteSettings 
  } = useApp();

  const featuredProducts = products.filter((p) => p.isApproved).slice(0, 8);
  const featuredSellers = sellers.filter((s) => s.status === 'approved');

  return (
    <div id="customer-homepage" className="space-y-16 pb-12">
      {/* 1. Hero Ad Campaign Slider */}
      <section className="max-w-7xl mx-auto px-4 pt-6">
        <AdPlacement placement="homepage_slider" className="w-full" />
      </section>

      {/* 2. Featured Categories Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-md">
              Explore Collections
            </span>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">Shop by Category</h2>
          </div>
          <button
            onClick={() => (onNavigate ? onNavigate('products') : onSelectCategory?.('all'))}
            className="text-xs font-extrabold text-slate-900 hover:text-amber-500 flex items-center gap-1 transition-colors"
          >
            View All Categories <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => (onNavigate ? onNavigate('products', cat.name) : onSelectCategory?.(cat.name))}
              className="group relative bg-white border border-slate-200 hover:border-slate-900 rounded-3xl p-4 text-center cursor-pointer transition-all hover:shadow-md overflow-hidden"
            >
              <div className="relative h-28 w-full rounded-2xl overflow-hidden mb-3">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors" />
              </div>
              <h3 className="text-xs font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">{cat.itemCount} Items</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Products Showcase */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-rose-500 bg-rose-500/10 px-2.5 py-1 rounded-md flex items-center gap-1 w-max">
              <Flame className="w-3 h-3" /> Trending Now
            </span>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">Featured Marketplace Items</h2>
          </div>
          <button
            onClick={() => (onNavigate ? onNavigate('products') : onSelectCategory?.('all'))}
            className="text-xs font-extrabold text-slate-900 hover:text-amber-500 flex items-center gap-1 transition-colors"
          >
            Explore Catalog <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => {
            const isSaved = wishlist.includes(product.id);
            return (
              <div
                key={product.id}
                className="group bg-white rounded-3xl border border-slate-200 hover:border-slate-900 transition-all hover:shadow-xl overflow-hidden flex flex-col"
              >
                {/* Product Image & Badges */}
                <div className="relative aspect-square overflow-hidden bg-slate-100 cursor-pointer" onClick={() => onSelectProduct?.(product.id)}>
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.compareAtPrice && (
                    <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md">
                      SAVE {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className={`absolute top-3 right-3 p-2.5 rounded-2xl backdrop-blur-md shadow-md transition-all ${
                      isSaved 
                        ? 'bg-rose-500 text-white' 
                        : 'bg-white/80 text-slate-700 hover:bg-white hover:text-rose-500'
                    }`}
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                      <span className="font-semibold text-amber-600">{product.category}</span>
                      <span className="flex items-center gap-1 font-bold text-slate-800">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {product.rating} ({product.reviewCount})
                      </span>
                    </div>

                    <h3 
                      onClick={() => onSelectProduct?.(product.id)}
                      className="text-sm font-bold text-slate-900 line-clamp-2 hover:text-amber-600 cursor-pointer transition-colors mb-2"
                    >
                      {product.title}
                    </h3>

                    <p className="text-[11px] text-slate-500 mb-3 flex items-center gap-1">
                      <Store className="w-3 h-3 text-slate-400" />
                      Sold by <span className="font-semibold text-slate-700">{product.sellerName}</span>
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-lg font-black text-slate-900">
                        {websiteSettings.currencySymbol}{product.price.toFixed(2)}
                      </span>
                      {product.compareAtPrice && (
                        <span className="text-xs text-slate-400 line-through ml-1.5">
                          {websiteSettings.currencySymbol}{product.compareAtPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => addToCart(product, 1)}
                      className="bg-slate-900 hover:bg-slate-800 text-white p-2.5 px-3.5 rounded-2xl font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Banner Ad Placement Slot */}
      <section className="max-w-7xl mx-auto px-4">
        <AdPlacement placement="banner" className="w-full" />
      </section>

      {/* 5. Verified Sellers / Independent Brands */}
      <section className="max-w-7xl mx-auto px-4 bg-slate-900 text-white rounded-3xl p-8 md:p-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-md">
              Certified Vendors
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white mt-1">Top Verified Sellers</h2>
            <p className="text-xs text-slate-400 mt-1">Shop directly from top rated independent store owners.</p>
          </div>
          <button
            onClick={() => onNavigate?.('become-seller')}
            className="bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-xs px-5 py-3 rounded-2xl transition-all self-start md:self-auto"
          >
            Become a Seller
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredSellers.map((seller) => (
            <div
              key={seller.id}
              className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 hover:border-amber-400/60 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={seller.logo}
                  alt={seller.storeName}
                  className="w-12 h-12 rounded-2xl object-cover border border-slate-700"
                />
                <div>
                  <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    {seller.storeName}
                    <ShieldCheck className="w-4 h-4 text-sky-400" />
                  </h3>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1 text-amber-400 font-bold">
                      <Star className="w-3 h-3 fill-amber-400" /> {seller.rating}
                    </span>
                    <span>•</span>
                    <span>{seller.totalSales}+ Sales</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-300 line-clamp-2 mb-4">
                {seller.description}
              </p>

              <button
                onClick={() => onNavigate?.('products')}
                className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs py-2.5 rounded-xl transition-colors"
              >
                Visit Storefront
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
            Customer Feedback
          </span>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">Loved by Shoppers Worldwide</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((rev) => (
            <div key={rev.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-md">
                  <CheckCircle className="w-3 h-3" /> Verified Buyer
                </span>
              </div>
              <p className="text-xs text-slate-700 italic mb-4">"{rev.comment}"</p>
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900">{rev.userName}</span>
                <span className="text-slate-400">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
