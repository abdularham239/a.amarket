import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Tag, Plus, Trash2, FileSpreadsheet, Download } from 'lucide-react';

export const ManageCouponsReports: React.FC = () => {
  const { coupons, createCoupon, deleteCoupon, orders, websiteSettings } = useApp();

  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [discountValue, setDiscountValue] = useState('15');
  const [minSpend, setMinSpend] = useState('50');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    createCoupon({
      code: code.trim().toUpperCase(),
      discountType,
      discountValue: parseFloat(discountValue) || 10,
      minSpend: parseFloat(minSpend) || 0,
      expiryDate: '2025-12-31',
      usageLimit: 500,
      isActive: true
    });

    setCode('');
  };

  return (
    <div id="admin-coupons-reports" className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Create Coupon Code */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <Tag className="w-5 h-5 text-amber-500" /> Create Promo Coupon Code
          </h2>

          <form onSubmit={handleCreate} className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Coupon Code</label>
              <input
                type="text"
                required
                placeholder="e.g. SUMMER50"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none uppercase font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Discount Type</label>
                <select
                  value={discountType}
                  onChange={(e) => setDiscountType(e.target.value as 'percentage' | 'fixed')}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none font-bold"
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Amount ({websiteSettings.currencySymbol})</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Value</label>
                <input
                  type="number"
                  required
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none font-bold"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Min Order Spend ({websiteSettings.currencySymbol})</label>
              <input
                type="number"
                required
                value={minSpend}
                onChange={(e) => setMinSpend(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none font-bold"
              />
            </div>

            <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 rounded-2xl">
              Publish Coupon Code
            </button>
          </form>
        </div>

        {/* Existing Coupons Table */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">Active Promo Coupons</h2>
            <button
              onClick={() => {
                const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(orders, null, 2));
                const downloadAnchor = document.createElement('a');
                downloadAnchor.setAttribute("href", dataStr);
                downloadAnchor.setAttribute("download", `sales_report_${Date.now()}.json`);
                document.body.appendChild(downloadAnchor);
                downloadAnchor.click();
                downloadAnchor.remove();
              }}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" /> Export Sales CSV / JSON
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
                <tr>
                  <th className="p-3">Code</th>
                  <th className="p-3">Discount</th>
                  <th className="p-3">Min Spend</th>
                  <th className="p-3">Used</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {coupons.map((c) => (
                  <tr key={c.id}>
                    <td className="p-3 font-mono font-black text-slate-900">{c.code}</td>
                    <td className="p-3 font-bold text-emerald-600">
                      {c.discountType === 'percentage' ? `${c.discountValue}%` : `${websiteSettings.currencySymbol}${c.discountValue}`}
                    </td>
                    <td className="p-3 font-semibold text-slate-700">{websiteSettings.currencySymbol}{c.minSpend}</td>
                    <td className="p-3 text-slate-600">{c.usageCount} times</td>
                    <td className="p-3 text-right">
                      <button onClick={() => deleteCoupon(c.id)} className="p-1.5 text-rose-500 hover:text-rose-700 bg-rose-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
