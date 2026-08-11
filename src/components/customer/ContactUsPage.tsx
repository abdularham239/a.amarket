import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown } from 'lucide-react';

interface ContactUsPageProps {
  onBack?: () => void;
}

export const ContactUsPage: React.FC<ContactUsPageProps> = ({ onBack }) => {
  const { websiteSettings, addToast } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Message Sent', 'Thank you for reaching out! Our support team will reply within 24 hours.', 'success');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const faqs = [
    { q: 'How do I track my active order?', a: 'You can track your order status in real time by clicking "Order Tracking" in the top navigation header and entering your Order ID or tracking code.' },
    { q: 'What is the return & refund policy?', a: 'We offer a 30-day money-back guarantee for unused items. Contact customer support or your seller directly to initiate a return shipping label.' },
    { q: 'How can I register as a seller on OmniVendor?', a: 'Switch to the Seller Portal using the top bar switcher or click "Become a Vendor". Fill out your store details to submit your application for admin approval.' },
    { q: 'Are all sellers verified on the marketplace?', a: 'Yes, every independent merchant undergoes strict compliance and business license inspection by our compliance team.' }
  ];

  return (
    <div id="contact-us-page" className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-800 text-center">
        <span className="bg-amber-400 text-slate-950 text-[10px] font-black uppercase px-2.5 py-1 rounded-md mb-2 inline-block">
          Customer Service
        </span>
        <h1 className="text-3xl font-black tracking-tight">How Can We Help You?</h1>
        <p className="text-xs text-slate-300 max-w-xl mx-auto mt-2">
          Get in touch with our marketplace support specialists or explore frequent questions below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Direct Contact Channels</h3>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="p-2.5 bg-amber-400/20 text-amber-700 rounded-xl shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Email Support</p>
                  <p>{websiteSettings.contactEmail}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="p-2.5 bg-sky-400/20 text-sky-700 rounded-xl shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Phone Hotline</p>
                  <p>{websiteSettings.contactPhone}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="p-2.5 bg-emerald-400/20 text-emerald-700 rounded-xl shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Corporate Office</p>
                  <p>100 Tech Plaza, San Francisco, CA 94103</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-xs">
          <h3 className="text-lg font-extrabold text-slate-900 mb-4">Send Us a Direct Message</h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Your Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. john@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 outline-none focus:border-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Subject</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Inquiry regarding order, seller registration..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Message</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your question or feedback..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 outline-none focus:border-slate-900"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 rounded-2xl transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4 text-amber-400" /> Send Message
            </button>
          </form>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-4">
        <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-500" /> Frequently Asked Questions
        </h3>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 text-left font-bold text-xs text-slate-900 flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <p className="p-4 text-xs text-slate-600 bg-white leading-relaxed border-t border-slate-100">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
