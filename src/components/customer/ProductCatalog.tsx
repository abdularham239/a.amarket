import React, { useState } from 'react';
import {
  Search,
  Filter,
  Star,
  Heart,
  ShoppingCart,
  Store,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { AdBanner } from '../ads/AdBanner';

interface ProductCatalogProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  searchQuery,
  setSearchQuery,
  onSelectProduct
}) => {
  const {
    products,
    categories,
    brands,
    sellers,
    addToCart,
    wishlist,
    toggleWishlist,
    settings
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedSeller, setSelectedSeller] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(50000);
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price_low' | 'price_high' | 'rating'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Filter Pipeline
  const filteredProducts = products.filter(p => {
    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchSeller = p.sellerName.toLowerCase().includes(q);
      const matchCat = p.categoryName.toLowerCase().includes(q);
      if (!matchTitle && !matchSeller && !matchCat) return false;
    }

    // Category
    if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;

    // Brand
    if (selectedBrand !== 'all' && p.brandId !== selectedBrand) return false;

    // Seller
    if (selectedSeller !== 'all' && p.sellerId !== selectedSeller) return false;

    // Price
    if (p.price > maxPrice) return false;

    // Rating
    if (p.rating < minRating) return false;

    // Stock
    if (inStockOnly && p.stock <= 0) return false;

    return true;
  });

  // Sort Pipeline
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price_low') return a.price - b.price;
    if (sortBy === 'price_high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-neutral-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Marketplace Catalog</h1>
          <p className="text-xs text-neutral-500">
            Showing {sortedProducts.length} verified products from multi-vendor merchant stores
          </p>
        </div>

        {/* Sort & Mobile Filter Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="md:hidden px-3.5 py-2 bg-neutral-100 hover:bg-neutral-200 rounded-xl text-xs font-bold text-slate-900 flex items-center gap-1.5 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>

          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="px-3.5 py-2 bg-neutral-100 border border-neutral-300 rounded-xl text-xs font-bold text-slate-900 focus:bg-white"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Left Sidebar Filters */}
        <div className={`md:block space-y-6 ${mobileFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-amber-500" />
                <span>Search Filters</span>
              </h3>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedBrand('all');
                  setSelectedSeller('all');
                  setMaxPrice(50000);
                  setMinRating(0);
                  setInStockOnly(false);
                  setSearchQuery('');
                }}
                className="text-[11px] font-bold text-amber-600 hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-slate-900">Department Category</label>
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-xl text-xs font-medium"
              >
                <option value="all">All Categories</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Brand Filter */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-slate-900">Brand</label>
              <select
                value={selectedBrand}
                onChange={e => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-xl text-xs font-medium"
              >
                <option value="all">All Brands</option>
                {brands.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>

            {/* Seller Filter */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-slate-900">Verified Seller Store</label>
              <select
                value={selectedSeller}
                onChange={e => setSelectedSeller(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-xl text-xs font-medium"
              >
                <option value="all">All Merchant Stores</option>
                {sellers.map(s => (
                  <option key={s.id} value={s.id}>{s.storeName}</option>
                ))}
              </select>
            </div>

            {/* Max Price Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-extrabold text-slate-900">
                <span>Max Price</span>
                <span>{settings.currencySymbol} {maxPrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="50000"
                step="1000"
                value={maxPrice}
                onChange={e => setMaxPrice(Number(e.target.value))}
                className="w-full accent-slate-900"
              />
            </div>

            {/* Rating Filter */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-slate-900">Minimum Rating</label>
              <div className="flex gap-1">
                {[0, 3, 4, 4.5].map(r => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-colors ${
                      minRating === r
                        ? 'bg-amber-400 border-amber-500 text-slate-950'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100'
                    }`}
                  >
                    {r === 0 ? 'Any' : `${r}★`}
                  </button>
                ))}
              </div>
            </div>

            {/* In Stock Checkbox */}
            <label className="flex items-center gap-2 text-xs font-bold text-slate-900 cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={e => setInStockOnly(e.target.checked)}
                className="rounded text-slate-900 accent-slate-900"
              />
              <span>In Stock Inventory Only</span>
            </label>
          </div>

          {/* Sidebar Sponsored Ad */}
          <AdBanner position="sidebar_banner" />
        </div>

        {/* Right Product Grid */}
        <div className="md:col-span-3 space-y-6">
          
          {sortedProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center space-y-3">
              <p className="text-lg font-bold text-slate-900">No products match your search criteria</p>
              <p className="text-xs text-neutral-500">Try adjusting your category, price range, or keyword filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map(product => {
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
                        {product.discountPercent && (
                          <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md shadow-xs">
                            -{product.discountPercent}% OFF
                          </span>
                        )}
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
                          <span className="text-neutral-400 text-[10px]">({product.reviewCount} reviews)</span>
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
          )}

          {/* Inline Product Page Ad Placement */}
          <div className="pt-4">
            <AdBanner position="product_page" />
          </div>

        </div>
      </div>

    </div>
  );
};
