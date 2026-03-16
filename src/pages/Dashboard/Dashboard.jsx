import React, { useState } from 'react';
import { 
  AlertTriangle, TrendingDown, CheckCircle, 
  Award, AlertOctagon, ShieldCheck, TrendingUp 
} from 'lucide-react';

export default function Dashboard() {
  // 1. System Alerts State
  const [alerts, setAlerts] = useState([
    { id: 'A001', type: 'LOW_STOCK', msg: 'RPC 5KVA Battery below minimum limit threshold' },
    { id: 'A002', type: 'HIGH_COST', msg: 'TKT-892 repair cost exceeds 50% of asset value' },
    { id: 'A003', type: 'QC_FAIL', msg: 'Vendor part rejected at inward gate (Missing Seal)' },
  ]);

  // 2. Vendor Performance Data (Moved to Dashboard)
  const [vendors] = useState([
    { id: 'VND-001', name: 'ABC Electronics', category: 'Batteries', defectRate: 1.2, score: 9.4 },
    { id: 'VND-002', name: 'Global Spares Ltd', category: 'Cables', defectRate: 14.5, score: 4.2 },
    { id: 'VND-003', name: 'TechCorp Plastics', category: 'Casings', defectRate: 0.5, score: 9.8 },
  ]);

  const handleAcknowledge = (alertId) => {
    setAlerts(alerts.filter(item => item.id !== alertId));
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-10">
      
      {/* SECTION 1: TOP KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100 flex items-center space-x-4">
          <div className="p-3 bg-red-100 text-red-600 rounded-lg"><AlertTriangle size={28} /></div>
          <div><p className="text-sm font-medium text-slate-500">Active Alerts</p><p className="text-2xl font-bold text-slate-800">{alerts.length}</p></div>
        </div>
        
        {/* Vendor Highlight Card (Emerald) */}
        <div className="bg-emerald-600 p-6 rounded-xl shadow-md text-white flex items-center space-x-4">
          <div className="p-3 bg-white/20 rounded-lg"><Award size={28} /></div>
          <div><p className="text-emerald-100 text-sm font-medium">Top Vendor</p><p className="text-xl font-bold">TechCorp Plastics</p></div>
        </div>

        {/* Risk Highlight Card (Red) */}
        <div className="bg-red-600 p-6 rounded-xl shadow-md text-white flex items-center space-x-4">
          <div className="p-3 bg-white/20 rounded-lg"><AlertOctagon size={28} /></div>
          <div><p className="text-red-100 text-sm font-medium">High Risk Supplier</p><p className="text-xl font-bold">Global Spares Ltd</p></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* SECTION 2: SYSTEM ALERTS FEED */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 p-4 border-b border-slate-200 font-bold text-slate-700">DASHBOARD_ALERTS_FEED</div>
          <div className="divide-y divide-slate-100 h-[320px] overflow-y-auto">
            {alerts.length > 0 ? (
              alerts.map(a => (
                <div key={a.id} className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col gap-1">
                    <span className="w-fit px-2 py-0.5 bg-red-50 text-red-700 text-[10px] font-bold rounded border border-red-100">{a.type}</span>
                    <span className="text-slate-700 text-sm font-medium">{a.msg}</span>
                  </div>
                  <button onClick={() => handleAcknowledge(a.id)} className="text-xs font-bold text-blue-600 hover:text-blue-800">Acknowledge</button>
                </div>
              ))
            ) : (
              <div className="p-20 text-center text-slate-400 italic">No active alerts.</div>
            )}
          </div>
        </div>

        {/* SECTION 3: VENDOR PERFORMANCE SUMMARY */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
            <span className="font-bold text-slate-700">VENDOR_PERFORMANCE_MATRIX</span>
            <TrendingUp size={16} className="text-blue-600" />
          </div>
          <div className="overflow-x-auto h-[320px]">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-white sticky top-0">
                <tr>
                  <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">Vendor</th>
                  <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">Defects</th>
                  <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {vendors.sort((a,b) => b.score - a.score).map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-slate-800 flex items-center gap-1">
                        {v.score > 9 && <ShieldCheck size={14} className="text-emerald-500" />}
                        {v.name}
                      </div>
                      <div className="text-[10px] text-slate-400">{v.category}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold ${v.defectRate > 5 ? 'text-red-500' : 'text-emerald-500'}`}>
                        {v.defectRate}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-12 bg-slate-100 rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${v.score > 8 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${v.score*10}%` }}></div>
                        </div>
                        <span className="text-xs font-bold">{v.score}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}