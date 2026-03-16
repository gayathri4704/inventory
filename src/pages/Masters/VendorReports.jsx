import React, { useState } from 'react';
import { Award, AlertOctagon, TrendingUp, ShieldCheck, Search } from 'lucide-react';

export default function VendorReports() {
  const [vendors] = useState([
    { id: 'VND-001', name: 'ABC Electronics', category: 'Batteries & RM', supplied: 12500, defectRate: 1.2, onTime: 98, score: 9.4 },
    { id: 'VND-002', name: 'Global Spares Ltd', category: 'Cables & Fuses', supplied: 8000, defectRate: 14.5, onTime: 75, score: 4.2 },
    { id: 'VND-003', name: 'TechCorp Plastics', category: 'UPS Casings', supplied: 3200, defectRate: 0.5, onTime: 100, score: 9.8 },
    { id: 'VND-004', name: 'Local Wires Co.', category: 'RM', supplied: 1500, defectRate: 5.0, onTime: 88, score: 7.1 },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  // Sort vendors by score (highest to lowest) to find the best ones automatically
  const sortedVendors = [...vendors]
    .filter(v => v.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 p-6 rounded-xl shadow-sm text-white flex items-center space-x-4">
          <div className="p-3 bg-white/20 rounded-lg"><Award size={32} /></div>
          <div>
            <p className="text-emerald-100 text-sm font-medium">Top Performing Vendor</p>
            <p className="text-2xl font-bold">TechCorp Plastics</p>
            <p className="text-xs text-emerald-50 mt-1">9.8/10 System Score • 0.5% Defect Rate</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-red-500 to-red-700 p-6 rounded-xl shadow-sm text-white flex items-center space-x-4">
          <div className="p-3 bg-white/20 rounded-lg"><AlertOctagon size={32} /></div>
          <div>
            <p className="text-red-100 text-sm font-medium">High Risk Vendor Alert</p>
            <p className="text-2xl font-bold">Global Spares Ltd</p>
            <p className="text-xs text-red-50 mt-1">14.5% Defect Rate • Recommend immediate audit</p>
          </div>
        </div>
      </div>

      {/* Main Report Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2"><TrendingUp className="text-blue-600"/> Vendor Performance Matrix</h2>
            <p className="text-sm text-slate-500">Automated ranking based on QC passes and delivery times</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" placeholder="Search Vendor..." 
              className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm w-full sm:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} 
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-white">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Vendor Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Total Units Supplied</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">QC Defect Rate</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">On-Time %</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">System Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedVendors.map((vendor) => (
                <tr key={vendor.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-bold text-slate-900 flex items-center gap-2">
                      {vendor.score > 9 && <ShieldCheck size={16} className="text-emerald-500" />}
                      {vendor.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{vendor.category} | {vendor.id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-700">{vendor.supplied.toLocaleString()} units</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`font-bold ${vendor.defectRate > 5 ? 'text-red-600' : 'text-emerald-600'}`}>
                      {vendor.defectRate}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-700 font-medium">{vendor.onTime}%</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-full bg-slate-200 rounded-full h-2.5 max-w-[80px]">
                        <div 
                          className={`h-2.5 rounded-full ${vendor.score >= 8 ? 'bg-emerald-500' : vendor.score >= 6 ? 'bg-amber-500' : 'bg-red-500'}`} 
                          style={{ width: `${(vendor.score / 10) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-bold text-slate-800">{vendor.score}/10</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}