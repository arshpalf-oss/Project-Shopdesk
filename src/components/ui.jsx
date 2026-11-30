import React from 'react';
import { motion } from 'framer-motion';

// Shared UI components
export const Card = ({ children, className = '' }) => (
  <div className={`card ${className}`}>{children}</div>
);

export const Button = ({ children, primary, onClick, className = '' }) => (
  <button 
    className={`btn ${primary ? 'btn-primary' : ''} ${className}`}
    onClick={onClick}
    onPointerDown={(e) => {
      if (primary) {
        const span = document.createElement('span');
        span.className = 'ripple';
        span.style.position = 'absolute';
        span.style.borderRadius = '50%';
        span.style.background = 'rgba(255,255,255,0.85)';
        span.style.opacity = '0';
        span.style.transform = 'scale(0.35)';
        e.currentTarget.appendChild(span);
        
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        span.style.left = `${x}px`;
        span.style.top = `${y}px`;
        
        setTimeout(() => {
          span.style.transition = 'opacity 0.65s, transform 0.65s';
          span.style.opacity = '0';
          span.style.transform = 'scale(2.4)';
          setTimeout(() => span.remove(), 650);
        }, 0);
      }
    }}
  >
    {children}
  </button>
);

export const Input = ({ ...props }) => (
  <input className="input" {...props} />
);

export const Kbd = ({ children }) => (
  <span className="kbd" style={{ background: 'var(--panel-solid)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace' }}>
    {children}
  </span>
);

export const Pill = ({ children, status }) => {
  const colors = {
    paid: 'var(--lime)',
    partial: 'var(--amber)',
    unpaid: 'var(--rose)'
  };
  return (
    <span style={{
      background: `${colors[status]}22`,
      color: colors[status],
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      fontWeight: 600,
      border: `1px solid ${colors[status]}44`
    }}>
      {children}
    </span>
  );
};

// Command Palette component
export function CommandPalette({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        style={{ background: 'var(--panel-solid)', width: '600px', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', padding: '1rem', border: '1px solid var(--line)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <input autoFocus type="text" placeholder="Search..." style={{ width: '100%', background: 'var(--panel)', border: '1px solid var(--line)', color: 'var(--text)', padding: '1rem', borderRadius: 'var(--radius-sm)', boxSizing: 'border-box', marginBottom: '1rem' }} />
      </motion.div>
    </motion.div>
  );
}
