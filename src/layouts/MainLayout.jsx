import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Database, Truck, Factory, Wrench, FileText } from 'lucide-react';

export default function MainLayout() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard, zone: 'Zone 5' },
    { path: '/masters/inventory', label: 'Inventory Master', icon: Database, zone: 'Zone 1' },
    { path: '/gates/inward', label: 'Inward Gate', icon: Truck, zone: 'Zone 2' },
    { path: '/production/work-orders', label: 'Production', icon: Factory, zone: 'Zone 3' },
    { path: '/service/tickets', label: 'Service & QC', icon: Wrench, zone: 'Zone 4' },
    { path: '/ledger', label: 'Master Ledger', icon: FileText, zone: 'Zone 6' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl">
        <div className="p-5 border-b border-slate-800">
          <h1 className="text-2xl font-bold text-blue-400 tracking-tight">JRC ERP</h1>
          <p className="text-xs text-slate-400 mt-1">System Gateway</p>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 py-3 px-4 rounded-lg transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <div>
                  <div className="font-medium">{item.label}</div>
                  <div className={`text-[10px] ${isActive ? 'text-blue-200' : 'text-slate-500'}`}>{item.zone}</div>
                </div>
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white shadow-sm border-b flex items-center px-8 justify-between z-10">
          <h2 className="text-xl font-semibold text-slate-800">
            {navItems.find(i => i.path === location.pathname)?.label || 'JRC ERP'}
          </h2>
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold border border-blue-200">
            AD
          </div>
        </header>
        <div className="flex-1 overflow-auto p-8">
          <Outlet /> 
        </div>
      </main>
    </div>
  );
}