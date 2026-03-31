import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Play, ChevronRight, Zap, Globe, TrendingUp } from 'lucide-react';
import FilmCard from '../components/FilmCard';
import { films, liveEvents } from '../data/mockData';

export default function Home({ currency }) {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('search') || '';

  const featured = films.find(f => f.featured);
  const trending = films.filter(f => f.id !== featured?.id);

  const filtered = useMemo(() => {
    if (!query) return null;
    return films.filter(f =>
      f.title.toLowerCase().includes(query.toLowerCase()) ||
      f.genre.some(g => g.toLowerCase().includes(query.toLowerCase())) ||
      f.director.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const nextEvent = liveEvents[0];

  const isNGN = currency === 'NGN';

  return (
    <div className="min-h-screen">
      {/* Search results */}
      {query && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h2 className="text-white font-bold text-xl mb-4">
            Results for "{query}" <span className="text-slate-400 font-normal text-base">({filtered.length} films)</span>
          </h2>
          {filtered.length === 0 ? (
            <div className="text-slate-400 py-12 text-center">No films found for "{query}"</div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {filtered.map(f => <FilmCard key={f.id} film={f} currency={currency} />)}
            </div>
          )}
        </div>
      )}

      {!query && (
        <>
          {/* Hero */}
          <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0a1128 0%, #141e48 50%, #1e2d6b 100%)', minHeight: 520 }}>
            {/* Background decorative */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div style={{ background: 'radial-gradient(circle at 70% 50%, rgba(187,144,39,0.15) 0%, transparent 60%)' }} className="absolute inset-0" />
              <div className="absolute right-0 top-0 w-1/2 h-full opacity-5"
                style={{ backgroundImage: 'repeating-linear-gradient(45deg, #bb9027 0, #bb9027 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
            </div>

            <div className="max-w-7xl mx-auto px-4 py-16 md:py-20 relative">
              <div className="max-w-2xl">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: 'rgba(187,144,39,0.15)', border: '1px solid rgba(187,144,39,0.3)', color: '#bb9027' }}>
                  <Zap size={12} />
                  Africa's Post-Cinema Revenue Infrastructure
                </div>

                <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
                  Watch Nollywood.<br />
                  <span style={{ color: '#bb9027' }}>Pay creators directly.</span>
                </h1>

                <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                  Stream the latest Nollywood films in their post-cinema window. Every naira goes straight to producers — 60% settlement within 48 hours.
                </p>

                <div className="flex flex-wrap gap-3">
                  <Link to={`/film/${featured?.id}`}
                    style={{ backgroundColor: '#bb9027' }}
                    className="flex items-center gap-2 px-6 py-3 rounded-full text-white font-bold hover:opacity-90 transition-opacity">
                    <Play size={16} fill="white" />
                    Watch Featured Film
                  </Link>
                  <Link to="/live"
                    style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)' }}
                    className="flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold hover:bg-white/15 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-red-500 pulse-dot" />
                    Live Events
                  </Link>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-6 mt-10">
                  {[
                    { label: 'Nollywood Films', value: '1,800+', sub: 'new titles annually' },
                    { label: 'Producer Settlement', value: '48hr', sub: 'guaranteed payout' },
                    { label: 'Creator Share', value: '60%', sub: 'of every transaction' },
                  ].map(s => (
                    <div key={s.label}>
                      <div style={{ color: '#bb9027' }} className="text-2xl font-black">{s.value}</div>
                      <div className="text-slate-400 text-xs">{s.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Live event banner */}
          {nextEvent && (
            <div style={{ background: 'linear-gradient(90deg, #141e48, #1e2d6b)' }} className="py-4">
              <div className="max-w-7xl mx-auto px-4 flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-red-500 pulse-dot flex-shrink-0" />
                  <span className="text-white text-sm">
                    <span style={{ color: '#bb9027' }} className="font-bold">UPCOMING LIVE</span>
                    {' — '}{nextEvent.title} in <span className="font-bold">{nextEvent.daysUntil} days</span>
                  </span>
                </div>
                <Link to="/live" style={{ backgroundColor: '#bb9027' }}
                  className="flex items-center gap-1 px-4 py-1.5 rounded-full text-white text-xs font-bold hover:opacity-90 transition-opacity">
                  Get Tickets <ChevronRight size={12} />
                </Link>
              </div>
            </div>
          )}

          {/* Films grid */}
          <div className="max-w-7xl mx-auto px-4 py-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-bold text-xl flex items-center gap-2">
                <TrendingUp size={20} style={{ color: '#bb9027' }} />
                Trending Now
              </h2>
              <span style={{ color: '#bb9027' }} className="text-xs font-semibold">
                {isNGN ? '₦1,500' : '$3.50'} to rent · {isNGN ? '₦2,500' : '$5.00'} to own
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {films.map(f => <FilmCard key={f.id} film={f} currency={currency} />)}
            </div>
          </div>

          {/* Value props */}
          <div style={{ backgroundColor: '#0d1535' }} className="py-14">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-10">
                <h2 className="text-white font-black text-2xl md:text-3xl mb-2">Why Cinema+?</h2>
                <p className="text-slate-400">The layer between cinema release and audience consumption</p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: '⚡',
                    title: 'Post-Cinema Window',
                    desc: 'Films are available within weeks of leaving cinema — before piracy can reach them. 1,800+ Nollywood titles now have a legal digital home.',
                  },
                  {
                    icon: '💰',
                    title: 'Perpetual Royalties',
                    desc: 'Producers get 60% of every transaction, settled within 48 hours via Paystack Split. No platform holds creator money. Ever.',
                  },
                  {
                    icon: '🌍',
                    title: 'Diaspora-Optimised',
                    desc: '1.7M+ Nigerians abroad pay in USD/GBP/EUR via Flutterwave. The highest willingness-to-pay audience — finally reached.',
                  },
                ].map(p => (
                  <div key={p.title} style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                    className="p-6 rounded-2xl">
                    <div className="text-3xl mb-3">{p.icon}</div>
                    <h3 className="text-white font-bold text-base mb-2">{p.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Diaspora CTA */}
          <div className="max-w-7xl mx-auto px-4 py-10">
            <div style={{ background: 'linear-gradient(135deg, #141e48, #1e2d6b)', border: '1px solid #2a3a7a' }}
              className="rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <Globe size={40} style={{ color: '#bb9027' }} className="flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-black text-xl mb-2">Watching from the diaspora?</h3>
                  <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
                    Pay in USD, GBP, or EUR via Flutterwave. Full HD access to every Nollywood film — wherever you are. From London to Toronto to Houston.
                  </p>
                </div>
              </div>
              <button onClick={() => document.querySelector('[data-currency-toggle]')?.click()}
                style={{ backgroundColor: '#bb9027', flexShrink: 0 }}
                className="px-6 py-3 rounded-full text-white font-bold hover:opacity-90 transition-opacity whitespace-nowrap">
                Switch to USD
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
