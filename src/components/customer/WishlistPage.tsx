import React from 'react';
import { useApp } from '../../context/AppContext';
import { Heart, ShoppingBag, Trash2, ArrowLeft, Star } from 'lucide-react';

interface WishlistPageProps {
  onBack?: () => void;
  onSelectProduct?: (id: string) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({ onBack, onSelectProduct }) => {
  const { wishlist, products, addToCart, toggleWishlist, websiteSettings } = useApp();

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div id="wishlist-page" className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <button onClick={() => onBack?.()} className="text-xs font-bold text-slate-700 hover:text-slate-900 flex items-center gap-1">
        <ArrowLeft className="w-4 h-4" /> Continue Shopping
      </button>

      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" /> Saved Wishlist
          </h1>
          <p className="text-xs text-slate-500">Your bookmarked products and favorite marketplace items</p>
        </div>
        <span className="bg-slate-900 text-white font-extrabold text-xs px-3 py-1.5 rounded-xl">
          {savedProducts.length} Saved Items
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 p-8">
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto text-rose-400 mb-3">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold text-slate-900 mb-1">Your Wishlist is Empty</h3>
          <p className="text-xs text-slate-500 mb-4">Click the heart icon on any product to save it for later.</p>
          <button onClick={() => onBack?.()} className="bg-slate-900 text-white font-bold text-xs px-6 py-3 rounded-2xl">
            Explore Marketplace Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {savedProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100 cursor-pointer" onClick={() => onSelectProduct?.(product.id)}>
                <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(product.id);
                  }}
                  className="absolute top-3 right-3 p-2.5 rounded-2xl bg-rose-500 text-white shadow-md hover:bg-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-amber-600 uppercase">{product.category}</span>
                  <h3 
                    onClick={() => onSelectProduct?.(product.id)}
                    className="text-xs font-bold text-slate-900 line-clamp-2 cursor-pointer hover:text-amber-600 my-1"
                  >
                    {product.title}
                  </h3>
                  <p className="text-[10px] text-slate-500">Seller: {product.sellerName}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
                  <span className="text-sm font-black text-slate-900">
                    {websiteSettings.currencySymbol}{product.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => addToCart(product, 1)}
                    className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-amber-400" /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
