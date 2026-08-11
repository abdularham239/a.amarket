import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  DollarSign, Users, Store, Package, TrendingUp, ShieldCheck, 
  ArrowUpRight, AlertCircle, Sparkles, Megaphone, Tag
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

interface AdminDashboardProps {
  onNavigateTab?: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigateTab }) => {
  const { 
    products, 
    sellers, 
    orders, 
    users, 
    adCampaigns, 
    withdrawals, 
    websiteSettings 
  } = useApp();

  const totalGMV = orders.reduce((sum, o) => sum + o.total, 0);
  const totalCommission = (totalGMV * websiteSettings.platformCommissionPercent) / 100;
  const pendingSellers = sellers.filter((s) => s.status === 'pending');
  const pendingProducts = products.filter((p) => !p.isApproved);
  const pendingWithdrawals = withdrawals.filter((w) => w.status === 'pending');

  const chartData = [
    { name: 'Mon', revenue: 1200, orders: 12 },
    { name: 'Tue', revenue: 1900, orders: 18 },
    { name: 'Wed', revenue: 2400, orders: 25 },
    { name: 'Thu', revenue: 1800, orders: 16 },
    { name: 'Fri', revenue: 3200, orders: 34 },
    { name: 'Sat', revenue: 4500, orders: 48 },
    { name: 'Sun', revenue: 3800, orders: 40 }
  ];

  return (
    <div id="admin-dashboard-overview" className="space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="bg-amber-400 text-slate-950 font-black text-[10px] uppercase px-2.5 py-1 rounded-md mb-2 inline-block">
            System Control Center
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-white">Platform Administration</h1>
          <p className="text-xs text-slate-300 mt-1">Multi-vendor GMV, commission revenues, active sellers & ad campaigns</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onNavigateTab?.('ads')}
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-5 py-3 rounded-2xl transition-colors flex items-center gap-2"
          >
            <Megaphone className="w-4 h-4" /> Manage Ads
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Marketplace GMV</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl"><DollarSign className="w-4 h-4" /></div>
          </div>
          <p className="text-2xl font-black text-slate-900">
            {websiteSettings.currencySymbol}{totalGMV.toFixed(2)}
          </p>
          <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> Gross Merchandise Volume
          </span>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Platform Commission</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl"><TrendingUp className="w-4 h-4" /></div>
          </div>
          <p className="text-2xl font-black text-slate-900">
            {websiteSettings.currencySymbol}{totalCommission.toFixed(2)}
          </p>
          <span className="text-[11px] text-slate-500 font-semibold mt-1 block">Cut: {websiteSettings.platformCommissionPercent}%</span>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Registered Sellers</span>
            <div className="p-2 bg-sky-50 text-sky-600 rounded-xl"><Store className="w-4 h-4" /></div>
          </div>
          <p className="text-2xl font-black text-slate-900">{sellers.length}</p>
          <button onClick={() => onNavigateTab?.('sellers')} className="text-[11px] text-amber-600 font-bold hover:underline mt-1 block">
            {pendingSellers.length} pending review →
          </button>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Ad Campaigns</span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl"><Megaphone className="w-4 h-4" /></div>
          </div>
          <p className="text-2xl font-black text-slate-900">{adCampaigns.length}</p>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">Active Google Ads style engine</span>
        </div>
      </div>

      {/* Action Needed Warnings */}
      {(pendingSellers.length > 0 || pendingWithdrawals.length > 0) && (
        <div className="p-5 bg-amber-50 border border-amber-200 rounded-3xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-amber-900">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <div className="text-xs">
              <span className="font-extrabold block">Attention Required:</span>
              <span>{pendingSellers.length} seller applications & {pendingWithdrawals.length} payout requests waiting.</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => onNavigateTab?.('sellers')} className="bg-slate-900 text-white font-bold text-xs px-4 py-2 rounded-xl">
              Review Applications
            </button>
          </div>
        </div>
      )}

      {/* Revenue Chart */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">Weekly Revenue Trajectory</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#d97706" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
