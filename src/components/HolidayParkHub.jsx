import React, { useState } from 'react';

export function HolidayParkHub({ onOpenStudio }) {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [dates, setDates] = useState('');
  const [site, setSite] = useState('Powered Campervan / Tent Site');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-y-auto font-sans">
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-emerald-500/20 px-4 py-3 flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
            West Coast, New Zealand • Tauranganui
          </span>
          <h1 className="text-lg sm:text-xl font-bold text-white">
            Coastal Holiday Park — Digital Visitor Hub
          </h1>
        </div>
        {onOpenStudio && (
          <button onClick={onOpenStudio} className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700">
            Studio Deck
          </button>
        )}
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        <section className="rounded-2xl overflow-hidden bg-slate-900 border border-emerald-500/30 shadow-xl">
          <div className="aspect-video bg-black">
            <video src="/unified-studio/media/holiday_park_revamp_teaser.mp4" controls playsInline className="w-full h-full object-cover" />
          </div>
          <div className="p-5">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 mb-2">
              Trial Visitor Experience • Preview Build
            </span>
            <h2 className="text-2xl font-bold text-white mb-2">Nau Mai, Haere Mai — Welcome to the Coast</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Your pocket guide for campers, surfers, and families staying on the West Coast. Check coastal conditions, explore park facilities, and send lightweight site inquiries to camp management.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <h3 className="text-emerald-400 font-semibold uppercase tracking-wider mb-1">Check-In &amp; Office</h3>
            <p className="text-slate-300">Sites from <strong>2:00 PM</strong>, check-out <strong>10:00 AM</strong>. Message ahead for late gate access.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <h3 className="text-cyan-400 font-semibold uppercase tracking-wider mb-1">Surf &amp; Bar Safety</h3>
            <p className="text-slate-300">Tauranganui beach &amp; river bar currents shift rapidly with tide. Check swell and wind before paddling out.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <h3 className="text-amber-400 font-semibold uppercase tracking-wider mb-1">Park Facilities</h3>
            <p className="text-slate-300">Camp kitchen, hot showers, fish filleting station, dump station, and powered/non-powered sites.</p>
          </div>
        </section>

        <section className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-1">Quick Site Availability &amp; Support Request</h3>
          <p className="text-sm text-slate-400 mb-4">Lightweight check-in &amp; booking request module for camp managers Arohainga &amp; Harry.</p>
          {sent ? (
            <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-sm">
              <strong>Kia ora {name || 'Camper'}!</strong> Your trial booking inquiry for <span className="underline">{site}</span> ({dates}) has been logged.
              <button onClick={() => setSent(false)} className="block mt-2 text-xs text-emerald-300 underline">Send another inquiry</button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input type="text" required placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
              <input type="text" required placeholder="Dates (e.g. Fri 12 – Sun 14)" value={dates} onChange={(e) => setDates(e.target.value)} className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
              <select value={site} onChange={(e) => setSite(e.target.value)} className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white">
                <option>Powered Campervan / Tent Site</option>
                <option>Non-Powered Tent Site</option>
                <option>Cabin / Self-Contained Unit</option>
              </select>
              <button type="submit" className="sm:col-span-3 py-2.5 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm">
                Submit Trial Site Inquiry
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
