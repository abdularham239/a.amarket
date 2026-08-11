import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Mail, Phone, MapPin, ShieldCheck, Truck, Headphones, RotateCcw } from 'lucide-react';

interface FooterProps {
  onNavigate?: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { websiteSettings, categories } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-900 mt-20">
      {/* Service Value Props */}
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-slate-900/60 p-6 md:p-8 rounded-3xl border border-slate-800">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-400/10 text-amber-400 rounded-2xl shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Express Shipping</h4>
              <p className="text-xs text-slate-400">Free over {websiteSettings.currencySymbol}{websiteSettings.freeShippingThreshold}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-sky-400/10 text-sky-400 rounded-2xl shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Buyer Protection</h4>
              <p className="text-xs text-slate-400">100% verified seller guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-400/10 text-emerald-400 rounded-2xl shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Hassle-Free Returns</h4>
              <p className="text-xs text-slate-400">30-day instant refund policy</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-400/10 text-indigo-400 rounded-2xl shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">24/7 Dedicated Support</h4>
              <p className="text-xs text-slate-400">Customer assistance team</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xl font-black text-white tracking-tight">
              {websiteSettings.siteName}
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            The next-generation multi-vendor e-commerce marketplace connecting global independent sellers, premium brands, and buyers.
          </p>
          <div className="space-y-2 text-xs text-slate-300 pt-2">
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-amber-400" />
              <span>{websiteSettings.contactEmail}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{websiteSettings.contactPhone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Headquarters: 100 Tech Plaza, San Francisco, CA</span>
            </div>
          </div>
        </div>

        {/* Categories Link */}
        <div>
          <h4 className="text-xs font-extrabold uppercase text-white tracking-wider mb-4">
            Popular Categories
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            {categories.slice(0, 5).map((cat) => (
              <li key={cat.id}>
                <button 
                  onClick={() => onNavigate?.('products')}
                  className="hover:text-amber-400 transition-colors"
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Portals & Links */}
        <div>
          <h4 className="text-xs font-extrabold uppercase text-white tracking-wider mb-4">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li><button onClick={() => onNavigate?.('home')} className="hover:text-amber-400">Home</button></li>
            <li><button onClick={() => onNavigate?.('products')} className="hover:text-amber-400">Product Catalog</button></li>
            <li><button onClick={() => onNavigate?.('tracking')} className="hover:text-amber-400">Track Order</button></li>
            <li><button onClick={() => onNavigate?.('contact')} className="hover:text-amber-400">Contact Support</button></li>
            <li><button onClick={() => onNavigate?.('wishlist')} className="hover:text-amber-400">Saved Wishlist</button></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-xs font-extrabold uppercase text-white tracking-wider mb-4">
            Seller & Vendor Hub
          </h4>
          <p className="text-xs text-slate-400 mb-3 leading-relaxed">
            Want to start selling on {websiteSettings.siteName}? Register as a seller and list your inventory today.
          </p>
          <div className="space-y-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-slate-900 text-xs text-white px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-amber-400"
            />
            <button 
              onClick={() => onNavigate?.('become-seller')}
              className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs py-2.5 rounded-xl transition-colors"
            >
              Apply as Seller
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© {new Date().getFullYear()} {websiteSettings.siteName}. All rights reserved.</p>
        <div className="flex gap-6">
          <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
          <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
          <span className="hover:text-slate-300 cursor-pointer">Seller Guidelines</span>
        </div>
      </div>
    </footer>
  );
};
