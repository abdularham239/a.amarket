import React from 'react';
import { ShoppingBag, ShieldCheck, Truck, Headset, CreditCard, Lock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { settings } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800 mt-16 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Value Value Props Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-10 border-b border-slate-800">
          <div className="flex items-center gap-4 bg-slate-800/60 p-4 rounded-xl border border-slate-800">
            <Truck className="w-8 h-8 text-amber-400 shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm">Nationwide Delivery</h4>
              <p className="text-xs text-slate-400">Fast & tracked TCS courier</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-800/60 p-4 rounded-xl border border-slate-800">
            <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm">100% Genuine Guarantee</h4>
              <p className="text-xs text-slate-400">Verified multi-vendor stores</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-800/60 p-4 rounded-xl border border-slate-800">
            <Headset className="w-8 h-8 text-sky-400 shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm">24/7 Dedicated Support</h4>
              <p className="text-xs text-slate-400">Direct tickets & helpline</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-800/60 p-4 rounded-xl border border-slate-800">
            <Lock className="w-8 h-8 text-purple-400 shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm">Encrypted Checkout</h4>
              <p className="text-xs text-slate-400">Cards, Wallets, EasyPaisa, COD</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-10">
          <div>
            <div className="flex items-center gap-2 text-white font-black text-xl mb-3">
              <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span>{settings.siteName}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              {settings.seoDescription}
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
              <span>Contact: {settings.contactEmail}</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3 text-sm">Marketplace Portals</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#customer" className="hover:text-amber-400">Customer Storefront</a></li>
              <li><a href="#seller" className="hover:text-amber-400">Seller / Employer Hub</a></li>
              <li><a href="#admin" className="hover:text-amber-400">Admin Control Center</a></li>
              <li><a href="#employee" className="hover:text-amber-400">Employee Staff Dashboard</a></li>
              <li><a href="#ad-platform" className="hover:text-amber-400">Self-Service Ad Network</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3 text-sm">Customer Services</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><span>Order Status & Tracking</span></li>
              <li><span>Return & Refund Policy</span></li>
              <li><span>Shipping Terms & Charges</span></li>
              <li><span>Help Center & Support Tickets</span></li>
              <li><span>Security & Privacy Protocol</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3 text-sm">Accepted Payments</h4>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 bg-slate-800 rounded font-mono font-semibold text-white">VISA / MasterCard</span>
              <span className="px-2.5 py-1 bg-emerald-950 text-emerald-300 rounded font-semibold">EasyPaisa</span>
              <span className="px-2.5 py-1 bg-rose-950 text-rose-300 rounded font-semibold">JazzCash</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded font-mono font-semibold text-slate-300">Cash on Delivery</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 {settings.siteName} Enterprise Platform. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>2FA & SQL Injection Shield Active</span>
            <span>•</span>
            <span>Version 4.2 Production</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
