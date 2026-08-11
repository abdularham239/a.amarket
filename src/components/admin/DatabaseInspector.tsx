import React from 'react';
import { useApp } from '../../context/AppContext';
import { Database, Download, RotateCcw, ShieldCheck, Activity } from 'lucide-react';

export const DatabaseInspector: React.FC = () => {
  const { activityLogs, resetToDefaultData, products, orders, sellers, users } = useApp();

  const handleBackupExport = () => {
    const fullBackup = {
      timestamp: new Date().toISOString(),
      products,
      orders,
      sellers,
      users,
      activityLogs
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullBackup, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `omnivendor_db_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div id="admin-database-inspector" className="space-y-8">
      {/* Backup & Reset Actions */}
      <div className="p-6 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="bg-amber-400 text-slate-950 font-black text-[10px] uppercase px-2.5 py-1 rounded-md mb-2 inline-block">
            System State Maintenance
          </span>
          <h1 className="text-2xl font-black text-white">Database Backup & Audit Trail</h1>
          <p className="text-xs text-slate-300 mt-1">Export full JSON snapshot or restore default demo dataset</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleBackupExport}
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-5 py-3 rounded-2xl transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Export Backup
          </button>

          <button
            onClick={() => {
              if (confirm('Are you sure you want to reset all data to factory demo defaults?')) {
                resetToDefaultData();
              }
            }}
            className="bg-rose-900 hover:bg-rose-800 text-rose-100 font-extrabold text-xs px-5 py-3 rounded-2xl transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Reset Factory Data
          </button>
        </div>
      </div>

      {/* Activity Logs Audit Table */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
        <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-500" /> Platform System Activity Logs
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-3">User</th>
                <th className="p-3">Action</th>
                <th className="p-3">Details</th>
                <th className="p-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activityLogs.map((log, index) => (
                <tr key={`${log.id}-${index}`} className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">{log.user}</td>
                  <td className="p-3 font-semibold text-slate-800">{log.action}</td>
                  <td className="p-3 text-slate-600">{log.details}</td>
                  <td className="p-3 text-right text-slate-400 text-[11px]">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
