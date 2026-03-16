import React, { useState, useEffect } from 'react';
import { Search, Plus, X } from 'lucide-react';
import { supabase } from '../../supabaseClient'; // 🌉 YOUR DATABASE BRIDGE!

export default function InventoryMaster() {
  // 1. Start with an empty list (no more hardcoded fake data!)
  const [inventory, setInventory] = useState([]);
  
  const [searchTerm, setSearchTerm] = useState(''); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ id: '', alias: '', type: 'RM', stock: '', min_stock: '' });

  // 2. The Auto-Trigger: Fetch data the moment the page loads
  useEffect(() => {
    fetchInventory();
  }, []);

  // 3. READ: Grab data from PostgreSQL
  const fetchInventory = async () => {
    const { data, error } = await supabase
      .from('inventory_master')
      .select('*')
      .order('created_at', { ascending: false }); // Show newest items first

    if (error) {
      console.error("Error fetching DB:", error);
    } else {
      setInventory(data); // Inject the real database rows into React!
    }
  };

  // 4. WRITE: Save a new item directly to PostgreSQL
  const handleSave = async (e) => {
    e.preventDefault();
    
    const newItem = {
      id: formData.id.toUpperCase(),
      alias: formData.alias, 
      type: formData.type,
      stock: parseInt(formData.stock) || 0,
      min_stock: parseInt(formData.min_stock) || 0
    };

    // Insert the row into Supabase
    const { data, error } = await supabase
      .from('inventory_master')
      .insert([newItem])
      .select(); // Ask Supabase to return the saved row

    if (error) {
      alert("Database Error: " + error.message);
    } else if (data) {
      setInventory([data[0], ...inventory]); // Instantly show it on screen
      setIsModalOpen(false);
      setFormData({ id: '', alias: '', type: 'RM', stock: '', min_stock: '' });
    }
  };

  // Safe search logic
  const filteredInventory = inventory.filter(item => {
    const safeId = item.id || '';
    const safeAlias = item.alias || '';
    const searchLower = searchTerm.toLowerCase();
    return safeId.toLowerCase().includes(searchLower) || safeAlias.toLowerCase().includes(searchLower);
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-7xl mx-auto relative">
      <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Inventory Master (Live DB)</h2>
          <p className="text-sm text-slate-500">Central stock ledger connected to PostgreSQL</p>
        </div>
        <div className="flex space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search SKU or Alias..." 
              className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 w-full sm:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} 
            />
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition flex items-center gap-2 text-sm font-medium">
            <Plus size={18} /> Add SKU
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Item Details</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Total Physical</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Free Stock</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {filteredInventory.length > 0 ? (
              filteredInventory.map((item) => {
                // Safely calculate free stock (assuming 0 allocations for now)
                const prodAlloc = item.prodAlloc || 0;
                const servAlloc = item.servAlloc || 0;
                const freeStock = item.stock - prodAlloc - servAlloc;
                const isLow = freeStock <= item.min_stock;

                return (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-bold text-slate-900">{item.id}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{item.alias}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap"><span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs rounded font-medium">{item.type}</span></td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-600">{item.stock}</td>
                    <td className="px-6 py-4 whitespace-nowrap font-bold text-slate-800">{freeStock}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {isLow ? (
                        <span className="bg-red-50 text-red-700 text-xs px-2.5 py-1 rounded-full border border-red-200 font-medium">Low Stock</span>
                      ) : (
                        <span className="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-full border border-emerald-200 font-medium">Healthy</span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-10 text-center text-slate-400 italic">
                  {inventory.length === 0 ? "Loading from database..." : "No matching items found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">Add New Inventory SKU</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Item SKU Code</label>
                <input type="text" required className="w-full border border-slate-300 rounded-lg p-2 text-sm uppercase" value={formData.id} onChange={(e) => setFormData({...formData, id: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Friendly Name / Alias</label>
                <input type="text" required className="w-full border border-slate-300 rounded-lg p-2 text-sm" value={formData.alias} onChange={(e) => setFormData({...formData, alias: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Item Type</label>
                <select className="w-full border border-slate-300 rounded-lg p-2 text-sm" value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}>
                  <option value="RM">Raw Material (RM)</option>
                  <option value="FG">Finished Good (FG)</option>
                  <option value="Spare">Service Spare</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Initial Stock</label>
                  <input type="number" required min="0" className="w-full border border-slate-300 rounded-lg p-2 text-sm" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Low Limit Alert</label>
                  <input type="number" required min="0" className="w-full border border-slate-300 rounded-lg p-2 text-sm" value={formData.min_stock} onChange={(e) => setFormData({...formData, min_stock: e.target.value})} />
                </div>
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg">Save to DB</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}