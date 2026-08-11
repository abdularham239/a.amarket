import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, ShieldCheck, Globe, DollarSign, Save, Lock, KeyRound, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

export const WebsiteAndSecuritySettings: React.FC = () => {
  const { websiteSettings, updateWebsiteSettings, seoSettings, updateSEOSettings, lockAdmin, addToast } = useApp();

  const [siteName, setSiteName] = useState(websiteSettings.siteName);
  const [siteTagline, setSiteTagline] = useState(websiteSettings.siteTagline);
  const [contactEmail, setContactEmail] = useState(websiteSettings.contactEmail);
  const [contactPhone, setContactPhone] = useState(websiteSettings.contactPhone);
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(websiteSettings.freeShippingThreshold.toString());
  const [taxRate, setTaxRate] = useState(websiteSettings.taxRatePercent.toString());
  const [commission, setCommission] = useState(websiteSettings.platformCommissionPercent.toString());

  const [metaTitle, setMetaTitle] = useState(seoSettings.metaTitle);
  const [metaDescription, setMetaDescription] = useState(seoSettings.metaDescription);

  // Security Lock state
  const [adminPinEnabled, setAdminPinEnabled] = useState(websiteSettings.adminPinEnabled ?? true);
  const [adminPin, setAdminPin] = useState(websiteSettings.adminPin || '1234');
  const [showPin, setShowPin] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPinEnabled && (!adminPin || adminPin.trim().length < 4)) {
      addToast('Invalid Admin PIN', 'Security PIN must be at least 4 digits.', 'error');
      return;
    }

    updateWebsiteSettings({
      siteName,
      siteTagline,
      contactEmail,
      contactPhone,
      freeShippingThreshold: parseFloat(freeShippingThreshold) || 99,
      taxRatePercent: parseFloat(taxRate) || 8,
      platformCommissionPercent: parseFloat(commission) || 10,
      adminPinEnabled,
      adminPin: adminPin.trim()
    });

    updateSEOSettings({
      metaTitle,
      metaDescription
    });

    addToast('Settings Saved', 'Platform configuration & security settings updated.', 'success');
  };

  return (
    <div id="admin-website-settings" className="space-y-8">
      <form onSubmit={handleSave} className="space-y-6">
        {/* General Storefront Settings */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-4 shadow-xs">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <Globe className="w-5 h-5 text-amber-500" /> Platform General Branding & Rates
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Marketplace Site Name</label>
              <input
                type="text"
                required
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Tagline</label>
              <input
                type="text"
                required
                value={siteTagline}
                onChange={(e) => setSiteTagline(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Support Contact Email</label>
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Hotline Phone</label>
              <input
                type="text"
                required
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-2">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Free Shipping Threshold ($)</label>
              <input
                type="number"
                required
                value={freeShippingThreshold}
                onChange={(e) => setFreeShippingThreshold(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Sales Tax Rate (%)</label>
              <input
                type="number"
                required
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Platform Commission Cut (%)</label>
              <input
                type="number"
                required
                value={commission}
                onChange={(e) => setCommission(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none font-bold text-amber-700"
              />
            </div>
          </div>
        </div>

        {/* SEO Settings */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-4 shadow-xs">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-sky-500" /> SEO & Meta Description
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Global Meta Title</label>
              <input
                type="text"
                required
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Global Meta Description</label>
              <textarea
                rows={3}
                required
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Admin PIN & Security Lock Settings */}
        <div className="bg-slate-900 text-white rounded-3xl border border-slate-800 p-6 md:p-8 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-amber-400 flex items-center gap-2">
              <Lock className="w-5 h-5 text-amber-400" /> Admin Control Panel Lock & PIN Security
            </h2>
            <button
              type="button"
              onClick={lockAdmin}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs px-3.5 py-1.5 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" /> Lock Admin Now
            </button>
          </div>

          <p className="text-slate-400 text-xs">
            Protect the Master Control Panel with a required security PIN when switching or accessing admin settings.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 text-xs">
            {/* Toggle Enable PIN Lock */}
            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-200">Require PIN for Admin Panel</p>
                <p className="text-[10px] text-slate-400">Enforce PIN lock screen when opening Admin Workspace</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={adminPinEnabled}
                  onChange={(e) => setAdminPinEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-400"></div>
              </label>
            </div>

            {/* Set Admin PIN */}
            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-2">
              <label className="font-bold text-slate-200 flex items-center justify-between">
                <span>Master Admin PIN Code</span>
                <span className="text-[10px] text-amber-400 font-mono">Current: {adminPin}</span>
              </label>
              <div className="relative">
                <input
                  type={showPin ? "text" : "password"}
                  disabled={!adminPinEnabled}
                  value={adminPin}
                  onChange={(e) => setAdminPin(e.target.value)}
                  placeholder="e.g. 1234"
                  className="w-full bg-slate-950 border border-slate-700 disabled:opacity-50 text-amber-300 font-mono tracking-widest text-center font-bold rounded-xl px-3 py-2.5 outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-4 px-8 rounded-2xl shadow-lg flex items-center gap-2"
        >
          <Save className="w-4 h-4 text-amber-400" /> Save Platform Configuration
        </button>
      </form>
    </div>
  );
};
