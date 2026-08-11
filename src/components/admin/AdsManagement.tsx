import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdPlacementType } from '../../types';
import { Megaphone, Plus, Eye, MousePointer, DollarSign, ToggleLeft, ToggleRight, Sparkles } from 'lucide-react';

export const AdsManagement: React.FC = () => {
  const { adCampaigns, createAdCampaign, toggleAdStatus, websiteSettings } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [advertiserName, setAdvertiserName] = useState('TechSphere Official Store');
  const [placement, setPlacement] = useState<AdPlacementType>('homepage_slider');
  const [mediaUrl, setMediaUrl] = useState('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200');
  const [targetUrl, setTargetUrl] = useState('/category/electronics');
  const [ctaText, setCtaText] = useState('Shop Now');
  const [budget, setBudget] = useState('300');

  const handleCreateAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    createAdCampaign({
      title,
      advertiserName,
      placement,
      mediaType: 'image',
      mediaUrl,
      targetUrl,
      ctaText,
      status: 'active',
      budget: parseFloat(budget) || 100,
      startDate: new Date().toISOString().split('T')[0],
      endDate: '2025-12-31'
    });

    setIsModalOpen(false);
    setTitle('');
  };

  const totalImpressions = adCampaigns.reduce((sum, a) => sum + a.impressions, 0);
  const totalClicks = adCampaigns.reduce((sum, a) => sum + a.clicks, 0);
  const totalAdRevenue = adCampaigns.reduce((sum, a) => sum + a.spent, 0);

  return (
    <div id="admin-ads-management" className="space-y-8">
      {/* Top Header */}
      <div className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="bg-amber-400 text-slate-950 font-black text-[10px] uppercase px-2.5 py-1 rounded-md mb-2 inline-block">
            Ad Manager Engine
          </span>
          <h1 className="text-2xl font-black text-white">Google Ads Style Ad Network</h1>
          <p className="text-xs text-slate-300 mt-1">Monetize marketplace traffic with self-serve advertiser ad placements</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs px-5 py-3.5 rounded-2xl transition-colors flex items-center gap-2 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Create Ad Campaign
        </button>
      </div>

      {/* Ad Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase">Total Impressions</span>
            <Eye className="w-4 h-4 text-sky-500" />
          </div>
          <p className="text-2xl font-black text-slate-900">{totalImpressions.toLocaleString()}</p>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase">Total Ad Clicks</span>
            <MousePointer className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-black text-slate-900">{totalClicks.toLocaleString()}</p>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase">Ad Spend Revenue</span>
            <DollarSign className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-900">{websiteSettings.currencySymbol}{totalAdRevenue.toFixed(2)}</p>
        </div>
      </div>

      {/* Campaign List */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base font-extrabold text-slate-900">Active Advertiser Campaigns</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-4">Campaign Title</th>
                <th className="p-4">Advertiser</th>
                <th className="p-4">Placement Slot</th>
                <th className="p-4">Budget / Spent</th>
                <th className="p-4">Impressions / Clicks</th>
                <th className="p-4">CTR %</th>
                <th className="p-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {adCampaigns.map((ad) => {
                const ctr = ad.impressions > 0 ? ((ad.clicks / ad.impressions) * 100).toFixed(1) : '0.0';
                return (
                  <tr key={ad.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold text-slate-900 flex items-center gap-3">
                      <img src={ad.mediaUrl} alt={ad.title} className="w-12 h-10 rounded-lg object-cover border" />
                      <span>{ad.title}</span>
                    </td>
                    <td className="p-4 text-slate-600 font-semibold">{ad.advertiserName}</td>
                    <td className="p-4 font-bold uppercase text-[10px] text-amber-700 bg-amber-50 px-2 py-1 rounded w-max">
                      {ad.placement.replace('_', ' ')}
                    </td>
                    <td className="p-4 font-bold text-slate-900">
                      {websiteSettings.currencySymbol}{ad.spent.toFixed(2)} / {websiteSettings.currencySymbol}{ad.budget.toFixed(2)}
                    </td>
                    <td className="p-4 text-slate-700 font-semibold">
                      {ad.impressions.toLocaleString()} views • {ad.clicks} clicks
                    </td>
                    <td className="p-4 font-black text-emerald-600">{ctr}%</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => toggleAdStatus(ad.id)}
                        className={`px-3 py-1.5 rounded-xl font-extrabold text-xs transition-colors ${
                          ad.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {ad.status === 'active' ? 'Active' : 'Paused'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Ad Campaign Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-xl w-full shadow-2xl border border-slate-200">
            <h3 className="text-xl font-black text-slate-900 mb-4">Create Advertisement Campaign</h3>

            <form onSubmit={handleCreateAd} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Campaign Headline</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Summer Electronics Clearance - Up to 50% Off"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Advertiser Name</label>
                  <input
                    type="text"
                    required
                    value={advertiserName}
                    onChange={(e) => setAdvertiserName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Ad Placement Slot</label>
                  <select
                    value={placement}
                    onChange={(e) => setPlacement(e.target.value as AdPlacementType)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900 font-bold"
                  >
                    <option value="homepage_slider">Homepage Slider Banner</option>
                    <option value="banner">Full-width Banner Slot</option>
                    <option value="popup">Popup Modal Overlay</option>
                    <option value="sidebar">Sidebar Widget</option>
                    <option value="product_page">Product Page Slot</option>
                    <option value="category_page">Category Header Slot</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Banner Image URL</label>
                <input
                  type="text"
                  required
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Target Link URL</label>
                  <input
                    type="text"
                    required
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">CTA Button Text</label>
                  <input
                    type="text"
                    required
                    value={ctaText}
                    onChange={(e) => setCtaText(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Max Budget ({websiteSettings.currencySymbol})</label>
                  <input
                    type="number"
                    required
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3.5 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl"
                >
                  Publish Campaign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
