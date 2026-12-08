import React, { useState } from 'react';

export function BeachfrontShop() {
const [selectedCategory, setSelectedCategory] = useState('all');

// Sovereign catalog: Books and Software Packages
// PayPal business checkout routed strictly to fluidmotion.tv@gmail.com
const catalog = [
// Books & Digital Editions
{ id: 1, type: 'book', title: 'Distinguished Thoughts', price: 27, desc: 'Dr. Agonine philosophical & architectural compendium.' },
{ id: 2, type: 'book', title: 'Angles and Daemons', price: 54, desc: 'Geometric harmonics and dimensional exploration.' },
{ id: 3, type: 'book', title: 'The Augmentum', price: 270, desc: 'Advanced media frameworks and temporal design.' },
{ id: 4, type: 'book', title: 'The Fluid Motion of the Future', price: 540, desc: 'Sovereign digital media and coastal broadcast theory.' },
{ id: 5, type: 'book', title: 'Dragon 9 Temporal Clock Handbook', price: 9, desc: '26 x 54-minute hour cycle and harmonic timekeeping guide.' },

// Software Packages & Tooling Editions
{ id: 6, type: 'software', title: 'FlowTouch 3D Spatial Viewer (Standard Edition)', price: 270, desc: 'Interactive Three.js WebGL spatial viewer and Sovereign Storefront build.' },
{ id: 7, type: 'software', title: 'Dragon 9 Autonomous Agent Roster & Pipeline Kit', price: 540, desc: 'AntiX Linux anti-systemd automation scripts and 27-agent configuration.' },
{ id: 8, type: 'software', title: 'Sovereign ISP & Holiday Deployment Bundle', price: 810, desc: 'Complete static deployment assets, CNAME configurations, and push scripts.' },
{ id: 9, type: 'software', title: 'Dragon 9 Enterprise Temporal Engine Suite', price: 5400, desc: 'Full sovereign temporal calculation engine, WebSocket server, and ledger node.' },
  { id: 10, type: 'book', title: 'West Coast Signal Primer', price: 3, desc: 'Foundational coastal broadcast notes and harmonic quickstart.' },
];

const filteredItems = selectedCategory === 'all' 
? catalog 
: catalog.filter(item => item.type === selectedCategory);

const handleCheckout = (item) => {
const paypalUrl = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=fluidmotion.tv@gmail.com&item_name=${encodeURIComponent(item.title)}&amount=${item.price}&currency_code=USD`;
window.open(paypalUrl, '_blank');
};

return (
<div style={{ padding: '2rem', background: '#0a0a0c', color: '#e0e0e0', minHeight: '100vh', fontFamily: 'sans-serif' }}>
  <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
    <h1 style={{ fontSize: '2.5rem', color: '#00ffcc', margin: '0 0 0.5rem 0' }}>Fluid Motion TV • Sovereign Storefront</h1>
    <p style={{ color: '#888', fontSize: '1.1rem' }}>West Coast, New Zealand (Tauranganui Beach) • Books & Software Packages</p>
    <p style={{ color: '#00ffcc', fontSize: '0.9rem', marginTop: '0.5rem' }}>Sovereign USD Tiers ($3 - $5,400)</p>
  </header>

  <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
    <button 
      onClick={() => setSelectedCategory('all')} 
      style={{ background: selectedCategory === 'all' ? '#00ffcc' : '#222', color: selectedCategory === 'all' ? '#000' : '#fff', border: '1px solid #00ffcc', padding: '0.5rem 1.5rem', cursor: 'pointer', borderRadius: '4px' }}>
      All Editions
    </button>
    <button 
      onClick={() => setSelectedCategory('book')} 
      style={{ background: selectedCategory === 'book' ? '#00ffcc' : '#222', color: selectedCategory === 'book' ? '#000' : '#fff', border: '1px solid #00ffcc', padding: '0.5rem 1.5rem', cursor: 'pointer', borderRadius: '4px' }}>
      Books & Editions
    </button>
    <button 
      onClick={() => setSelectedCategory('software')} 
      style={{ background: selectedCategory === 'software' ? '#00ffcc' : '#222', color: selectedCategory === 'software' ? '#000' : '#fff', border: '1px solid #00ffcc', padding: '0.5rem 1.5rem', cursor: 'pointer', borderRadius: '4px' }}>
      Software Packages
    </button>
  </div>

  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
    {filteredItems.map(item => (
      <div key={item.id} style={{ background: '#141418', border: '1px solid #2a2a35', borderRadius: '8px', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', background: item.type === 'book' ? '#004444' : '#442244', color: '#00ffcc', padding: '0.2rem 0.6rem', borderRadius: '4px', display: 'inline-block', marginBottom: '0.75rem' }}>
            {item.type}
          </span>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem', color: '#fff' }}>{item.title}</h3>
          <p style={{ color: '#aaa', fontSize: '0.95rem', lineHeight: '1.4', marginBottom: '1.5rem' }}>{item.desc}</p>
        </div>
        <div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00ffcc', marginBottom: '1rem' }}>${item.price} USD</div>
          <button 
            onClick={() => handleCheckout(item)}
            style={{ width: '100%', background: '#00ffcc', color: '#000', border: 'none', padding: '0.75rem', fontWeight: 'bold', borderRadius: '4px', cursor: 'pointer' }}>
            Acquire via PayPal
          </button>
        </div>
      </div>
    ))}
  </div>

  <footer style={{ textAlign: 'center', marginTop: '4rem', color: '#555', fontSize: '0.85rem' }}>
    Secure PayPal Checkout routed strictly to fluidmotion.tv@gmail.com • Dragon 9 Sovereign Engine
  </footer>
</div>
);
}
