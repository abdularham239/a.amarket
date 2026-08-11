import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DollarSign, TrendingUp, Clock, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';

export const SellerEarningsWithdraw: React.FC = () => {
  const { 
    currentUser, 
    sellers, 
    withdrawals, 
    requestWithdrawal, 
    websiteSettings 
  } = useApp();

  const seller = sellers.find((s) => s.id === currentUser.sellerId || s.id === 'seller-1') || sellers[0];
  const sellerWithdrawals = withdrawals.filter((w) => w.sellerId === seller?.id);

  const [amount, setAmount] = useState('');
  const [accountDetails, setAccountDetails] = useState('Bank Wire Transfer - Chase Bank (Acct: ****8821)');

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(amount);
    if (!parsed || parsed <= 0) return;
    requestWithdrawal(seller.id, parsed, accountDetails);
    setAmount('');
  };

  return (
    <div id="seller-earnings-withdraw" className="space-y-8">
      {/* Earnings Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-md">
            Pending Balance
          </span>
          <h2 className="text-3xl font-black mt-2 text-white">
            {websiteSettings.currencySymbol}{seller?.pendingBalance.toFixed(2)}
          </h2>
          <p className="text-xs text-slate-400 mt-1">Available for payout disbursement</p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
            Withdrawn Amount
          </span>
          <h2 className="text-3xl font-black mt-2 text-slate-900">
            {websiteSettings.currencySymbol}{seller?.withdrawnAmount.toFixed(2)}
          </h2>
          <p className="text-xs text-slate-500 mt-1">Total payouts transferred to bank</p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-1 rounded-md">
            Gross Sales
          </span>
          <h2 className="text-3xl font-black mt-2 text-slate-900">
            {websiteSettings.currencySymbol}{seller?.totalEarnings.toFixed(2)}
          </h2>
          <p className="text-xs text-slate-500 mt-1">Platform Commission: {seller?.commissionRate}%</p>
        </div>
      </div>

      {/* Withdraw Request Form & History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Request Form */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-extrabold text-slate-900">Request Payout Withdrawal</h3>
          <p className="text-xs text-slate-500">Submit payout request to platform admin.</p>

          <form onSubmit={handleWithdrawSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Withdrawal Amount ({websiteSettings.currencySymbol})</label>
              <input
                type="number"
                step="0.01"
                required
                max={seller?.pendingBalance}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={`Max available: ${websiteSettings.currencySymbol}${seller?.pendingBalance.toFixed(2)}`}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Bank / Account Details</label>
              <textarea
                required
                rows={3}
                value={accountDetails}
                onChange={(e) => setAccountDetails(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 outline-none focus:border-slate-900"
              />
            </div>

            <button
              type="submit"
              disabled={seller?.pendingBalance <= 0}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-extrabold py-3.5 rounded-2xl transition-colors"
            >
              Submit Payout Request
            </button>
          </form>
        </div>

        {/* Withdrawal History */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-extrabold text-slate-900">Payout Transfer History</h3>

          {sellerWithdrawals.length === 0 ? (
            <p className="text-xs text-slate-500 italic py-8 text-center">No withdrawal requests submitted yet.</p>
          ) : (
            <div className="space-y-3">
              {sellerWithdrawals.map((w) => (
                <div key={w.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{websiteSettings.currencySymbol}{w.amount.toFixed(2)}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        w.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {w.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">{w.accountDetails}</p>
                    <span className="text-[10px] text-slate-400">{w.requestedAt}</span>
                  </div>

                  {w.status === 'approved' && (
                    <span className="text-emerald-600 font-extrabold flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Transferred
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
