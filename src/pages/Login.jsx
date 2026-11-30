import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Lock, Building2, User, Eye, EyeOff } from 'lucide-react';
import { Button, Input, Kbd } from '../components/ui.jsx';
import { store } from '../store.jsx';
import { play } from '../sound.js';

export default function Login() {
  const [mode, setMode] = React.useState('login'); // login or signup
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [businessName, setBusinessName] = React.useState('');
  const [userName, setUserName] = React.useState('');
  const [showPass, setShowPass] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    play('tab', store.state.volume);

    try {
      const res = await fetch(mode === 'login' ? '/api/auth/login' : '/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mode === 'login' ? { email, password } : { businessName, name: userName, email, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        play('success', store.state.volume);
        store.setState({ user: data.user });
        window.location.href = '/';
      } else {
        setError(data.error || 'Login failed');
        play('error', store.state.volume);
      }
    } catch (err) {
      setError('Connection error');
      play('error', store.state.volume);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-shell" style={{
      display: 'flex',
      height: '100vh',
      background: 'var(--bg)',
      color: 'var(--text)',
      overflow: 'hidden'
    }}>
      {/* Hero */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, #0e1424 0%, #060a14 100%)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <div className="aurora-field" />
        <svg viewBox="0 0 64 64" width="64" height="64" style={{ animation: 'logoPulse 2.2s infinite' }}>
          <rect x="0" y="0" width="64" height="64" rx="15" fill="#0e1424" />
          <path d="M24 16 L24 48 L40 48 L40 32 L32 32 L32 16 Z" fill="url(#logoGrad)" opacity="0.8" />
          <circle cx="30" cy="24" r="2" fill="#b7f04f" />
          <circle cx="34" cy="24" r="2" fill="#b7f04f" />
        </svg>
        
        <motion.h1 
          key="headline"
          initial={{ opacity: 0, y: 20, blur: 10 }}
          animate={{ opacity: 1, y: 0, blur: 0 }}
          style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '2.5rem', marginTop: '2rem', marginBottom: '0.5rem' }}
        >
          Billing & stock for <span style={{ color: 'var(--lime)' }}>/ [rotating word] /</span> without the chaos.
        </motion.h1>
        
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          Cloud your counter anywhere. Live stock & udhaar khata. 100% GST-ready invoices.
        </p>
        
        {/* Floating cards mock */}
        <div style={{ position: 'absolute', bottom: '10%', right: '10%', animation: 'float 4s infinite ease-in-out' }}>
          <div style={{ background: '#fff', color: '#000', padding: '1rem', borderRadius: 'var(--radius)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)', width: '200px' }}>
            <div style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', borderBottom: '1px dashed #ccc', marginBottom: '0.5rem' }}>GST BILL · INV-1042</div>
            <div style={{ fontSize: '0.875rem' }}>Item A × 1</div>
            <div style={{ fontSize: '1.5rem', fontFamily: 'Space Grotesk, sans-serif', color: 'var(--lime)', fontWeight: 600, marginTop: '0.5rem' }}>₹681.65</div>
          </div>
        </div>
      </div>

      {/* Panel */}
      <div style={{
        width: '400px',
        background: 'var(--panel-solid)',
        borderLeft: '1px solid var(--line)',
        display: 'flex',
        flexDirection: 'column',
        padding: '2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
          <ShieldCheck size={16} /> {mode === 'login' ? 'Secure sign in' : 'Create your workspace'}
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--line)', paddingBottom: '1rem' }}>
          <button 
            onClick={() => { setMode('login'); play('tab', store.state.volume); }}
            style={{ background: 'none', border: 'none', color: mode === 'login' ? 'var(--lime)' : 'var(--muted)', cursor: 'pointer', fontWeight: 600 }}
          >Sign in</button>
          <button 
            onClick={() => { setMode('signup'); play('tab', store.state.volume); }}
            style={{ background: 'none', border: 'none', color: mode === 'signup' ? 'var(--lime)' : 'var(--muted)', cursor: 'pointer', fontWeight: 600 }}
          >Create workspace</button>
        </div>

        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.75rem', marginBottom: '0.5rem' }}>
          {mode === 'login' ? 'Welcome back, shopkeeper.' : 'Your shop, ready in a minute.'}
        </h1>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem', fontSize: '0.95rem' }}>
          {mode === 'login' ? 'Unlock your counter to continue.' : 'One step to start billing & stock.'}
        </p>

        {error && (
          <div style={{ background: 'var(--rose)22', border: '1px solid var(--rose)', color: 'var(--rose)', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', animation: 'shake 0.5s' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {mode === 'signup' && (
            <>
              <Input 
                placeholder="Business name" 
                value={businessName} 
                onChange={e => setBusinessName(e.target.value)}
                icon={<Building2 size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />}
              />
              <Input 
                placeholder="Your name" 
                value={userName} 
                onChange={e => setUserName(e.target.value)}
                icon={<User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />}
              />
            </>
          )}
          
          <Input 
            type="email"
            placeholder="Email address" 
            value={email} 
            onChange={e => setEmail(e.target.value)}
            icon={<Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />}
          />
          
          <div style={{ position: 'relative' }}>
            <Input 
              type={showPass ? 'text' : 'password'}
              placeholder="Password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              icon={<Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />}
            />
            <button 
              type="button"
              onClick={() => { setShowPass(!showPass); play('tab', store.state.volume); }}
              style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}
            >
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <Button primary type="submit" disabled={loading}>
            {loading ? 'Processing...' : (mode === 'login' ? 'Unlock my counter' : 'Open my workspace')}
            {loading && <span style={{ marginLeft: '0.5rem', animation: 'spin 1s linear infinite' }}>↻</span>}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft: '0.5rem' }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </Button>
        </form>

        <footer style={{ marginTop: 'auto', color: 'var(--muted)', fontSize: '0.75rem', textAlign: 'center', lineHeight: '1.6' }}>
          GST invoices · Live stock · UPI QR on every bill · JSON backup<br/>
          shopdesk v3.1 · cloud edition — your counter, on every device
        </footer>
      </div>
    </div>
  );
}
