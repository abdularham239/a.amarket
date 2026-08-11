import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ManageOrders } from '../admin/ManageOrders';
import { ManageProducts } from '../admin/ManageProducts';
import { AdsManagement } from '../admin/AdsManagement';
import { ContactUsPage } from '../customer/ContactUsPage';
import { Users, ShieldAlert, ShoppingBag, Package, Headphones, Megaphone } from 'lucide-react';

export const EmployeeDashboard: React.FC = () => {
  const { currentUser } = useApp();

  const permissions = currentUser.employeePermissions || ['order_manager', 'customer_support'];
  const [activeTab, setActiveTab] = useState<string>(permissions[0] || 'order_manager');

  return (
    <div id="employee-workspace" className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="bg-amber-400 text-slate-950 font-black text-[10px] uppercase px-2.5 py-1 rounded-md mb-2 inline-block">
            Staff Portal
          </span>
          <h1 className="text-2xl font-black text-white">Employee Staff Workspace</h1>
          <p className="text-xs text-slate-300 mt-1">Logged in as {currentUser.name} ({currentUser.email})</p>
        </div>

        {/* Assigned Permission Tabs */}
        <div className="flex flex-wrap gap-2">
          {permissions.includes('order_manager') && (
            <button
              onClick={() => setActiveTab('order_manager')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
                activeTab === 'order_manager' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <ShoppingBag className="w-4 h-4" /> Order Manager
            </button>
          )}

          {permissions.includes('product_manager') && (
            <button
              onClick={() => setActiveTab('product_manager')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
                activeTab === 'product_manager' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Package className="w-4 h-4" /> Product Manager
            </button>
          )}

          {permissions.includes('marketing_manager') && (
            <button
              onClick={() => setActiveTab('marketing_manager')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
                activeTab === 'marketing_manager' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Megaphone className="w-4 h-4" /> Marketing & Ads
            </button>
          )}

          {permissions.includes('customer_support') && (
            <button
              onClick={() => setActiveTab('customer_support')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
                activeTab === 'customer_support' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Headphones className="w-4 h-4" /> Support Tickets
            </button>
          )}
        </div>
      </div>

      {/* Tab Views */}
      {activeTab === 'order_manager' && permissions.includes('order_manager') && <ManageOrders />}
      {activeTab === 'product_manager' && permissions.includes('product_manager') && <ManageProducts />}
      {activeTab === 'marketing_manager' && permissions.includes('marketing_manager') && <AdsManagement />}
      {activeTab === 'customer_support' && permissions.includes('customer_support') && <ContactUsPage onBack={() => {}} />}
    </div>
  );
};
