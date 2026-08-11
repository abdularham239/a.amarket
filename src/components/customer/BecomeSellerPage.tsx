import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Store, ArrowLeft, ShieldCheck, CheckCircle2, DollarSign, Sparkles, Send, Award, HelpCircle } from 'lucide-react';

interface BecomeSellerPageProps {
  onBack?: () => void;
  onGoToDashboard?: () => void;
}

export const BecomeSellerPage: React.FC<BecomeSellerPageProps> = ({ onBack, onGoToDashboard }) => {
  const { addSeller, addToast, setCurrentPortal, websiteSettings } = useApp();

  const [formData, setFormData] = useState({
    storeName: '',
    ownerName: '',
    email: '',
    phone: '',
    category: 'Electronics & Tech',
    taxId: '',
    description: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.storeName || !formData.ownerName || !formData.email) {
      addToast('Please fill in all required fields.', 'error');
      return;
    }

    addSeller({
      id: `seller-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      name: formData.storeName,
      ownerName: formData.ownerName,
      email: formData.email,
      phone: formData.phone,
      category: formData.category,
      logo: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=200',
      banner: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200',
      status: 'pending', // Pending admin approval
      rating: 5.0,
      totalSales: 0,
      balance: 0,
      createdAt: new Date().toISOString().split('T')[0],
    });

    addToast('Seller application submitted! Awaiting Admin approval.', 'success');
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onBack?.()}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3.5 py-2 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Store
        </button>

        <span className="text-xs font-bold bg-amber-400/20 text-amber-900 border border-amber-300 px-3 py-1 rounded-full">
          Vendor Onboarding Portal
        </span>
      </div>

      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-amber-400 text-slate-950 text-xs font-black px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> Turn Your Business Into A Global Brand
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            Start Selling On <span className="text-amber-400">{websiteSettings.siteName}</span>
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Join thousands of prosperous sellers, access integrated logistics, promotional ad spots, automated payouts, and real-time sales telemetry.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-center">
            <div>
              <p className="text-xl font-black text-amber-400">{websiteSettings.adminCommissionRate}%</p>
              <p className="text-[10px] text-slate-400 font-semibold uppercase">Low Platform Fee</p>
            </div>
            <div>
              <p className="text-xl font-black text-amber-400">24 Hours</p>
              <p className="text-[10px] text-slate-400 font-semibold uppercase">Fast Approval</p>
            </div>
            <div>
              <p className="text-xl font-black text-amber-400">100K+</p>
              <p className="text-[10px] text-slate-400 font-semibold uppercase">Active Shoppers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Form Column */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xs">
          {isSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-black text-slate-900">Application Submitted!</h2>
              <p className="text-slate-600 text-xs max-w-md mx-auto">
                Your vendor application for <span className="font-bold text-slate-900">{formData.storeName}</span> has been logged into our queue. Our admin panel will review your document credentials shortly.
              </p>

              <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => onGoToDashboard?.()}
                  className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-3 rounded-2xl transition-colors flex items-center justify-center gap-2"
                >
                  <Store className="w-4 h-4 text-amber-400" /> Enter Demo Seller Workspace
                </button>
                <button
                  onClick={() => onBack?.()}
                  className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-6 py-3 rounded-2xl transition-colors"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Store className="w-5 h-5 text-amber-500" /> Vendor Account Details
                </h3>
                <p className="text-slate-500 text-xs">Fill in your store details to create your seller account.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Store / Business Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Nexus Tech Mart"
                    value={formData.storeName}
                    onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-slate-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Owner / Contact Person *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-slate-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Business Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="seller@business.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-slate-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 019-2831"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-slate-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Primary Product Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-slate-900 outline-none"
                  >
                    <option value="Electronics & Tech">Electronics & Tech</option>
                    <option value="Fashion & Wearables">Fashion & Wearables</option>
                    <option value="Home & Kitchen">Home & Kitchen</option>
                    <option value="Fitness & Sports">Fitness & Sports</option>
                    <option value="Accessories & Audio">Accessories & Audio</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tax Registration / CNIC Number</label>
                  <input
                    type="text"
                    placeholder="e.g. TAX-9981245"
                    value={formData.taxId}
                    onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-slate-900 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Brief Business Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe the products you specialize in..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-slate-900 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs py-3.5 rounded-2xl shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Submit Seller Application
              </button>
            </form>
          )}
        </div>

        {/* Right Info Sidebar */}
        <div className="space-y-4">
          <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-4">
            <h4 className="text-sm font-bold flex items-center gap-2 text-amber-400">
              <Award className="w-4 h-4" /> Why Partner With Us?
            </h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Instant inventory sync & stock threshold warnings.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Integrated Google Ads promotion engine to boost product visibility.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Direct payout withdrawals with transparent fee breakdown.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>AI-powered description auto-generator for fast product listing.</span>
              </li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-5 rounded-3xl text-amber-900 text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold">
              <ShieldCheck className="w-4 h-4 text-amber-700" /> Seller Protection Guarantee
            </div>
            <p className="text-[11px] text-amber-800 leading-relaxed">
              Every customer order is verified with fraud checks. Order payouts are safely held in escrow until dispatch verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
