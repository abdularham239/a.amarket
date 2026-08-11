import React, { useState, useEffect } from 'react';
import { X, ExternalLink, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const PopupAdModal: React.FC = () => {
  const { getActiveAdsByPosition, trackAdView, trackAdClick } = useApp();
  const popupAds = getActiveAdsByPosition('popup');
  const activeAd = popupAds[0];

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (activeAd) {
      const timer = setTimeout(() => {
        setVisible(true);
        trackAdView(activeAd.id);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [activeAd?.id]);

  if (!activeAd || !visible) return null;

  const handleAdClick = () => {
    trackAdClick(activeAd.id);
    setVisible(false);
    if (activeAd.targetUrl) {
      if (activeAd.targetUrl.startsWith('http')) {
        window.open(activeAd.targetUrl, '_blank');
      } else {
        window.location.hash = activeAd.targetUrl;
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-neutral-200">
        
        {/* Close Button */}
        <button
          onClick={() => setVisible(false)}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-slate-900 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Ad Image */}
        <div className="relative h-64 bg-slate-900 overflow-hidden">
          <img
            src={activeAd.mediaUrl}
            alt={activeAd.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Special Sponsor Announcement
          </div>
        </div>

        {/* Ad Body */}
        <div className="p-6 text-center">
          <h3 className="text-xl font-black text-slate-900 mb-2">
            {activeAd.title}
          </h3>
          <p className="text-xs text-neutral-600 mb-6 leading-relaxed">
            Exclusive promotion sponsored by {activeAd.advertiserName}. Tap below to claim special discounts on top-trending inventory!
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setVisible(false)}
              className="flex-1 py-2.5 px-4 rounded-xl border border-neutral-300 text-xs font-bold text-neutral-600 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              Maybe Later
            </button>
            <button
              onClick={handleAdClick}
              className="flex-1 py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-md transition-transform active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Claim Offer</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
