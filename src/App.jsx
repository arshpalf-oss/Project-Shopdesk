import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { store } from './store.jsx';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Billing from './pages/Billing.jsx';
import Invoices from './pages/Invoices.jsx';
import Products from './pages/Products.jsx';
import Purchases from './pages/Purchases.jsx';
import Customers from './pages/Customers.jsx';
import Suppliers from './pages/Suppliers.jsx';
import Expenses from './pages/Expenses.jsx';
import Reports from './pages/Reports.jsx';
import Settings from './pages/Settings.jsx';
import PrintInvoice from './pages/PrintInvoice.jsx';

function RequireAuth({ children }) {
  const [user, setUser] = React.useState(store.state.user);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const unsubscribe = store.subscribe((state) => {
      setUser(state.user);
      setLoading(false);
    });
    
    // Initial load check (mocked for now)
    fetch('/api/auth/me')
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.user) store.setState({ user: data.user });
        else store.setState({ user: null });
      })
      .catch(() => store.setState({ user: null }))
      .finally(() => setLoading(false));

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--bg)' }}>
        <div style={{ animation: 'logoPulse 2.2s infinite', fontSize: '4rem' }}>
          <svg viewBox="0 0 64 64" width="64" height="64"><rect x="0" y="0" width="64" height="64" rx="15" fill="#0e1424" /><path d="M24 16 L24 48 L40 48 L40 32 L32 32 L32 16 Z" fill="url(#logoGrad)" opacity="0.8" /><circle cx="30" cy="24" r="2" fill="#b7f04f" /><circle cx="34" cy="24" r="2" fill="#b7f04f" /></svg>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<RequireAuth><Layout /></RequireAuth>}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="billing" element={<Billing />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="products" element={<Products />} />
          <Route path="purchases" element={<Purchases />} />
          <Route path="customers" element={<Customers />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="invoice/:id/print" element={<PrintInvoice />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
