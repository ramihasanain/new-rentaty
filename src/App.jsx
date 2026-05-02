import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import PricingPage from './pages/PricingPage';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardOverview from './pages/dashboard/DashboardOverview';
import ItemsPage from './pages/dashboard/ItemsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        
        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="items" element={<ItemsPage />} />
          {/* Placeholder routes for other sidebar links */}
          <Route path="bookings" element={<div className="p-4">صفحة الحجوزات قيد الإنشاء</div>} />
          <Route path="clients" element={<div className="p-4">صفحة العملاء قيد الإنشاء</div>} />
          <Route path="invoices" element={<div className="p-4">صفحة الفواتير قيد الإنشاء</div>} />
          <Route path="settings" element={<div className="p-4">صفحة الإعدادات قيد الإنشاء</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
