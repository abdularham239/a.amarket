import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, CheckCircle2, XCircle, Trash2, ShieldCheck, Tag } from 'lucide-react';

export const ManageProducts: React.FC = () => {
  const { products, toggleProductApproval, deleteProduct, websiteSettings } = useApp();
  const [search, setSearch] = useState('');

  const filtered = products.filter((p) => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.sellerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div id="admin-manage-products" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Global Marketplace Catalog</h2>
          <p className="text-xs text-slate-500">Approve or reject products submitted by independent sellers</p>
        </div>

        <div className="relative min-w-[240px]">
          <input
            type="text"
            placeholder="Search products or sellers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 pl-9 pr-3 text-xs outline-none focus:border-slate-900"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-4">Product Name</th>
                <th className="p-4">Seller Store</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <img src={prod.images[0]} alt={prod.title} className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-200" />
                    <span className="font-bold text-slate-900 block line-clamp-1">{prod.title}</span>
                  </td>
                  <td className="p-4 font-semibold text-slate-700">{prod.sellerName}</td>
                  <td className="p-4 text-slate-600">{prod.category}</td>
                  <td className="p-4 font-black text-slate-900">{websiteSettings.currencySymbol}{prod.price.toFixed(2)}</td>
                  <td className="p-4 font-bold">{prod.stock}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                      prod.isApproved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {prod.isApproved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => toggleProductApproval(prod.id)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold transition-colors ${
                        prod.isApproved 
                          ? 'bg-amber-100 text-amber-900 hover:bg-amber-200' 
                          : 'bg-emerald-900 text-white hover:bg-emerald-800'
                      }`}
                    >
                      {prod.isApproved ? 'Revoke Approval' : 'Approve Item'}
                    </button>
                    <button onClick={() => deleteProduct(prod.id)} className="p-2 text-rose-500 hover:text-rose-700 bg-rose-50 rounded-xl">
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
  );
};
