import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { AdPlacementType } from '../../types';
import { ExternalLink, Sparkles } from 'lucide-react';

interface AdPlacementProps {
  placement: AdPlacementType;
  className?: string;
  onAdClick?: (targetUrl: string) => void;
}

export const AdPlacement: React.FC<AdPlacementProps> = ({ placement, className = '', onAdClick }) => {
  const { adCampaigns, recordAdImpression, recordAdClick } = useApp();

  const matchingAds = adCampaigns.filter(
    (ad) => ad.placement === placement && ad.status === 'active' && ad.spent < ad.budget
  );

  const activeAd = matchingAds.length > 0 
    ? matchingAds[Math.floor(Math.random() * matchingAds.length)]
    : null;

  useEffect(() => {
    if (activeAd) {
      recordAdImpression(activeAd.id);
    }
  }, [activeAd?.id]);

  if (!activeAd) return null;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    recordAdClick(activeAd.id);
    if (onAdClick) {
      onAdClick(activeAd.targetUrl);
    } else {
      window.open(activeAd.targetUrl, '_blank');
    }
  };

  if (placement === 'homepage_slider') {
    return (
      <div id={`ad-slot-${activeAd.id}`} className={`relative rounded-3xl overflow-hidden shadow-lg border border-slate-200 group ${className}`}>
        <img 
          src={activeAd.mediaUrl} 
          alt={activeAd.title}
          className="w-full h-[320px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent flex flex-col justify-end p-6 md:p-10 text-white">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Sponsored
            </span>
            <span className="text-xs text-slate-300">by {activeAd.advertiserName}</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-3">{activeAd.title}</h2>
          <div>
            <button
              onClick={handleClick}
              className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold px-6 py-3 rounded-full hover:bg-slate-100 transition-all shadow-md active:scale-95"
            >
              {activeAd.ctaText}
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (placement === 'sidebar') {
    return (
      <div id={`ad-sidebar-${activeAd.id}`} className={`bg-slate-900 rounded-3xl p-4 text-white shadow-md border border-slate-800 ${className}`}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-md">
            Ad
          </span>
          <span className="text-[11px] text-slate-400">{activeAd.advertiserName}</span>
        </div>
        <img 
          src={activeAd.mediaUrl} 
          alt={activeAd.title}
          className="w-full h-40 object-cover rounded-2xl mb-3"
        />
        <h4 className="text-sm font-bold text-white mb-2 leading-tight">{activeAd.title}</h4>
        <button
          onClick={handleClick}
          className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
        >
          {activeAd.ctaText}
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div id={`ad-banner-${activeAd.id}`} className={`relative bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-3xl p-6 overflow-hidden border border-slate-800 shadow-md ${className}`}>
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-amber-400 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-md">
              SPONSORED
            </span>
            <span className="text-xs text-slate-300">{activeAd.advertiserName}</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white mb-1">{activeAd.title}</h3>
        </div>
        {activeAd.mediaUrl && (
          <img 
            src={activeAd.mediaUrl} 
            alt={activeAd.title} 
            className="w-24 h-24 md:w-32 md:h-20 object-cover rounded-2xl border border-slate-700 shrink-0" 
          />
        )}
        <button
          onClick={handleClick}
          className="bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs px-5 py-3 rounded-2xl transition-all shadow-sm flex items-center gap-2 shrink-0"
        >
          {activeAd.ctaText}
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
