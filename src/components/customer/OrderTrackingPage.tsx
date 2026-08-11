import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  PackageSearch, CheckCircle2, Clock, Truck, ShieldCheck, MapPin, Download, ArrowLeft 
} from 'lucide-react';

interface OrderTrackingPageProps {
  initialOrderId?: string;
  onBack?: () => void;
}

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({ initialOrderId, onBack }) => {
  const { orders, websiteSettings } = useApp();
  const [searchId, setSearchId] = useState(initialOrderId || '');
  const [activeOrder, setActiveOrder] = useState(() => {
    if (initialOrderId) {
      return orders.find((o) => o.id === initialOrderId) || orders[0];
    }
    return orders[0];
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = orders.find(
      (o) => o.id.toLowerCase() === searchId.trim().toLowerCase() || o.trackingNumber.toLowerCase() === searchId.trim().toLowerCase()
    );
    if (found) {
      setActiveOrder(found);
    } else {
      alert('Order ID or Tracking Number not found.');
    }
  };

  return (
    <div id="order-tracking-page" className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <button onClick={() => onBack?.()} className="text-xs font-bold text-slate-700 hover:text-slate-900 flex items-center gap-1">
        <ArrowLeft className="w-4 h-4" /> Return to Store
      </button>

      {/* Header & Search Bar */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="bg-amber-400 text-slate-950 font-black text-[10px] uppercase px-2.5 py-1 rounded-md mb-2 inline-block">
              Live Logistics Tracker
            </span>
            <h1 className="text-2xl font-black tracking-tight">Order Tracking & Status</h1>
            <p className="text-xs text-slate-300 mt-1">Enter your order ID (e.g. ORD-98214) or tracking number</p>
          </div>

          <form onSubmit={handleSearch} className="flex gap-2 w-full md:w-auto">
            <input
              type="text"
              placeholder="Enter Order ID / Tracking #"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-xs text-white px-4 py-3 rounded-2xl outline-none focus:border-amber-400 min-w-[240px]"
            />
            <button
              type="submit"
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-5 py-3 rounded-2xl transition-colors flex items-center gap-1.5 shrink-0"
            >
              <PackageSearch className="w-4 h-4" /> Track
            </button>
          </form>
        </div>
      </div>

      {activeOrder && (
        <div className="space-y-6">
          {/* Status Header Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-xl font-black text-slate-900">Order #{activeOrder.id}</h2>
                  <span className="bg-slate-100 text-slate-800 font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase">
                    {activeOrder.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Tracking Code: <span className="font-mono font-bold text-slate-800">{activeOrder.trackingNumber}</span> • Placed on {activeOrder.createdAt}
                </p>
              </div>

              <button
                onClick={() => window.print()}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors flex items-center gap-2 self-start sm:self-auto"
              >
                <Download className="w-4 h-4" /> Download Invoice PDF
              </button>
            </div>

            {/* Tracking Progress Bar */}
            <div className="py-4">
              <h3 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider mb-6">Delivery Timeline</h3>
              <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6">
                {activeOrder.trackingSteps.map((step, idx) => (
                  <div key={idx} className="relative flex md:flex-col items-start gap-4 md:gap-2">
                    <div className={`w-8 h-8 rounded-2xl flex items-center justify-center shrink-0 font-bold text-xs ${
                      step.completed 
                        ? 'bg-slate-900 text-amber-400 shadow-md' 
                        : 'bg-slate-100 text-slate-400 border border-slate-200'
                    }`}>
                      {step.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{step.title}</h4>
                      <p className="text-[11px] text-slate-500 leading-tight mt-0.5">{step.description}</p>
                      <span className="text-[10px] font-semibold text-amber-600 block mt-1">{step.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Items & Shipping Address Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Ordered Items</h3>
              <div className="space-y-3">
                {activeOrder.items.map((item, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4 text-xs">
                    <img src={item.productImage} alt={item.productTitle} className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-200" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 truncate">{item.productTitle}</h4>
                      <p className="text-[10px] text-slate-500">Seller: {item.sellerName}</p>
                      <span className="text-slate-600 font-semibold">{item.quantity} × {websiteSettings.currencySymbol}{item.price.toFixed(2)}</span>
                    </div>
                    <span className="font-extrabold text-slate-900">{websiteSettings.currencySymbol}{(item.quantity * item.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Delivery Destination</h3>
              <div className="text-xs space-y-2 text-slate-600">
                <p className="font-bold text-slate-900">{activeOrder.customerName}</p>
                <p className="flex items-start gap-1.5"><MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> {activeOrder.shippingAddress}</p>
                <p>Phone: {activeOrder.customerPhone}</p>
                <p>Payment: <span className="uppercase font-bold text-slate-800">{activeOrder.paymentMethod}</span> ({activeOrder.paymentStatus})</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-between text-xs font-black text-slate-900">
                <span>Total Charged</span>
                <span className="text-amber-600">{websiteSettings.currencySymbol}{activeOrder.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
