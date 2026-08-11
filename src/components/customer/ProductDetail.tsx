import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdPlacement } from '../common/AdPlacement';
import { 
  Star, Heart, ShoppingBag, Truck, ShieldCheck, ArrowLeft, 
  Store, CheckCircle2, MessageSquare, Sparkles, Send, Tag, ChevronRight, UserCheck
} from 'lucide-react';

interface ProductDetailProps {
  productId: string;
  onBack?: () => void;
  onNavigateToCart?: () => void;
  onBuyNow?: () => void;
  onSelectProduct?: (id: string) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ 
  productId, 
  onBack, 
  onNavigateToCart,
  onBuyNow,
  onSelectProduct
}) => {
  const { 
    products, 
    sellers, 
    reviews, 
    addToCart, 
    toggleWishlist, 
    wishlist, 
    addReview, 
    websiteSettings,
    currentUser
  } = useApp();

  const product = products.find((p) => p.id === productId);
  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Review Modal State
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');

  // AI Assistant Query
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Product Not Found</h2>
        <button onClick={() => onBack?.()} className="bg-slate-900 text-white font-bold text-xs px-5 py-2.5 rounded-xl">
          Return to Catalog
        </button>
      </div>
    );
  }

  const seller = sellers.find((s) => s.id === product.sellerId);
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const isSaved = wishlist.includes(product.id);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    addReview({
      productId: product.id,
      userName: currentUser.name || 'Anonymous Customer',
      rating: newRating,
      comment: newComment,
      verifiedPurchase: true
    });

    setNewComment('');
    setIsReviewModalOpen(false);
  };

  const handleAskAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim()) return;

    setIsAiLoading(true);
    setTimeout(() => {
      setAiAnswer(
        `Based on ${product.title} specs: It features premium grade craftsmanship in ${product.category}. It carries a seller guarantee from ${product.sellerName} with ${product.stock} units in stock.`
      );
      setIsAiLoading(false);
    }, 800);
  };

  return (
    <div id="product-detail-view" className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <button onClick={() => onBack?.()} className="hover:text-slate-900 flex items-center gap-1 font-bold">
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
        <ChevronRight className="w-3 h-3 text-slate-400" />
        <span>{product.category}</span>
        <ChevronRight className="w-3 h-3 text-slate-400" />
        <span className="text-slate-900 font-semibold truncate max-w-xs">{product.title}</span>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square bg-slate-100 rounded-3xl overflow-hidden border border-slate-200">
            <img
              src={product.images[selectedImg] || product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            {product.compareAtPrice && (
              <span className="absolute top-4 left-4 bg-rose-500 text-white font-extrabold text-xs px-3 py-1.5 rounded-full shadow-md">
                SAVE {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImg(idx)}
                  className={`w-20 h-20 rounded-2xl border-2 overflow-hidden shrink-0 transition-all ${
                    selectedImg === idx ? 'border-slate-900 shadow-sm scale-95' : 'border-slate-200 opacity-70'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Meta & Purchase Box */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-amber-400/20 text-amber-700 font-extrabold text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider">
                {product.brand}
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs font-semibold text-slate-600">{product.category}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
              {product.title}
            </h1>

            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1 font-bold text-slate-900 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-400 font-normal">({product.reviewCount} Reviews)</span>
              </div>

              <span className={`font-bold px-2.5 py-1 rounded-lg text-[11px] ${
                product.stock > 0 
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}>
                {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-baseline gap-3">
            <span className="text-3xl font-black text-slate-900">
              {websiteSettings.currencySymbol}{product.price.toFixed(2)}
            </span>
            {product.compareAtPrice && (
              <span className="text-base text-slate-400 line-through font-medium">
                {websiteSettings.currencySymbol}{product.compareAtPrice.toFixed(2)}
              </span>
            )}
            <span className="text-xs text-slate-500 font-medium ml-auto">Taxes calculated at checkout</span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            {product.description}
          </p>

          {/* Quantity Selector & Action Buttons */}
          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-4">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Quantity</label>
              <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 font-bold"
                >
                  -
                </button>
                <span className="px-4 py-1.5 text-xs font-bold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => addToCart(product, quantity)}
                disabled={product.stock <= 0}
                className="flex-1 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-extrabold py-3.5 px-6 rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 text-xs"
              >
                <ShoppingBag className="w-4 h-4 text-amber-400" />
                Add to Shopping Cart
              </button>

              <button
                onClick={() => {
                  addToCart(product, quantity);
                  if (onBuyNow) {
                    onBuyNow();
                  } else if (onNavigateToCart) {
                    onNavigateToCart();
                  }
                }}
                disabled={product.stock <= 0}
                className="bg-amber-400 hover:bg-amber-300 disabled:bg-slate-200 text-slate-950 font-extrabold py-3.5 px-6 rounded-2xl transition-all shadow-sm text-xs"
              >
                Buy Now
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-3.5 rounded-2xl border transition-all ${
                  isSaved
                    ? 'bg-rose-500 text-white border-rose-500'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Heart className="w-5 h-5 fill-current" />
              </button>
            </div>
          </div>

          {/* Seller Storefront Card */}
          <div className="p-4 bg-white rounded-2xl border border-slate-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                <img src={seller?.logo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'} alt={product.sellerName} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                  {product.sellerName}
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
                </h4>
                <p className="text-[10px] text-slate-500">Certified Marketplace Vendor</p>
              </div>
            </div>
            <button className="text-xs font-extrabold text-slate-900 hover:text-amber-600 bg-slate-100 px-3 py-2 rounded-xl transition-colors">
              View Store
            </button>
          </div>
        </div>
      </div>

      {/* Product Page Ad Placement Slot */}
      <div className="pt-4">
        <AdPlacement placement="product_page" className="w-full" />
      </div>

      {/* AI Assistant Q&A Widget */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-3xl p-6 md:p-8 shadow-md">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-bold">Ask AI Product Assistant</h3>
        </div>
        <p className="text-xs text-slate-300 mb-4">
          Have a question about compatibility, material, or shipping details? Ask our intelligent catalog assistant.
        </p>

        <form onSubmit={handleAskAI} className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder={`Ask anything about "${product.title}"...`}
            value={aiQuestion}
            onChange={(e) => setAiQuestion(e.target.value)}
            className="flex-1 bg-slate-800 border border-slate-700 text-xs text-white px-4 py-3 rounded-2xl focus:outline-none focus:border-amber-400"
          />
          <button
            type="submit"
            disabled={isAiLoading}
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-5 py-3 rounded-2xl text-xs flex items-center gap-2 transition-colors shrink-0"
          >
            {isAiLoading ? 'Analyzing...' : 'Ask AI'}
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

        {aiAnswer && (
          <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-2xl text-xs text-slate-200">
            <p className="font-semibold text-amber-400 mb-1">AI Assistant Answer:</p>
            <p>{aiAnswer}</p>
          </div>
        )}
      </div>

      {/* Reviews & Ratings Section */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">Customer Reviews</h3>
            <p className="text-xs text-slate-500 mt-0.5">Real verified buyer ratings and experiences</p>
          </div>

          <button
            onClick={() => setIsReviewModalOpen(true)}
            className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-3 rounded-2xl transition-colors self-start md:self-auto flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-amber-400" /> Write a Review
          </button>
        </div>

        {productReviews.length === 0 ? (
          <p className="text-xs text-slate-500 italic text-center py-8">
            No reviews written yet. Be the first customer to share your thoughts!
          </p>
        ) : (
          <div className="space-y-4">
            {productReviews.map((rev) => (
              <div key={rev.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{rev.userName}</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded-md">
                      Verified Buyer
                    </span>
                  </div>
                  <span className="text-slate-400">{rev.date}</span>
                </div>

                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs text-slate-700 leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Review "{product.title}"</h3>
            
            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewRating(star)}
                      className="p-1 text-amber-400"
                    >
                      <Star className={`w-6 h-6 ${star <= newRating ? 'fill-amber-400' : 'text-slate-300'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Your Review</label>
                <textarea
                  required
                  rows={4}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share details about performance, fit, quality..."
                  className="w-full bg-slate-50 text-xs text-slate-900 p-3 rounded-2xl border border-slate-200 outline-none focus:border-slate-900"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-3 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-3 rounded-xl"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
