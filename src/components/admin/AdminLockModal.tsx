import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Lock, ShieldCheck, Eye, EyeOff, KeyRound, ArrowLeft, ShieldAlert, Sparkles, Delete } from 'lucide-react';

interface AdminLockModalProps {
  onCancel?: () => void;
}

export const AdminLockModal: React.FC<AdminLockModalProps> = ({ onCancel }) => {
  const { unlockAdmin, setCurrentPortal, websiteSettings } = useApp();
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleKeypadPress = (digit: string) => {
    setErrorMsg('');
    if (pin.length < 8) {
      setPin((prev) => prev + digit);
    }
  };

  const handleBackspace = () => {
    setErrorMsg('');
    setPin((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setErrorMsg('');
    setPin('');
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pin) {
      setErrorMsg('Please enter the Admin PIN.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const success = unlockAdmin(pin);
      setIsSubmitting(false);
      if (!success) {
        setErrorMsg('Incorrect Admin PIN. Please try again.');
        setPin('');
      }
    }, 200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl max-w-md w-full p-6 md:p-8 shadow-2xl space-y-6 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        {/* Lock Icon & Header */}
        <div className="text-center space-y-3 relative z-10">
          <div className="w-16 h-16 bg-amber-400 text-slate-950 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-amber-400/20 font-black">
            <Lock className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 bg-amber-400/10 text-amber-400 border border-amber-400/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" /> Security Passcode Required
            </div>
            <h2 className="text-xl font-black text-white tracking-tight">Admin Control Panel Locked</h2>
            <p className="text-slate-400 text-xs mt-1">
              Enter your master security PIN to access system governance settings.
            </p>
          </div>
        </div>

        {/* Form & PIN Input */}
        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <KeyRound className="w-4 h-4" />
              </div>
              <input
                type={showPin ? 'text' : 'password'}
                value={pin}
                onChange={(e) => {
                  setErrorMsg('');
                  setPin(e.target.value);
                }}
                placeholder="Enter Admin Security PIN..."
                className="w-full bg-slate-950/80 border border-slate-700 focus:border-amber-400 rounded-2xl pl-10 pr-10 py-3.5 text-center text-lg tracking-widest font-mono text-amber-300 placeholder:text-slate-500 placeholder:text-xs placeholder:font-sans outline-none transition-colors"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
                title={showPin ? "Hide PIN" : "Show PIN"}
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {errorMsg && (
              <p className="text-rose-400 text-xs font-semibold mt-2 text-center flex items-center justify-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5" /> {errorMsg}
              </p>
            )}
          </div>

          {/* On-screen Keypad */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => handleKeypadPress(digit)}
                className="bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-slate-100 font-bold py-3 rounded-xl text-base transition-colors"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={handleClear}
              className="bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-colors"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => handleKeypadPress('0')}
              className="bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-slate-100 font-bold py-3 rounded-xl text-base transition-colors"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleBackspace}
              className="bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 font-bold py-3 rounded-xl flex items-center justify-center transition-colors"
              title="Backspace"
            >
              <Delete className="w-4 h-4" />
            </button>
          </div>

          {/* Default PIN Hint */}
          <div className="bg-amber-400/10 border border-amber-400/20 rounded-2xl p-3 text-center">
            <p className="text-[11px] text-amber-300 font-medium">
              💡 Default Security PIN: <span className="font-mono font-bold bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-200">{websiteSettings.adminPin || '1234'}</span>
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              (You can change or disable this lock anytime in Admin Settings)
            </p>
          </div>

          {/* Submit Action Buttons */}
          <div className="space-y-2 pt-2">
            <button
              type="submit"
              disabled={isSubmitting || !pin}
              className="w-full bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-black py-3.5 rounded-2xl transition-colors shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
            >
              {isSubmitting ? 'Verifying...' : 'Unlock Admin Panel'}
            </button>

            <button
              type="button"
              onClick={() => {
                if (onCancel) onCancel();
                setCurrentPortal('customer');
              }}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-3 rounded-2xl transition-colors flex items-center justify-center gap-2 text-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Storefront
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
