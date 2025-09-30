import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './pages/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import { useEffect, useState } from 'react';
import VendorList from './pages/master/VendorList';
import AssetCategories from './pages/master/AssetCategories';
import ExpenseCategories from './pages/master/ExpenseCategories';
import BankAccounts from './pages/master/BankAccounts';
import AssetPurchase from './pages/data/AssetPurchase';
import VoucherManagement from './pages/data/VoucherManagement';
import PaymentProcessing from './pages/data/PaymentProcessing';
import PPNManagement from './pages/data/PPNManagement';
import AssetReport from './pages/report/AssetReport';
import VoucherReport from './pages/report/VoucherReport';
import PaymentReport from './pages/report/PaymentReport';
import PPNReport from './pages/report/PPNReport';
import SettingsPage from './pages/SettingsPage'; // Import SettingsPage

// Mock authentication check
const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  return { isAuthenticated, setIsAuthenticated };
};

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, setIsAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated && location.pathname !== '/login') {
      navigate('/login');
    } else if (isAuthenticated && location.pathname === '/login') {
      navigate('/');
    }
  }, [isAuthenticated, navigate, location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<LoginPage setIsAuthenticated={setIsAuthenticated} />} />
        {isAuthenticated && (
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
            {/* Master Routes */}
            <Route path="master/vendors" element={<VendorList />} />
            <Route path="master/asset-categories" element={<AssetCategories />} />
            <Route path="master/expense-categories" element={<ExpenseCategories />} />
            <Route path="master/bank-accounts" element={<BankAccounts />} />
            {/* Data Routes */}
            <Route path="data/asset-purchase" element={<AssetPurchase />} />
            <Route path="data/voucher" element={<VoucherManagement />} />
            <Route path="data/payment" element={<PaymentProcessing />} />
            <Route path="data/ppn" element={<PPNManagement />} />
            {/* Report Routes */}
            <Route path="report/asset" element={<AssetReport />} />
            <Route path="report/voucher" element={<VoucherReport />} />
            <Route path="report/payment" element={<PaymentReport />} />
            <Route path="report/ppn" element={<PPNReport />} />
            {/* Account Pages */}
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        )}
      </Routes>
    </AnimatePresence>
  );
}

export default App;
