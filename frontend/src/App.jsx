import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MobileNav from './components/MobileNav';
import Onboarding from './pages/Onboarding';
import Login from './pages/Login';
import OTP from './pages/OTP';
import Home from './pages/Home';
import Transactions from './pages/Transactions';
import TransactionDetail from './pages/TransactionDetail';
import AddExpense from './pages/AddExpense';
import AddIncome from './pages/AddIncome';
import OCRScanner from './pages/OCRScanner';
import Budgets from './pages/Budgets';
import Goals from './pages/Goals';
import Analytics from './pages/Analytics';
import AICoach from './pages/AICoach';
import EPFO from './pages/EPFO';
import RationCard from './pages/RationCard';
import FamilyDashboard from './pages/FamilyDashboard';
import BusinessMode from './pages/BusinessMode';
import InvoiceGenerator from './pages/InvoiceGenerator';
import Settings from './pages/Settings';
import Wallets from './pages/Wallets';
import Security from './pages/Security';
import DataBackup from './pages/DataBackup';
import FraudProtection from './pages/FraudProtection';
import Dashboard from './pages/Dashboard';
import Investments from './pages/Investments';
import Admin from './pages/Admin';

function RequireAuth({children}) {
  const logged = localStorage.getItem('nityalxmi_logged_in') === 'true';
  return logged ? children : <Navigate to="/login" />;
}

export default function App(){
  return (
    <div className="min-h-screen">
      <div className="md:flex">
        <Sidebar />
        <div className="flex-1 md:min-h-screen">
          <Routes>
            <Route path="/" element={<RequireAuth><Home/></RequireAuth>} />
            <Route path="/onboarding" element={<Onboarding/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/otp" element={<OTP/>} />
            <Route path="/transactions" element={<RequireAuth><Transactions/></RequireAuth>} />
            <Route path="/transactions/:id" element={<RequireAuth><TransactionDetail/></RequireAuth>} />
            <Route path="/add" element={<RequireAuth><AddExpense/></RequireAuth>} />
            <Route path="/add-income" element={<RequireAuth><AddIncome/></RequireAuth>} />
            <Route path="/ocr" element={<RequireAuth><OCRScanner/></RequireAuth>} />
            <Route path="/budgets" element={<RequireAuth><Budgets/></RequireAuth>} />
            <Route path="/goals" element={<RequireAuth><Goals/></RequireAuth>} />
            <Route path="/analytics" element={<RequireAuth><Analytics/></RequireAuth>} />
            <Route path="/ai" element={<RequireAuth><AICoach/></RequireAuth>} />
            <Route path="/epfo" element={<RequireAuth><EPFO/></RequireAuth>} />
            <Route path="/ration" element={<RequireAuth><RationCard/></RequireAuth>} />
            <Route path="/family" element={<RequireAuth><FamilyDashboard/></RequireAuth>} />
            <Route path="/business" element={<RequireAuth><BusinessMode/></RequireAuth>} />
            <Route path="/invoice" element={<RequireAuth><InvoiceGenerator/></RequireAuth>} />
            <Route path="/settings" element={<RequireAuth><Settings/></RequireAuth>} />
            <Route path="/wallets" element={<RequireAuth><Wallets/></RequireAuth>} />
            <Route path="/security" element={<RequireAuth><Security/></RequireAuth>} />
            <Route path="/backup" element={<RequireAuth><DataBackup/></RequireAuth>} />
            <Route path="/fraud" element={<RequireAuth><FraudProtection/></RequireAuth>} />
            <Route path="/dashboard" element={<RequireAuth><Dashboard/></RequireAuth>} />
            <Route path="/investments" element={<RequireAuth><Investments/></RequireAuth>} />
            <Route path="/admin" element={<RequireAuth><Admin/></RequireAuth>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
      <MobileNav/>
    </div>
  );
}
