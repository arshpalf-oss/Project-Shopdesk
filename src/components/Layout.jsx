import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { store } from '../store.jsx';
import { Layout as LayoutIcon, ShoppingCart, Box, Users, DollarSign, Settings as SettingsIcon, Search } from 'lucide-react';
import { play } from '../sound.js';

export default function Layout() {
  const location = useLocation();
  const [collapsed, setCollapsed] = React.useState(store.state.collapsed);
  const [paletteOpen, setPaletteOpen] = React.useState(false);

  React.useEffect(() => {
    const unsub = store.subscribe((state) => setCollapsed(state.collapsed));
    return unsub;
  }, []);

  const toggleCollapse = () => {
    const next = !collapsed;
    store.setState({ collapsed: next }, true);
    localStorage.setItem('shopdesk-collapsed', next);
    play('tab', store.state.volume);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg)' }}>
      <div className="aurora-field" />
      <div className="grid-overlay" />
      <div className="grain" />

      {/* Sidebar */}
      <aside style={{ 
        width: collapsed ? '78px' : '260px', 
        background: 'var(--panel-solid)', 
        borderRight: '1px solid var(--line)',
        transition: 'width 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <svg viewBox="0 0 64 64" width="32" height="32"><rect x="0" y="0" width="64" height="64" rx="15" fill="#0e1424" /><path d="M24 16 L24 48 L40 48 L40 32 L32 32 L32 16 Z" fill="url(#logoGrad)" opacity="0.8" /><circle cx="30" cy="24" r="2" fill="#b7f04f" /><circle cx="34" cy="24" r="2" fill="#b7f04f" /></svg>
          {!collapsed && <span style={{ fontWeight: 600, fontFamily: 'Space Grotesk, sans-serif', color: 'var(--lime)' }}>shopdesk</span>}
        </div>
        
        <nav style={{ flex: 1, padding: '1rem' }}>
          {[
            { path: '/', label: 'Sell', icon: ShoppingCart, section: 'Sell' },
            { path: '/products', label: 'Stock', icon: Box, section: 'Stock' },
            { path: '/customers', label: 'People', icon: Users, section: 'People' },
            { path: '/expenses', label: 'Money', icon: DollarSign, section: 'Money' },
            { path: '/settings', label: 'Manage', icon: SettingsIcon, section: 'Manage' }
          ].map((item) => (
            <NavLink key={item.path} to={item.path} style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.75rem',
              borderRadius: 'var(--radius-sm)',
              background: isActive ? 'var(--panel)' : 'transparent',
              color: isActive ? 'var(--lime)' : 'var(--text)',
              marginBottom: '0.5rem',
              textDecoration: 'none',
              position: 'relative'
            })}>
              {isActive && !collapsed && (
                <motion.div
                  layoutId="nav-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'var(--grad-brand)',
                    borderRadius: 'var(--radius-sm)',
                    opacity: 0.2,
                    zIndex: 0
                  }}
                />
              )}
              <item.icon size={20} />
              {!collapsed && <span style={{ fontWeight: 500 }}>{item.label}</span>}
            </NavLink>
          ))}
        </nav>
        
        <button onClick={toggleCollapse} style={{
          background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', padding: '1rem', textAlign: 'left'
        }}>
          {collapsed ? '→' : '← Collapse'}
        </button>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Topbar */}
        <header style={{
          height: '64px',
          background: 'var(--panel-solid)',
          borderBottom: '1px solid var(--line)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 1.5rem',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button onClick={toggleCollapse} style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </button>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                placeholder="⌘K Search..." 
                style={{ background: 'var(--panel)', border: '1px solid var(--line)', color: 'var(--text)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', width: '240px' }}
                onFocus={() => { setPaletteOpen(true); play('open', store.state.volume); }}
              />
              <kbd style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', background: 'var(--panel-solid)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--muted)' }}>⌘K</kbd>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--muted)' }}>12:00 PM</span>
            <button style={{
              background: 'linear-gradient(135deg, var(--lime), var(--teal))',
              color: '#000',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              padding: '0.5rem 1rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}>
              New Sale
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="content" style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 14, blur: 6 }}
              animate={{ opacity: 1, y: 0, blur: 0 }}
              exit={{ opacity: 0, y: -8, blur: 4 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              style={{ height: '100%' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Command Palette */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000,
              display: 'flex', justifyContent: 'center', alignItems: 'center'
            }}
            onClick={() => { setPaletteOpen(false); play('close', store.state.volume); }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              style={{
                background: 'var(--panel-solid)',
                width: '600px',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow)',
                padding: '1rem',
                border: '1px solid var(--line)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <input 
                autoFocus
                type="text" 
                placeholder="Search products, customers, invoices..." 
                style={{ width: '100%', background: 'var(--panel)', border: '1px solid var(--line)', color: 'var(--text)', padding: '1rem', borderRadius: 'var(--radius-sm)', boxSizing: 'border-box', marginBottom: '1rem' }}
              />
              <div style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>
                No results yet. Start typing...
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
