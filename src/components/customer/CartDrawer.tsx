import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, ShoppingBag, Trash2, ArrowRight, Tag, ShieldCheck, Sparkles 
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, onProceedToCheckout }) => {
  const { 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    clearCart, 
    applyCoupon, 
    activeCoupon, 
    websiteSettings 
  } = useApp();

  const [couponCode, setCouponCode] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  
  let discount = 0;
  if (activeCoupon) {
    discount = activeCoupon.discountType === 'percentage' 
      ? (subtotal * activeCoupon.discountValue) / 100 
      : activeCoupon.discountValue;
  }

  const shippingFee = subtotal >= websiteSettings.freeShippingThreshold ? 0 : websiteSettings.flatShippingRate;
  const tax = ((subtotal - discount) * websiteSettings.taxRatePercent) / 100;
  const grandTotal = Math.max(0, subtotal - discount + shippingFee + tax);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    applyCoupon(couponCode);
    setCouponCode('');
  };

  return (
    <div id="cart-drawer-backdrop" className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-slide-left">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-extrabold tracking-wide uppercase">Your Shopping Cart</h3>
            <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
              {cart.reduce((s, i) => s + i.quantity, 0)} Items
            </span>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">Your Cart is Empty</h4>
              <p className="text-xs text-slate-500">Discover trending marketplace products and add them to your order.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div 
                key={item.product.id} 
                className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex gap-3 items-center"
              >
                <img 
                  src={item.product.images[0]} 
                  alt={item.product.title} 
                  className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-200"
                />

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 truncate">{item.product.title}</h4>
                  <p className="text-[10px] text-slate-500 mb-1">Sold by {item.product.sellerName}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900">
                      {websiteSettings.currencySymbol}{(item.product.price * item.quantity).toFixed(2)}
                    </span>

                    {/* Quantity Controls */}
                    <div className="flex items-center border border-slate-300 rounded-lg bg-white">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-xs font-bold text-slate-600 hover:bg-slate-100"
                      >
                        -
                      </button>
                      <span className="px-2 py-0.5 text-[11px] font-bold text-slate-900">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-xs font-bold text-slate-600 hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer & Order Summary */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-4">
            {/* Coupon Code Input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder="Promo / Coupon Code (e.g. WELCOME10)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 bg-white text-xs px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-slate-900 uppercase"
              />
              <button
                type="submit"
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2 rounded-xl"
              >
                Apply
              </button>
            </form>

            {activeCoupon && (
              <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-xs font-bold flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-emerald-600" /> Code "{activeCoupon.code}" Applied
                </span>
                <span>-{websiteSettings.currencySymbol}{discount.toFixed(2)}</span>
              </div>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">{websiteSettings.currencySymbol}{subtotal.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount</span>
                  <span>-{websiteSettings.currencySymbol}{discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600">
                <span>Est. Shipping</span>
                <span className="font-semibold text-slate-900">
                  {shippingFee === 0 ? 'FREE' : `${websiteSettings.currencySymbol}${shippingFee.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Tax ({websiteSettings.taxRatePercent}%)</span>
                <span className="font-semibold text-slate-900">{websiteSettings.currencySymbol}{tax.toFixed(2)}</span>
              </div>

              <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-black text-slate-900">
                <span>Total Amount</span>
                <span>{websiteSettings.currencySymbol}{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 px-6 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 text-xs"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
