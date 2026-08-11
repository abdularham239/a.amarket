import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CreditCard, Truck, ShieldCheck, CheckCircle2, ArrowLeft, Lock, DollarSign, Sparkles 
} from 'lucide-react';

interface CheckoutPageProps {
  onOrderPlaced?: (orderId: string) => void;
  onBack?: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onOrderPlaced, onBack }) => {
  const { cart, placeOrder, activeCoupon, websiteSettings, currentUser } = useApp();

  const [customerName, setCustomerName] = useState(currentUser.name || '');
  const [customerEmail, setCustomerEmail] = useState(currentUser.email || '');
  const [customerPhone, setCustomerPhone] = useState(currentUser.phone || '+1 (555) 123-4567');
  const [shippingAddress, setShippingAddress] = useState(currentUser.address || '123 Market St, San Francisco, CA 94103');
  const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'paypal' | 'upi' | 'cod'>('credit_card');
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const order = placeOrder({
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        paymentMethod
      });
      setIsSubmitting(false);
      onOrderPlaced?.(order.id);
    }, 1200);
  };

  return (
    <div id="checkout-page" className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <button onClick={() => onBack?.()} className="text-xs font-bold text-slate-700 hover:text-slate-900 flex items-center gap-1">
        <ArrowLeft className="w-4 h-4" /> Return to Catalog
      </button>

      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Secure Checkout</h1>
          <p className="text-xs text-slate-500">Provide shipping address & select online payment gateway</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
          <Lock className="w-3.5 h-3.5" /> 256-Bit SSL Encrypted
        </div>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Shipping Contact Details */}
          <div className="p-6 bg-white rounded-3xl border border-slate-200 space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-500" /> 1. Shipping Address & Contact
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Phone Number</label>
                <input
                  type="text"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">City / State</label>
                <input
                  type="text"
                  defaultValue="San Francisco, CA 94103"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 outline-none focus:border-slate-900"
                />
              </div>
            </div>

            <div className="text-xs">
              <label className="font-bold text-slate-700 block mb-1">Full Street Address</label>
              <textarea
                required
                rows={2}
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 outline-none focus:border-slate-900"
              />
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="p-6 bg-white rounded-3xl border border-slate-200 space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-amber-500" /> 2. Payment Method
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <button
                type="button"
                onClick={() => setPaymentMethod('credit_card')}
                className={`p-4 rounded-2xl border text-left font-bold transition-all ${
                  paymentMethod === 'credit_card'
                    ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <CreditCard className="w-5 h-5 mb-2 text-amber-400" />
                Credit / Debit Card
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('paypal')}
                className={`p-4 rounded-2xl border text-left font-bold transition-all ${
                  paymentMethod === 'paypal'
                    ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <DollarSign className="w-5 h-5 mb-2 text-sky-400" />
                PayPal Express
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-2xl border text-left font-bold transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Sparkles className="w-5 h-5 mb-2 text-emerald-400" />
                UPI / Wallet
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border text-left font-bold transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Truck className="w-5 h-5 mb-2 text-amber-400" />
                Cash on Delivery
              </button>
            </div>

            {paymentMethod === 'credit_card' && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs mt-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Cardholder Name</label>
                  <input type="text" defaultValue={customerName} className="w-full bg-white border border-slate-200 rounded-xl p-2.5 outline-none" />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Card Number</label>
                  <input type="text" placeholder="•••• •••• •••• 4242" defaultValue="4242 4242 4242 4242" className="w-full bg-white border border-slate-200 rounded-xl p-2.5 outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Expiry Date</label>
                    <input type="text" placeholder="MM/YY" defaultValue="12/28" className="w-full bg-white border border-slate-200 rounded-xl p-2.5 outline-none" />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">CVC / CVV</label>
                    <input type="text" placeholder="123" defaultValue="888" className="w-full bg-white border border-slate-200 rounded-xl p-2.5 outline-none" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Order Review Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 bg-slate-900 text-white rounded-3xl shadow-xl space-y-4 border border-slate-800">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-400">Order Summary</h3>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3 text-xs">
                  <img src={item.product.images[0]} alt={item.product.title} className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-700" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-white truncate">{item.product.title}</p>
                    <p className="text-[10px] text-slate-400">Qty: {item.quantity} × {websiteSettings.currencySymbol}{item.product.price.toFixed(2)}</p>
                  </div>
                  <span className="font-extrabold text-white">
                    {websiteSettings.currencySymbol}{(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal</span>
                <span>{websiteSettings.currencySymbol}{subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Discount</span>
                  <span>-{websiteSettings.currencySymbol}{discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-300">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'FREE' : `${websiteSettings.currencySymbol}${shippingFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Tax ({websiteSettings.taxRatePercent}%)</span>
                <span>{websiteSettings.currencySymbol}{tax.toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-slate-800 flex justify-between text-base font-black text-white">
                <span>Total Due</span>
                <span className="text-amber-400">{websiteSettings.currencySymbol}{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-4 px-6 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
            >
              {isSubmitting ? 'Processing Payment...' : `Complete Order • ${websiteSettings.currencySymbol}${grandTotal.toFixed(2)}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
