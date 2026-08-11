import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { X, ExternalLink, Sparkles } from 'lucide-react';

export const AdPopupModal: React.FC = () => {
  const { adCampaigns, recordAdImpression, recordAdClick, currentPortal } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [hasDismissed, setHasDismissed] = useState(false);

  const popupAds = adCampaigns.filter(
    (ad) => ad.placement === 'popup' && ad.status === 'active' && ad.spent < ad.budget
  );

  const activePopup = popupAds.length > 0 ? popupAds[0] : null;

  useEffect(() => {
    if (currentPortal !== 'customer' || !activePopup || hasDismissed) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      recordAdImpression(activePopup.id);
    }, 3000);

    return () => clearTimeout(timer);
  }, [currentPortal, activePopup?.id, hasDismissed]);

  if (!isOpen || !activePopup) return null;

  const handleClose = () => {
    setIsOpen(false);
    setHasDismissed(true);
  };

  const handleClick = () => {
    recordAdClick(activePopup.id);
    window.open(activePopup.targetUrl, '_blank');
    handleClose();
  };

  return (
    <div id="ad-popup-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden max-w-md w-full shadow-2xl text-white">
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 z-10 bg-slate-950/60 text-slate-300 hover:text-white p-2 rounded-full backdrop-blur-md transition-all hover:scale-105"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-56 overflow-hidden">
          <img
            src={activePopup.mediaUrl}
            alt={activePopup.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 bg-amber-400 text-slate-950 text-[10px] font-black uppercase px-2.5 py-1 rounded-md flex items-center gap-1 shadow-md">
            <Sparkles className="w-3 h-3" /> Special Offer
          </div>
        </div>

        <div className="p-6 text-center">
          <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider mb-1">
            Sponsored by {activePopup.advertiserName}
          </p>
          <h3 className="text-xl font-extrabold text-white mb-2 leading-snug">
            {activePopup.title}
          </h3>
          <p className="text-xs text-slate-300 mb-6">
            Exclusive promo code or limited time drop. Click below to explore the offer.
          </p>

          <button
            onClick={handleClick}
            className="w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold py-3.5 px-6 rounded-2xl shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2 text-sm"
          >
            {activePopup.ctaText}
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
