import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, CheckCircle2, XCircle, DollarSign, Store, ArrowUpRight } from 'lucide-react';

export const ManageSellers: React.FC = () => {
  const { 
    sellers, 
    approveSeller, 
    rejectSeller, 
    updateSellerCommission, 
    withdrawals, 
    approveWithdrawal, 
    websiteSettings 
  } = useApp();

  const [commissionInputs, setCommissionInputs] = useState<{ [id: string]: number }>({});

  const handleCommissionChange = (sellerId: string, value: number) => {
    updateSellerCommission(sellerId, value);
  };

  const pendingWithdrawals = withdrawals.filter((w) => w.status === 'pending');

  return (
    <div id="admin-manage-sellers" className="space-y-8">
      {/* Top Title Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <h2 className="text-xl font-black text-slate-900 tracking-tight">Seller & Vendor Approvals</h2>
        <p className="text-xs text-slate-500">Manage independent seller accounts, commission rates, and payout requests</p>
      </div>

      {/* Payout Withdrawal Queue */}
      {pendingWithdrawals.length > 0 && (
        <div className="p-6 bg-slate-900 text-white rounded-3xl shadow-xl space-y-4 border border-slate-800">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-400">
            Pending Seller Payout Disbursals ({pendingWithdrawals.length})
          </h3>

          <div className="space-y-3">
            {pendingWithdrawals.map((w) => (
              <div key={w.id} className="p-4 bg-slate-800 rounded-2xl border border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-extrabold text-white">{w.sellerName} • Requested {websiteSettings.currencySymbol}{w.amount.toFixed(2)}</p>
                  <p className="text-[11px] text-slate-300">{w.accountDetails}</p>
                  <span className="text-[10px] text-slate-400">{w.requestedAt}</span>
                </div>

                <button
                  onClick={() => approveWithdrawal(w.id)}
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-4 py-2 rounded-xl transition-colors self-start sm:self-auto"
                >
                  Approve & Disburse Funds
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Seller Accounts Directory */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-4">Store Name</th>
                <th className="p-4">Owner</th>
                <th className="p-4">Commission Rate</th>
                <th className="p-4">Total Sales</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sellers.map((seller) => (
                <tr key={seller.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <img src={seller.logo} alt={seller.storeName} className="w-10 h-10 rounded-xl object-cover border shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 block">{seller.storeName}</span>
                      <span className="text-[10px] text-slate-500">{seller.email}</span>
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-slate-800">{seller.ownerName}</td>
                  <td className="p-4 font-bold">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        defaultValue={seller.commissionRate}
                        onBlur={(e) => handleCommissionChange(seller.id, parseFloat(e.target.value) || 10)}
                        className="w-16 bg-slate-50 border border-slate-300 rounded-lg p-1 text-center font-bold text-xs"
                      />
                      <span className="text-slate-500">%</span>
                    </div>
                  </td>
                  <td className="p-4 font-black text-slate-900">{websiteSettings.currencySymbol}{seller.totalEarnings.toFixed(2)}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                      seller.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                      seller.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                      'bg-rose-100 text-rose-800'
                    }`}>
                      {seller.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    {seller.status === 'pending' ? (
                      <>
                        <button
                          onClick={() => approveSeller(seller.id)}
                          className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => rejectSeller(seller.id)}
                          className="bg-rose-50 text-rose-600 font-bold px-3 py-1.5 rounded-xl text-xs"
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className="text-slate-400 text-[11px]">Active Store</span>
                    )}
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
