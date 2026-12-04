import React, { useState } from 'react';

export function BeachfrontShop({ onOpenStudio }) {
  const [selectedBook, setSelectedBook] = useState(null);
  const [cartMessage, setCartMessage] = useState('');

  const books = [
    { id: 1, title: "Distinguished Thoughts: Book I", price: 9, subtitle: "The Architecture of Fluid Cognition", desc: "Foundational digital edition exploring harmonic flow and cognitive architecture." },
    { id: 2, title: "The Dragon 9 Temporal Handbook", price: 27, subtitle: "26 x 54-Minute Hour Engine & Apex Wedges", desc: "Master guide to celestial harmonics, Pythagorean tuning (432Hz/528Hz), and temporal navigation." },
    { id: 3, title: "Angles and Daemons", price: 54, subtitle: "Sacred Geometry & Field Manifolds", desc: "Advanced treatises on toroidal waveforms, multidimensional space, and structural resonance." }
  ];

  const handleBuy = (book) => {
    // PayPal business checkout routed strictly to fluidmotion.tv@gmail.com
    const paypalUrl = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=fluidmotion.tv@gmail.com&item_name=${encodeURIComponent(book.title)}&amount=${book.price}&currency_code=USD`;
    window.open(paypalUrl, '_blank');
    setCartMessage(`Redirecting to secure PayPal checkout for ${book.title} ($${book.price} USD)...`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950 text-slate-100 font-sans overflow-y-auto">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur border-b border-indigo-500/30 px-6 py-4 flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">
            West Coast, New Zealand • Tauranganui Beach
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            🌊 Dragon 9 • Beachfront Holographic Shop
          </h1>
        </div>
        {onOpenStudio && (
          <button onClick={onOpenStudio} className="text-xs px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">
            Studio Deck
          </button>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-12">
        {/* Hero Banner */}
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
            Sovereign Digital Editions • USD Tiers ($3 - $5,400)
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Step Into the Holographic Library
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Welcome to the 3D beachfront storefront. Explore our digital publications displayed live on floating holographic pedestals powered by the Dragon 9 ecosystem.
          </p>
        </section>

        {/* 3D Holographic Pedestals Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {books.map((book) => (
            <div key={book.id} className="relative group bg-slate-900/90 border border-indigo-500/30 hover:border-indigo-400 rounded-3xl p-6 shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
              {/* Holographic Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent rounded-3xl pointer-events-none group-hover:from-indigo-500/20 transition" />

              <div>
                {/* Holographic Pedestal Graphic Placeholder */}
                <div className="w-full h-48 rounded-2xl bg-gradient-to-b from-indigo-950 via-slate-900 to-indigo-900/50 border border-indigo-500/30 flex flex-col items-center justify-center p-4 mb-6 relative overflow-hidden shadow-inner">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent animate-pulse" />
                  <div className="w-16 h-16 rounded-full bg-indigo-500/30 border border-indigo-400/50 flex items-center justify-center text-2xl shadow-lg mb-2 z-10">
                    📖
                  </div>
                  <span className="text-xs uppercase tracking-widest text-indigo-300 font-mono z-10">
                    Hologram Pedestal #{book.id}
                  </span>
                  <div className="absolute bottom-0 w-32 h-2 bg-indigo-400/50 blur-md rounded-full" />
                </div>

                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    Digital Edition
                  </span>
                  <span className="text-xl font-black text-emerald-400">
                    ${book.price} USD
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{book.title}</h3>
                <p className="text-xs font-medium text-indigo-300 mb-3">{book.subtitle}</p>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">{book.desc}</p>
              </div>

              <button
                onClick={() => handleBuy(book)}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-bold text-sm shadow-lg transition flex items-center justify-center gap-2"
              >
                <span>Acquire Digital Edition</span>
                <span className="text-xs bg-black/30 px-2 py-0.5 rounded">${book.price} USD</span>
              </button>
            </div>
          ))}
        </section>

        {cartMessage && (
          <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-center text-sm font-medium animate-fade-in">
            {cartMessage}
          </div>
        )}

        {/* Footer Info */}
        <footer className="text-center text-xs text-slate-500 pt-8 border-t border-slate-900">
          Secure PayPal Checkout routed strictly to fluidmotion.tv@gmail.com • Dragon 9 Sovereign Engine
        </footer>
      </main>
    </div>
  );
}
