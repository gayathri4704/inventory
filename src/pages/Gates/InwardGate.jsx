import React, { useState } from 'react';
import { Truck, PackageSearch, Plus, X } from 'lucide-react';

export default function InwardGate() {
  // 1. The Database State (Your current rows)
  const [inwardLogs, setInwardLogs] = useState([
    { id: 'INW-26-001', ref: 'PO-ELCOT-001', source: 'Raw Material', vendor: 'ABC Electronics', items: 450, status: 'Received' },
    { id: 'INW-26-002', ref: 'TKT-2026-003', source: 'Broken UPS', vendor: 'Customer (Hospital Corp)', items: 1, status: 'Pending QC' },
  ]);

  // 2. The Form State (Controls if the pop-up is open, and what is typed inside it)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ ref: '', source: 'Raw Material', vendor: '', items: '' });

  // 3. The Function to Save the Data
  const handleSave = (e) => {
    e.preventDefault(); // Prevents the page from reloading
    
    const newEntry = {
      id: `INW-26-00${inwardLogs.length + 1}`, // Auto-generates a new ID
      ref: formData.ref,
      source: formData.source,
      vendor: formData.vendor,
      items: formData.items,
      status: 'Received'
    };

    // Add the new entry to the top of our table
    setInwardLogs([newEntry, ...inwardLogs]);
    
    // Close the modal and reset the form
    setIsModalOpen(false);
    setFormData({ ref: '', source: 'Raw Material', vendor: '', items: '' });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-7xl mx-auto relative">
      
      {/* Header Section */}
      <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Truck className="text-blue-600" /> Inward Gate Log
          </h2>
          <p className="text-sm text-slate-500">Universal arrival tracking for RM and Service Returns</p>
        </div>
        
        {/* This button changes 'isModalOpen' to true! */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium flex items-center gap-2"
        >
          <Plus size={16} /> New Entry
        </button>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-white">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Inward ID</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Reference (PO/Ticket)</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Source Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Vendor/Customer</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Qty</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {inwardLogs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap font-bold text-slate-900">{log.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-medium">{log.ref}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2.5 py-1 rounded text-xs font-medium border ${log.source === 'Raw Material' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                    {log.source}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{log.vendor}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">{log.items}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-700">{log.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL POP-UP (Only visible if isModalOpen is true) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">Log Arriving Goods</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Source Type</label>
                <select 
                  className="w-full border border-slate-300 rounded-lg p-2 text-sm"
                  value={formData.source}
                  onChange={(e) => setFormData({...formData, source: e.target.value})}
                >
                  <option value="Raw Material">Raw Material (from Vendor)</option>
                  <option value="Broken UPS">Broken UPS (from Customer)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Reference PO / Ticket ID</label>
                <input 
                  type="text" required
                  placeholder="e.g., PO-1024 or TKT-899"
                  className="w-full border border-slate-300 rounded-lg p-2 text-sm"
                  value={formData.ref}
                  onChange={(e) => setFormData({...formData, ref: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Vendor / Customer Name</label>
                <input 
                  type="text" required
                  className="w-full border border-slate-300 rounded-lg p-2 text-sm"
                  value={formData.vendor}
                  onChange={(e) => setFormData({...formData, vendor: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Quantity (Boxes/Units)</label>
                <input 
                  type="number" required min="1"
                  className="w-full border border-slate-300 rounded-lg p-2 text-sm"
                  value={formData.items}
                  onChange={(e) => setFormData({...formData, items: e.target.value})}
                />
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg">
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}