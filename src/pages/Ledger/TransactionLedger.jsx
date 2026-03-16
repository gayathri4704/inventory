import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, ArrowRightLeft, Plus, X, FileText } from 'lucide-react';

export default function TransactionLedger() {
  // 1. Database State
  const [transactions, setTransactions] = useState([
    { txnId: 'TXN-9901', time: '12-Mar-2026 10:15 AM', event: 'PRODUCTION', ref: 'WO-2026-089', item: 'RM-CBL-1.5M', impact: -50, location: 'Trichy Main (Row-A)' },
    { txnId: 'TXN-9902', time: '12-Mar-2026 10:30 AM', event: 'REPAIR', ref: 'TKT-2026-002', item: 'SP-FUSE-10A', impact: -1, location: 'Service Bench 1' },
    { txnId: 'TXN-9903', time: '12-Mar-2026 11:00 AM', event: 'TRANSFER', ref: 'TR-500', item: 'FG-UPS-5KVA', impact: 0, location: 'Trichy -> Chennai Godown' },
    { txnId: 'TXN-9904', time: '12-Mar-2026 11:45 AM', event: 'SALE', ref: 'SO-101', item: 'FG-UPS-5KVA', impact: -10, location: 'Dispatch Dock' },
  ]);

  // 2. Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    event: 'TRANSFER',
    item: '',
    impact: '',
    ref: '',
    location: ''
  });

  // 3. Save Function
  const handleSave = (e) => {
    e.preventDefault();
    
    // Create a timestamp for right now
    const now = new Date();
    const formattedTime = `${now.getDate()}-Mar-2026 ${now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`;

    const newTxn = {
      txnId: `TXN-990${transactions.length + 1}`,
      time: formattedTime,
      event: formData.event,
      ref: formData.ref,
      item: formData.item,
      impact: parseInt(formData.impact) || 0, // Convert to number
      location: formData.location
    };

    setTransactions([newTxn, ...transactions]);
    setIsModalOpen(false);
    setFormData({ event: 'TRANSFER', item: '', impact: '', ref: '', location: '' }); // Reset form
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-7xl mx-auto relative">
      
      {/* Header */}
      <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-900 text-white">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FileText className="text-blue-400" /> Universal Transaction Ledger
          </h2>
          <p className="text-sm text-slate-400 mt-1">Immutable audit trail of all inventory movements</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-500 transition text-sm font-medium flex items-center gap-2"
        >
          <Plus size={16} /> Add Manual Txn
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Timestamp</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Event Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Item SKU</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Stock Impact</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Reference No</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono text-sm">
            {transactions.map((txn) => (
              <tr key={txn.txnId} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-slate-600">{txn.time}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="font-bold text-slate-700">{txn.event}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-blue-600 font-semibold">{txn.item}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {txn.impact < 0 && <span className="text-red-600 flex items-center gap-1 font-bold"><ArrowDownRight size={14}/> {txn.impact}</span>}
                  {txn.impact > 0 && <span className="text-emerald-600 flex items-center gap-1 font-bold"><ArrowUpRight size={14}/> +{txn.impact}</span>}
                  {txn.impact === 0 && <span className="text-slate-500 flex items-center gap-1 font-bold"><ArrowRightLeft size={14}/> {txn.impact}</span>}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-slate-600">{txn.ref}</td>
                <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-sans text-xs">{txn.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL POP-UP */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">Log Manual Transaction</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Event Type</label>
                <select 
                  className="w-full border border-slate-300 rounded-lg p-2 text-sm"
                  value={formData.event}
                  onChange={(e) => setFormData({...formData, event: e.target.value})}
                >
                  <option value="TRANSFER">TRANSFER (Move Stock)</option>
                  <option value="ADJUSTMENT">ADJUSTMENT (Audit Correction)</option>
                  <option value="RETURN">RETURN (To Vendor)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Item SKU</label>
                <input 
                  type="text" required placeholder="e.g., FG-UPS-5KVA"
                  className="w-full border border-slate-300 rounded-lg p-2 text-sm"
                  value={formData.item}
                  onChange={(e) => setFormData({...formData, item: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Stock Impact</label>
                  <input 
                    type="number" required placeholder="-5 or +10"
                    className="w-full border border-slate-300 rounded-lg p-2 text-sm"
                    value={formData.impact}
                    onChange={(e) => setFormData({...formData, impact: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Reference No</label>
                  <input 
                    type="text" required placeholder="e.g., ADJ-001"
                    className="w-full border border-slate-300 rounded-lg p-2 text-sm"
                    value={formData.ref}
                    onChange={(e) => setFormData({...formData, ref: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Warehouse Location</label>
                <input 
                  type="text" required placeholder="e.g., Godown A"
                  className="w-full border border-slate-300 rounded-lg p-2 text-sm"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg">
                  Save Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}