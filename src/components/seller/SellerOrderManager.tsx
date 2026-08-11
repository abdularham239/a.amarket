import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { OrderStatus } from '../../types';
import { 
  ShoppingBag, CheckCircle2, Clock, Truck, FileText, Printer, Search, ChevronRight 
} from 'lucide-react';

export const SellerOrderManager: React.FC = () => {
  const { orders, updateOrderStatus, currentUser, sellers, websiteSettings } = useApp();

  const seller = sellers.find((s) => s.id === currentUser.sellerId || s.id === 'seller-1') || sellers[0];
  const sellerOrders = orders.filter((o) => o.items.some((i) => i.sellerId === seller?.id));

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const filteredOrders = sellerOrders.filter((order) => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesSearch = 
      order.id.toLowerCase().includes(search.toLowerCase()) || 
      order.customerName.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const selectedOrder = orders.find((o) => o.id === selectedOrderId);

  return (
    <div id="seller-order-manager" className="space-y-6">
      {/* Top Header & Filters */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Seller Order Fulfillment</h2>
            <p className="text-xs text-slate-500">Track and dispatch customer purchases for {seller?.storeName}</p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            {['all', 'pending', 'processing', 'shipped', 'delivered'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-2 rounded-xl text-xs font-bold capitalize transition-colors ${
                  statusFilter === st
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search orders by ID or customer name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 pl-10 pr-4 text-xs outline-none focus:border-slate-900"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Orders List */}
        <div className={`${selectedOrder ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-3`}>
          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500 text-xs">
              No orders found matching the selected filter.
            </div>
          ) : (
            filteredOrders.map((order) => {
              const sellerItems = order.items.filter((i) => i.sellerId === seller?.id);
              const sellerSubtotal = sellerItems.reduce((s, i) => s + i.price * i.quantity, 0);

              return (
                <div
                  key={order.id}
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`p-5 bg-white rounded-3xl border cursor-pointer transition-all hover:shadow-md ${
                    selectedOrderId === order.id ? 'border-slate-900 ring-1 ring-slate-900' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-900">{order.id}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">{order.createdAt}</span>
                    </div>

                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                      order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                      order.status === 'shipped' ? 'bg-sky-100 text-sky-800' :
                      order.status === 'processing' ? 'bg-amber-100 text-amber-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                    <div>
                      <p className="font-bold text-slate-800">{order.customerName}</p>
                      <p className="text-[11px] text-slate-500">{sellerItems.length} store item(s)</p>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-black text-slate-900">
                        {websiteSettings.currencySymbol}{sellerSubtotal.toFixed(2)}
                      </span>
                      <p className="text-[10px] text-emerald-600 font-semibold">{order.paymentStatus}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Order Detail Panel */}
        {selectedOrder && (
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 space-y-6 shadow-md sticky top-24 h-max">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-base font-black text-slate-900">Order #{selectedOrder.id} Details</h3>
              <button onClick={() => window.print()} className="p-2 text-slate-600 hover:text-slate-900 bg-slate-100 rounded-xl">
                <Printer className="w-4 h-4" />
              </button>
            </div>

            {/* Status Update Controls */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">Update Shipping Status</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {(['processing', 'shipped', 'delivered'] as OrderStatus[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => updateOrderStatus(selectedOrder.id, st)}
                    className={`py-2 px-3 rounded-xl font-bold capitalize border transition-colors ${
                      selectedOrder.status === st
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Mark {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Customer Details */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs space-y-2">
              <h4 className="font-bold text-slate-900 uppercase text-[10px]">Customer & Address</h4>
              <p className="font-semibold text-slate-800">{selectedOrder.customerName}</p>
              <p className="text-slate-600">{selectedOrder.shippingAddress}</p>
              <p className="text-slate-500">Phone: {selectedOrder.customerPhone}</p>
            </div>

            {/* Item Breakdown */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 uppercase text-[10px]">Items in Order</h4>
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs p-2.5 bg-slate-50 rounded-xl">
                  <img src={item.productImage} alt={item.productTitle} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 truncate">{item.productTitle}</p>
                    <p className="text-[10px] text-slate-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-black text-slate-900">
                    {websiteSettings.currencySymbol}{(item.quantity * item.price).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
