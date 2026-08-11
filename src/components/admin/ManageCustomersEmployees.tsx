import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EmployeePermission, User } from '../../types';
import { Users, UserPlus, ShieldCheck, Check } from 'lucide-react';

export const ManageCustomersEmployees: React.FC = () => {
  const { users, addEmployee, updateEmployeePermissions } = useApp();

  const [empName, setEmpName] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<EmployeePermission[]>(['order_manager']);

  const customers = users.filter((u) => u.role === 'customer');
  const employees = users.filter((u) => u.role === 'employee');

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empName.trim() || !empEmail.trim()) return;

    addEmployee({
      name: empName,
      email: empEmail,
      employeePermissions: selectedPermissions
    });

    setEmpName('');
    setEmpEmail('');
  };

  const togglePermission = (perm: EmployeePermission) => {
    setSelectedPermissions((prev) => 
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  };

  const allPermissions: { id: EmployeePermission; label: string }[] = [
    { id: 'order_manager', label: 'Order Manager' },
    { id: 'product_manager', label: 'Product Manager' },
    { id: 'customer_support', label: 'Customer Support' },
    { id: 'marketing_manager', label: 'Marketing Manager' }
  ];

  return (
    <div id="admin-manage-customers-employees" className="space-y-8">
      {/* Employee Staff Creation */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-6 shadow-xs">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Staff & Employee Access Roles</h2>
          <p className="text-xs text-slate-500">Assign limited granular permissions to team members</p>
        </div>

        <form onSubmit={handleAddEmployee} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 text-xs">
          <h3 className="font-bold text-slate-900">Create Staff Employee Account</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Employee Name</label>
              <input
                type="text"
                required
                value={empName}
                onChange={(e) => setEmpName(e.target.value)}
                placeholder="e.g. Jordan Lee"
                className="w-full bg-white border border-slate-200 rounded-xl p-2.5 outline-none"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Email Address</label>
              <input
                type="email"
                required
                value={empEmail}
                onChange={(e) => setEmpEmail(e.target.value)}
                placeholder="e.g. jordan@omnivendor.store"
                className="w-full bg-white border border-slate-200 rounded-xl p-2.5 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-2">Assigned Limited Roles / Permissions</label>
            <div className="flex flex-wrap gap-2">
              {allPermissions.map((p) => {
                const isSelected = selectedPermissions.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => togglePermission(p.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
                      isSelected 
                        ? 'bg-slate-900 text-white' 
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-amber-400" />}
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-5 py-3 rounded-xl transition-colors"
          >
            Create Staff Member
          </button>
        </form>

        {/* Existing Employees Table */}
        <div className="space-y-3">
          <h3 className="font-bold text-slate-900 text-sm">Active Staff Members ({employees.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {employees.map((emp) => (
              <div key={emp.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-slate-900">{emp.name}</h4>
                  <p className="text-[11px] text-slate-500">{emp.email}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {emp.employeePermissions?.map((perm) => (
                      <span key={perm} className="bg-slate-200 text-slate-800 font-bold px-2 py-0.5 rounded text-[10px]">
                        {perm.replace('_', ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Customers List */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
        <h2 className="text-lg font-black text-slate-900">Registered Marketplace Customers</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-3">Customer Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Joined Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="p-3 font-bold text-slate-900">{c.name}</td>
                  <td className="p-3 text-slate-600">{c.email}</td>
                  <td className="p-3 text-slate-600">{c.phone || 'N/A'}</td>
                  <td className="p-3 text-slate-400">{c.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
