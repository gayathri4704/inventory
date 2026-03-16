import React, { useState } from 'react';
import { Wrench, CheckCircle, Clock, Plus, X, Search, ShieldAlert } from 'lucide-react';

export default function ServiceTickets() {
  // 1. Database State
  const [tickets, setTickets] = useState([
    { id: 'TKT-2026-001', customer: 'ELCOT', category: 'Warranty', status: 'Pending QC' },
    { id: 'TKT-2026-002', customer: 'Retail Store A', category: 'Carry-In', status: 'Passed' },
    { id: 'TKT-2026-003', customer: 'Hospital Corp', category: 'AMC', status: 'Vendor Loop' },
  ]);

  // 2. Modal & Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    customer: '',
    category: 'Warranty',
    issue: ''
  });

  // 3. Save Function
  const handleSave = (e) => {
    e.preventDefault();
    
    const newTicket = {
      id: `TKT-2026-0${tickets.length + 1}`,
      customer: formData.customer,
      category: formData.category,
      status: 'Pending QC' // New tickets always start at QC
    };

    setTickets([newTicket, ...tickets]);
    setIsModalOpen(false);
    setFormData({ customer: '', category: 'Warranty', issue: '' });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-7xl mx-auto relative">
      
      {/* Header */}
      <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Wrench className="text-blue-600" /> QC & Service Bench
          </h2>
          <p className="text-sm text-slate-500">Manage repairs, vendor loops, and standby swaps</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition text-sm font-medium flex items-center gap-2"
        >
          <Plus size={16} /> Log New Ticket
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-white">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Ticket ID</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Customer</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Category</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Bench Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tickets.map((tkt) => (
              <tr key={tkt.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-bold text-slate-900">{tkt.id}</td>
                <td className="px-6 py-4 text-sm text-slate-600 font-medium">{tkt.customer}</td>
                <td className="px-6 py-4 text-sm text-slate-500">{tkt.category}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                    tkt.status === 'Passed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                    tkt.status === 'Pending QC' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                    'bg-purple-50 text-purple-700 border-purple-200'
                  }`}>
                    {tkt.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-xs font-bold bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-sm flex items-center gap-2">
                    <Search size={14}/> Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* LOG NEW TICKET MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <ShieldAlert size={18} className="text-blue-600"/> Open Service Ticket
              </h3>
              <button onClick={() => setIsModalOpen(false)}><X size={20}/></button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Customer Name</label>
                <input 
                  type="text" required placeholder="e.g., Apollo Hospitals"
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-sm"
                  value={formData.customer}
                  onChange={(e) => setFormData({...formData, customer: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Service Category</label>
                <select 
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-sm"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  <option value="Warranty">Warranty (Free)</option>
                  <option value="AMC">AMC Contract</option>
                  <option value="Carry-In">Paid Repair (Out of Warranty)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Fault Description</label>
                <textarea 
                  rows="3" placeholder="Describe the UPS issue..."
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-sm"
                  value={formData.issue}
                  onChange={(e) => setFormData({...formData, issue: e.target.value})}
                ></textarea>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-slate-600 font-medium">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 shadow-lg">
                  Register Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}