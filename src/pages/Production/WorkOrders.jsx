import React, { useState } from 'react';
import { Play, CheckCircle, Clock, Plus, X, Edit3 } from 'lucide-react';

export default function WorkOrders() {
  const [workOrders, setWorkOrders] = useState([
    { id: 'WO-2026-089', orderId: 'PO-ELCOT-001', supervisor: 'Tech Lead Ravi', target: 500, produced: 450, status: 'WIP' },
    { id: 'WO-2026-090', orderId: 'PO-RETAIL-44', supervisor: 'Arun Kumar', target: 50, produced: 50, status: 'Completed' },
    { id: 'WO-2026-091', orderId: 'PO-HOSP-102', supervisor: 'Tech Lead Ravi', target: 120, produced: 0, status: 'Planned' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false); // Modal for updating production
  const [selectedWO, setSelectedWO] = useState(null);
  const [addQty, setAddQty] = useState('');

  const [formData, setFormData] = useState({ orderId: '', supervisor: '', target: '', status: 'Planned' });

  // SAVE NEW WORK ORDER
  const handleSave = (e) => {
    e.preventDefault();
    const newWO = {
      id: `WO-2026-0${92 + workOrders.length}`,
      orderId: formData.orderId,
      supervisor: formData.supervisor,
      target: parseInt(formData.target) || 0,
      produced: 0,
      status: formData.status
    };
    setWorkOrders([newWO, ...workOrders]);
    setIsModalOpen(false);
    setFormData({ orderId: '', supervisor: '', target: '', status: 'Planned' });
  };

  // UPDATE PRODUCTION LOG LOGIC
  const handleUpdateLog = (e) => {
    e.preventDefault();
    const updatedOrders = workOrders.map(wo => {
      if (wo.id === selectedWO.id) {
        const newTotal = wo.produced + (parseInt(addQty) || 0);
        return { 
          ...wo, 
          produced: newTotal > wo.target ? wo.target : newTotal, // Don't exceed target
          status: newTotal >= wo.target ? 'Completed' : 'WIP'     // Auto-complete if target met
        };
      }
      return wo;
    });
    setWorkOrders(updatedOrders);
    setIsLogModalOpen(false);
    setAddQty('');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-7xl mx-auto relative">
      <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Production Assembly Floor</h2>
          <p className="text-sm text-slate-500">Manage active work orders and production yield</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition text-sm font-medium flex items-center gap-2">
          <Plus size={16} /> Create Work Order
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-white">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Work Order ID</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Supervisor</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Progress (Yield)</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {workOrders.map((wo) => {
              const progressPercent = Math.round((wo.produced / wo.target) * 100);
              return (
                <tr key={wo.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900">{wo.id} <br/><span className="text-xs font-normal text-slate-400">{wo.orderId}</span></td>
                  <td className="px-6 py-4 text-sm text-slate-600">{wo.supervisor}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-full bg-slate-200 rounded-full h-2.5 max-w-[100px]">
                        <div className={`h-2.5 rounded-full ${progressPercent === 100 ? 'bg-emerald-500' : 'bg-blue-500'}`} style={{ width: `${progressPercent}%` }}></div>
                      </div>
                      <span className="text-xs font-medium text-slate-600">{wo.produced}/{wo.target}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {wo.status === 'Completed' ? <span className="text-emerald-600 flex items-center gap-1 text-xs font-bold bg-emerald-50 px-2 py-1 rounded"><CheckCircle size={14}/> DONE</span> : <span className="text-blue-600 flex items-center gap-1 text-xs font-bold bg-blue-50 px-2 py-1 rounded"><Play size={14}/> {wo.status}</span>}
                  </td>
                  <td className="px-6 py-4">
                    {/* CHANGED: Made the button blue and added white text to fix the "Black block" look */}
                    <button 
                      onClick={() => { setSelectedWO(wo); setIsLogModalOpen(true); }}
                      className="text-xs font-bold bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 shadow-sm"
                    >
                      <Edit3 size={14} /> Update Log
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* CREATE MODAL (Previous Step) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
           {/* ... (Keep your existing Create Modal code here) ... */}
           <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
              <h3 className="font-bold mb-4">Create New Order</h3>
              <form onSubmit={handleSave} className="space-y-4">
                <input type="text" placeholder="PO Number" required className="w-full border p-2 rounded" onChange={(e) => setFormData({...formData, orderId: e.target.value})} />
                <input type="text" placeholder="Supervisor" required className="w-full border p-2 rounded" onChange={(e) => setFormData({...formData, supervisor: e.target.value})} />
                <input type="number" placeholder="Target Qty" required className="w-full border p-2 rounded" onChange={(e) => setFormData({...formData, target: e.target.value})} />
                <div className="flex justify-end gap-2"><button type="button" onClick={() => setIsModalOpen(false)}>Cancel</button><button type="submit" className="bg-slate-900 text-white px-4 py-2 rounded">Launch</button></div>
              </form>
           </div>
        </div>
      )}

      {/* UPDATE LOG MODAL (New Interactive Feature) */}
      {isLogModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden">
            <div className="p-4 border-b bg-slate-50 font-bold text-slate-800 flex justify-between">
              Update Production: {selectedWO?.id}
              <button onClick={() => setIsLogModalOpen(false)}><X size={18}/></button>
            </div>
            <form onSubmit={handleUpdateLog} className="p-6 space-y-4">
              <p className="text-sm text-slate-500">How many units were completed in this shift?</p>
              <input 
                type="number" 
                required 
                autoFocus
                placeholder="Enter Quantity"
                className="w-full border-2 border-blue-100 rounded-lg p-3 text-lg font-bold text-center focus:border-blue-500 outline-none"
                value={addQty}
                onChange={(e) => setAddQty(e.target.value)}
              />
              <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-lg">
                Add to Yield
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}