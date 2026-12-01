import { useState } from 'react';

export default function Faq({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="card" style={{ padding: '8px 18px 6px' }}>
      {items.map((f, i) => (
        <div key={i} style={{ borderTop: i === 0 ? 'none' : '1px solid var(--line-1)' }}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} style={{ display: 'flex', alignItems: 'center', gap: 6, width: '100%', border: 0, background: 'transparent', cursor: 'pointer', fontWeight: 600, padding: '10px 0', fontSize: 14, fontFamily: 'inherit', color: 'var(--tx1)', textAlign: 'left' }}>
            <span style={{ flex: 1 }}>{f.q}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ color: 'var(--tx3)', transition: 'transform .15s', transform: open === i ? 'rotate(180deg)' : 'none', flex: 'none' }}><path d="m6 9 6 6 6-6" /></svg>
          </button>
          {open === i && <p className="reveal" style={{ margin: '0 0 12px', color: 'var(--tx2)', fontSize: 13, lineHeight: 1.7 }}>{f.a}</p>}
        </div>
      ))}
    </div>
  );
}