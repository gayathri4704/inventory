import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

import Dashboard from './pages/Dashboard/Dashboard';
import InventoryMaster from './pages/Masters/InventoryMaster';
import VendorReports from './pages/Masters/VendorReports'; // <-- NEW IMPORT
import InwardGate from './pages/Gates/InwardGate';
import WorkOrders from './pages/Production/WorkOrders';
import ServiceTickets from './pages/Service/ServiceTickets';
import TransactionLedger from './pages/Ledger/TransactionLedger';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="masters/inventory" element={<InventoryMaster />} />
          <Route path="masters/vendors" element={<VendorReports />} /> {/* <-- NEW ROUTE */}
          <Route path="gates/inward" element={<InwardGate />} />
          <Route path="production/work-orders" element={<WorkOrders />} />
          <Route path="service/tickets" element={<ServiceTickets />} />
          <Route path="ledger" element={<TransactionLedger />} />
        </Route>
      </Routes>
    </Router>
  );
}