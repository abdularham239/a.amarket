import React, { useState } from 'react';
import {
  Megaphone,
  Plus,
  Eye,
  MousePointer,
  TrendingUp,
  DollarSign,
  Sparkles,
  BarChart2,
  CheckCircle,
  Play,
  Pause,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AdPositionType, AdPricingModel, Advertisement } from '../../types';

export const AdPlatformPortal: React.FC = () => {
  const {
    advertisements,
    createAdCampaign,
    updateAdStatus,
    adClicks,
    adViews,
    settings,
    currentRole,
    activeSellerId,
    sellers
  } = useApp();

  const [activeTab, setActiveTab] = useState<'campaigns' | 'create' | 'analytics' | 'logs'>('campaigns');
  
  // AI Ad Generation state
  const [aiLoading, setAiLoading] = useState(false);

  // New Ad Form State
  const [formTitle, setFormTitle] = useState('');
  const [formPosition, setFormPosition] = useState<AdPositionType>('homepage_slider');
  const [formMediaUrl, setFormMediaUrl] = useState('https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80');
  const [formTargetUrl, setFormTargetUrl] = useState('/products');
  const [formPricingModel, setFormPricingModel] = useState<AdPricingModel>('CPC');
  const [formBidPrice, setFormBidPrice] = useState<number>(15);
  const [formDailyBudget, setFormDailyBudget] = useState<number>(1000);
  const [formTotalBudget, setFormTotalBudget] = useState<number>(10000);
  const [formTargetCountry, setFormTargetCountry] = useState('Pakistan');
  const [formTargetCity, setFormTargetCity] = useState('Lahore, Karachi, Islamabad');
  const [formDevice, setFormDevice] = useState<'all' | 'desktop' | 'mobile'>('all');

  const currentSeller = sellers.find(s => s.id === activeSellerId);
  const advertiserName = currentRole === 'seller' ? (currentSeller?.storeName || 'Seller Store') : 'NexusMarket Admin';
  const advertiserId = currentRole === 'seller' ? activeSellerId : 'admin-1';

  // Filter ads for current user
  const userAds = advertisements.filter(a =>
    currentRole === 'admin' ? true : a.advertiserId === advertiserId
  );

  const totalImpressions = userAds.reduce((sum, a) => sum + a.viewsCount, 0);
  const totalClicks = userAds.reduce((sum, a) => sum + a.clicksCount, 0);
  const totalSpend = userAds.reduce((sum, a) => sum + a.spentBudget, 0);
  const avgCtr = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : '0.00';

  const handleGenerateAIAd = async () => {
    setAiLoading(true);
    try {
      const res = await fetch('/api/ai-ad-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: formTitle || 'Summer Sale Promotion',
          targetAudience: 'Fashion & Tech Enthusiasts in Pakistan',
          campaignGoal: 'Drive high-conversion website traffic'
        })
      });
      const data = await res.json();
      if (data.adTitle) setFormTitle(data.adTitle);
    } catch (err) {
      setFormTitle('Limited Time Mega Flash Sale - Save Up to 30%!');
    } finally {
      setAiLoading(false);
    }
  };

  const handleCreateAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle) return;

    createAdCampaign({
      title: formTitle,
      advertiserId,
      advertiserName,
      position: formPosition,
      mediaType: 'image',
      mediaUrl: formMediaUrl,
      targetUrl: formTargetUrl,
      pricingModel: formPricingModel,
      bidPrice: formBidPrice,
      dailyBudget: formDailyBudget,
      totalBudget: formTotalBudget,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      status: 'active',
      targeting: {
        countries: [formTargetCountry],
        cities: formTargetCity.split(',').map(c => c.trim()),
        devices: formDevice === 'all' ? ['desktop', 'mobile'] : [formDevice],
        ageRange: [18, 55],
        gender: 'all'
      }
    });

    setFormTitle('');
    setActiveTab('campaigns');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400 text-slate-950 rounded-full text-xs font-black uppercase tracking-wider">
            <Megaphone className="w-3.5 h-3.5" /> Google Ads Style Network
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            NexusMarket Self-Service Ad Platform
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Launch targeted display, slider, sidebar, and popup ad campaigns across the marketplace. Automated CPM/CPC tracking with real-time impression bidding.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('create')}
          className="px-5 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Campaign</span>
        </button>
      </div>

      {/* Analytics High-Level Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-neutral-500 text-xs font-semibold">
            <span>Total Impressions</span>
            <Eye className="w-4 h-4 text-sky-500" />
          </div>
          <p className="text-2xl font-black text-slate-900">{totalImpressions.toLocaleString()}</p>
          <p className="text-[11px] text-emerald-600 font-medium">Real-time view tracking</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-neutral-500 text-xs font-semibold">
            <span>Total Clicks</span>
            <MousePointer className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-900">{totalClicks.toLocaleString()}</p>
          <p className="text-[11px] text-amber-600 font-medium">Direct traffic leads</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-neutral-500 text-xs font-semibold">
            <span>Avg. Click Rate (CTR)</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-black text-slate-900">{avgCtr}%</p>
          <p className="text-[11px] text-neutral-500 font-medium">Industry Benchmark: ~1.8%</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-neutral-500 text-xs font-semibold">
            <span>Total Ad Spend</span>
            <DollarSign className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-2xl font-black text-slate-900">
            {settings.currencySymbol} {totalSpend.toLocaleString()}
          </p>
          <p className="text-[11px] text-neutral-500 font-medium">CPC/CPM Deducted</p>
        </div>
      </div>

      {/* Tab Selector */}
      <div className="flex items-center gap-2 border-b border-neutral-200 pb-2 text-sm font-bold">
        <button
          onClick={() => setActiveTab('campaigns')}
          className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'campaigns' ? 'bg-slate-900 text-amber-400' : 'text-neutral-600 hover:bg-neutral-100'
          }`}
        >
          My Ad Campaigns ({userAds.length})
        </button>
        <button
          onClick={() => setActiveTab('create')}
          className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'create' ? 'bg-slate-900 text-amber-400' : 'text-neutral-600 hover:bg-neutral-100'
          }`}
        >
          Create Campaign Wizard
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'logs' ? 'bg-slate-900 text-amber-400' : 'text-neutral-600 hover:bg-neutral-100'
          }`}
        >
          Live Click & View Audit Stream
        </button>
      </div>

      {/* Tab Content 1: Campaigns Table */}
      {activeTab === 'campaigns' && (
        <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs">
          <div className="p-4 bg-neutral-50 border-b border-neutral-200 font-bold text-slate-900 text-sm flex items-center justify-between">
            <span>Active & Historic Ad Campaigns</span>
            <span className="text-xs text-neutral-500 font-normal">Self-serve delivery engine</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-neutral-700">
              <thead className="bg-neutral-100 text-neutral-500 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-3">Campaign Info</th>
                  <th className="p-3">Position</th>
                  <th className="p-3">Model & Bid</th>
                  <th className="p-3">Impressions</th>
                  <th className="p-3">Clicks</th>
                  <th className="p-3">CTR</th>
                  <th className="p-3">Budget Spent</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 font-medium">
                {userAds.map(ad => {
                  const ctr = ad.viewsCount > 0 ? ((ad.clicksCount / ad.viewsCount) * 100).toFixed(2) : '0.00';
                  return (
                    <tr key={ad.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <img src={ad.mediaUrl} alt={ad.title} className="w-12 h-10 object-cover rounded-md" />
                          <div>
                            <div className="font-bold text-slate-900 text-sm">{ad.title}</div>
                            <div className="text-[10px] text-neutral-400">ID: {ad.id} • By {ad.advertiserName}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-1 bg-neutral-100 text-slate-800 rounded font-semibold text-[11px] capitalize">
                          {ad.position.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="font-bold text-slate-900">{ad.pricingModel}</div>
                        <div className="text-[11px] text-neutral-500">{settings.currencySymbol} {ad.bidPrice}</div>
                      </td>
                      <td className="p-3 font-semibold text-slate-800">{ad.viewsCount.toLocaleString()}</td>
                      <td className="p-3 font-semibold text-slate-800">{ad.clicksCount.toLocaleString()}</td>
                      <td className="p-3 font-bold text-emerald-600">{ctr}%</td>
                      <td className="p-3">
                        <div className="font-bold text-slate-900">
                          {settings.currencySymbol} {ad.spentBudget.toLocaleString()}
                        </div>
                        <div className="text-[10px] text-neutral-400">
                          of {settings.currencySymbol} {ad.totalBudget.toLocaleString()}
                        </div>
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                            ad.status === 'active'
                              ? 'bg-emerald-100 text-emerald-800'
                              : ad.status === 'paused'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-neutral-100 text-neutral-600'
                          }`}
                        >
                          {ad.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        {ad.status === 'active' ? (
                          <button
                            onClick={() => updateAdStatus(ad.id, 'paused')}
                            className="p-1 text-amber-600 hover:bg-amber-50 rounded cursor-pointer"
                            title="Pause Campaign"
                          >
                            <Pause className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => updateAdStatus(ad.id, 'active')}
                            className="p-1 text-emerald-600 hover:bg-emerald-50 rounded cursor-pointer"
                            title="Resume Campaign"
                          >
                            <Play className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab Content 2: Ad Creation Wizard */}
      {activeTab === 'create' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
              <div>
                <h3 className="text-lg font-black text-slate-900">Campaign Creation Wizard</h3>
                <p className="text-xs text-neutral-500">Configure budget, ad placement, and audience targeting parameters.</p>
              </div>
              
              <button
                type="button"
                onClick={handleGenerateAIAd}
                disabled={aiLoading}
                className="px-3.5 py-1.5 bg-purple-100 text-purple-800 hover:bg-purple-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>{aiLoading ? 'Generating...' : 'AI Copy Assistant'}</span>
              </button>
            </div>

            <form onSubmit={handleCreateAd} className="space-y-5 text-xs font-semibold">
              <div className="space-y-1">
                <label className="text-neutral-700">Ad Campaign Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mega Electronics Summer Flash Discount"
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-neutral-700">Ad Placement Location</label>
                  <select
                    value={formPosition}
                    onChange={e => setFormPosition(e.target.value as AdPositionType)}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl focus:bg-white"
                  >
                    <option value="homepage_slider">Homepage Main Hero Slider</option>
                    <option value="header_banner">Top Header Announcement Bar</option>
                    <option value="sidebar_banner">Sidebar Product Grid Ad</option>
                    <option value="popup">Visitor Entry Popup Modal</option>
                    <option value="product_page">Product Page Inline Ad</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-neutral-700">Pricing Model</label>
                  <select
                    value={formPricingModel}
                    onChange={e => setFormPricingModel(e.target.value as AdPricingModel)}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl focus:bg-white"
                  >
                    <option value="CPC">CPC (Cost Per Click)</option>
                    <option value="CPM">CPM (Cost Per 1000 Views)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-neutral-700">Banner Image URL</label>
                <input
                  type="text"
                  value={formMediaUrl}
                  onChange={e => setFormMediaUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-neutral-700">
                    Bid Price ({settings.currencySymbol} / {formPricingModel === 'CPC' ? 'Click' : '1000 Views'})
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formBidPrice}
                    onChange={e => setFormBidPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-neutral-700">Daily Budget ({settings.currencySymbol})</label>
                  <input
                    type="number"
                    min="100"
                    value={formDailyBudget}
                    onChange={e => setFormDailyBudget(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-neutral-700">Total Budget ({settings.currencySymbol})</label>
                  <input
                    type="number"
                    min="500"
                    value={formTotalBudget}
                    onChange={e => setFormTotalBudget(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 space-y-2">
                <div className="font-bold flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-amber-700" />
                  <span>Demographic & Device Targeting</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <span className="text-[11px] text-amber-800">Target Country:</span>
                    <input
                      type="text"
                      value={formTargetCountry}
                      onChange={e => setFormTargetCountry(e.target.value)}
                      className="w-full mt-1 px-2.5 py-1.5 bg-white border border-amber-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] text-amber-800">Cities:</span>
                    <input
                      type="text"
                      value={formTargetCity}
                      onChange={e => setFormTargetCity(e.target.value)}
                      className="w-full mt-1 px-2.5 py-1.5 bg-white border border-amber-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] text-amber-800">Device:</span>
                    <select
                      value={formDevice}
                      onChange={e => setFormDevice(e.target.value as any)}
                      className="w-full mt-1 px-2.5 py-1.5 bg-white border border-amber-300 rounded-lg"
                    >
                      <option value="all">All Devices</option>
                      <option value="desktop">Desktop Only</option>
                      <option value="mobile">Mobile Only</option>
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-extrabold text-sm rounded-xl shadow-lg transition-transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Launch Campaign Instantly</span>
              </button>
            </form>
          </div>

          {/* Right Live Ad Preview Box */}
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm">Live Ad Unit Preview</h4>
            <div className="p-4 bg-neutral-100 rounded-2xl border border-neutral-300 space-y-3">
              <div className="text-[10px] text-neutral-500 font-bold uppercase">
                Mock Display on {formPosition.replace('_', ' ')}
              </div>
              <div className="bg-slate-900 text-white rounded-xl p-4 space-y-2">
                <img src={formMediaUrl} alt="Preview" className="w-full h-32 object-cover rounded-lg" />
                <h5 className="font-extrabold text-sm">{formTitle || 'Sample Campaign Banner'}</h5>
                <p className="text-[11px] text-slate-300">By {advertiserName}</p>
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded">
                    {formPricingModel} Bid: {settings.currencySymbol} {formBidPrice}
                  </span>
                  <span className="text-xs text-amber-400 underline font-bold">Visit Store →</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 3: Audit Logs Stream */}
      {activeTab === 'logs' && (
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs space-y-4">
          <h3 className="font-extrabold text-slate-900 text-sm">Live Click & View Real-Time Stream</h3>
          <p className="text-xs text-neutral-500">
            Audit stream logs for cost per click and CPM budget deductions across the active ad server.
          </p>

          <div className="space-y-2 max-h-96 overflow-y-auto font-mono text-xs">
            {adClicks.length === 0 && adViews.length === 0 ? (
              <div className="p-8 text-center text-neutral-400">No ad click or view events logged yet. Visit customer storefront pages to trigger live ad impression tracking!</div>
            ) : (
              [...adClicks, ...adViews]
                .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                .slice(0, 30)
                .map((log: any) => (
                  <div
                    key={log.id}
                    className="p-3 bg-neutral-50 border border-neutral-200 rounded-xl flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        log.ipAddress ? 'bg-amber-100 text-amber-800' : 'bg-sky-100 text-sky-800'
                      }`}>
                        {log.ipAddress ? 'CLICK EVENT' : 'VIEW IMPRESSION'}
                      </span>
                      <span className="font-bold text-slate-900">{log.adTitle}</span>
                    </div>
                    <div className="flex items-center gap-4 text-neutral-500 text-[11px]">
                      <span>{log.timestamp.substring(11, 19)}</span>
                      <span className="font-bold text-slate-900">-{settings.currencySymbol} {log.cost}</span>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

    </div>
  );
};
