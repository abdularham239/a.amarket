import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  DollarSign, Package, ShoppingBag, TrendingUp, Star, ShieldCheck, Plus, ArrowUpRight, Store 
} from 'lucide-react';

interface SellerDashboardProps {
  onNavigateTab?: (tab: string) => void;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({ onNavigateTab }) => {
  const { currentUser, sellers, products, orders, websiteSettings } = useApp();

  const seller = sellers.find((s) => s.id === currentUser.sellerId || s.id === 'seller-1') || sellers[0];
  const sellerProducts = products.filter((p) => p.sellerId === seller?.id);
  const sellerOrders = orders.filter((o) => o.items.some((i) => i.sellerId === seller?.id));

  return (
    <div id="seller-dashboard-overview" className="space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img src={seller?.logo} alt={seller?.storeName} className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-white">{seller?.storeName}</h1>
              <span className="bg-amber-400/20 text-amber-300 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase">
                {seller?.status}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">Owner: {seller?.ownerName} • Commission: {seller?.commissionRate}%</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateTab?.('products')}
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-5 py-3 rounded-2xl transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Sales</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl"><DollarSign className="w-4 h-4" /></div>
          </div>
          <p className="text-2xl font-black text-slate-900">
            {websiteSettings.currencySymbol}{seller?.totalEarnings.toFixed(2)}
          </p>
          <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> Lifetime Store Earnings
          </span>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Pending Balance</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl"><TrendingUp className="w-4 h-4" /></div>
          </div>
          <p className="text-2xl font-black text-slate-900">
            {websiteSettings.currencySymbol}{seller?.pendingBalance.toFixed(2)}
          </p>
          <button 
            onClick={() => onNavigateTab?.('earnings')}
            className="text-[11px] text-amber-600 font-bold hover:underline mt-1 block"
          >
            Request Payout →
          </button>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Active Products</span>
            <div className="p-2 bg-sky-50 text-sky-600 rounded-xl"><Package className="w-4 h-4" /></div>
          </div>
          <p className="text-2xl font-black text-slate-900">{sellerProducts.length}</p>
          <span className="text-[11px] text-slate-500 font-semibold mt-1 block">Catalog Inventory</span>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Store Rating</span>
            <div className="p-2 bg-amber-50 text-amber-500 rounded-xl"><Star className="w-4 h-4 fill-amber-400" /></div>
          </div>
          <p className="text-2xl font-black text-slate-900">{seller?.rating}</p>
          <span className="text-[11px] text-slate-500 font-semibold mt-1 block">From verified reviews</span>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">Recent Store Orders</h3>
          <button onClick={() => onNavigateTab?.('orders')} className="text-xs font-bold text-amber-600 hover:underline">
            Manage All Orders →
          </button>
        </div>

        {sellerOrders.length === 0 ? (
          <p className="text-xs text-slate-500 italic py-6">No recent orders received yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-y border-slate-200">
                <tr>
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Items</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sellerOrders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">{order.id}</td>
                    <td className="p-3 font-semibold text-slate-800">{order.customerName}</td>
                    <td className="p-3 text-slate-600">{order.items.length} item(s)</td>
                    <td className="p-3 font-bold text-slate-900">{websiteSettings.currencySymbol}{order.total.toFixed(2)}</td>
                    <td className="p-3">
                      <span className="bg-slate-100 text-slate-800 font-bold px-2.5 py-1 rounded-md text-[10px] uppercase">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
