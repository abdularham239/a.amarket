import React, { useEffect } from 'react';
import { ExternalLink, Sparkles, Megaphone } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AdPositionType } from '../../types';

interface AdBannerProps {
  position: AdPositionType;
  className?: string;
  onAdClick?: () => void;
}

export const AdBanner: React.FC<AdBannerProps> = ({ position, className = '', onAdClick }) => {
  const { getActiveAdsByPosition, trackAdView, trackAdClick } = useApp();
  const ads = getActiveAdsByPosition(position);

  if (ads.length === 0) return null;

  const activeAd = ads[0];

  useEffect(() => {
    trackAdView(activeAd.id);
  }, [activeAd.id]);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    trackAdClick(activeAd.id);
    if (onAdClick) onAdClick();
    if (activeAd.targetUrl) {
      if (activeAd.targetUrl.startsWith('http')) {
        window.open(activeAd.targetUrl, '_blank');
      } else {
        window.location.hash = activeAd.targetUrl;
      }
    }
  };

  if (position === 'homepage_slider') {
    return (
      <div className={`relative overflow-hidden rounded-2xl bg-slate-900 text-white shadow-xl ${className}`}>
        <img
          src={activeAd.mediaUrl}
          alt={activeAd.title}
          className="w-full h-[320px] sm:h-[420px] object-cover opacity-60 hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-6 sm:p-10 flex flex-col justify-end">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400 text-slate-950 font-bold text-xs rounded-full w-fit mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Sponsor</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight max-w-2xl mb-2">
            {activeAd.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 mb-6 max-w-xl">
            Promoted by {activeAd.advertiserName}. Limited time promotional pricing!
          </p>
          <button
            onClick={handleClick}
            className="w-fit px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm rounded-xl shadow-lg transition-transform active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <span>Explore Promotion</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  if (position === 'sidebar_banner') {
    return (
      <div className={`bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-4 text-slate-950 shadow-md ${className}`}>
        <div className="flex items-center justify-between text-[10px] uppercase font-extrabold tracking-wider text-slate-900 mb-2">
          <span className="flex items-center gap-1">
            <Megaphone className="w-3 h-3" /> Sponsored Ad
          </span>
          <span className="bg-slate-950/10 px-1.5 py-0.5 rounded">{activeAd.pricingModel}</span>
        </div>
        <img
          src={activeAd.mediaUrl}
          alt={activeAd.title}
          className="w-full h-44 object-cover rounded-xl mb-3 shadow-xs"
        />
        <h4 className="font-extrabold text-sm text-slate-950 leading-tight mb-1">
          {activeAd.title}
        </h4>
        <p className="text-xs text-slate-900 font-medium mb-3">
          By {activeAd.advertiserName}
        </p>
        <button
          onClick={handleClick}
          className="w-full py-2 bg-slate-950 text-amber-400 font-bold text-xs rounded-lg hover:bg-slate-900 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>Shop Deal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  // General Banner / Product Page Inline
  return (
    <div
      onClick={handleClick}
      className={`relative group cursor-pointer overflow-hidden rounded-xl border border-neutral-200 bg-white p-3 shadow-xs hover:border-amber-400 transition-all ${className}`}
    >
      <div className="flex items-center justify-between text-[10px] text-neutral-400 font-bold mb-2">
        <span className="bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded uppercase">
          Advertisement
        </span>
        <span>By {activeAd.advertiserName}</span>
      </div>
      <div className="flex items-center gap-4">
        <img
          src={activeAd.mediaUrl}
          alt={activeAd.title}
          className="w-20 h-20 object-cover rounded-lg group-hover:scale-105 transition-transform"
        />
        <div className="flex-1">
          <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">
            {activeAd.title}
          </h4>
          <p className="text-xs text-neutral-500 mt-1">
            Click to view store offers and special discounts.
          </p>
          <span className="inline-block mt-2 text-xs font-bold text-amber-600 underline">
            Visit Sponsor →
          </span>
        </div>
      </div>
    </div>
  );
};
