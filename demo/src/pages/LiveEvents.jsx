import { useState } from 'react';
import { Calendar, Clock, MapPin, Users, ChevronRight, Radio, X, Check, Lock } from 'lucide-react';
import { liveEvents } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

const TYPE_ICONS = { comedy: '😂', music: '🎵', awards: '🏆', faith: '✝️' };
const TYPE_COLORS = { comedy: '#f59e0b', music: '#8b5cf6', awards: '#bb9027', faith: '#3b82f6' };

function TicketModal({ event, currency, onClose }) {
  const [selected, setSelected] = useState('standard');
  const [step, setStep] = useState('select'); // select | processing | success
  const navigate = useNavigate();

  const isNGN = currency === 'NGN';
  const tiers = Object.entries(event.tiers).map(([k, v]) => ({ key: k, ...v }));
  const chosen = tiers.find(t => t.key === selected);

  const handlePay = (e) => {
    e.preventDefault();
    setStep('processing');
    setTimeout(() => setStep('success'), 2000);
  };

  if (step === 'processing') return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
        className="rounded-2xl p-10 flex flex-col items-center gap-5 w-full max-w-sm">
        <div className="w-16 h-16 rounded-full border-4 border-t-yellow-400 border-slate-700 animate-spin" />
        <div className="text-white font-semibold">Securing your ticket...</div>
      </div>
    </div>
  );

  if (step === 'success') return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
        className="rounded-2xl p-8 flex flex-col items-center gap-5 w-full max-w-sm text-center fade-in">
        <div style={{ backgroundColor: '#16a34a' }} className="w-16 h-16 rounded-full flex items-center justify-center">
          <Check size={32} color="white" strokeWidth={3} />
        </div>
        <div>
          <div className="text-white font-bold text-xl mb-1">Ticket Confirmed!</div>
          <div className="text-slate-400 text-sm">{event.title}</div>
        </div>
        <div style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
          className="w-full rounded-xl p-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-400">Tier</span>
            <span className="text-white font-bold">{chosen.label}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Date</span>
            <span className="text-white">{event.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Ref</span>
            <span style={{ color: '#bb9027' }} className="font-mono text-xs">EVT-{Math.floor(Math.random()*9000)+1000}</span>
          </div>
        </div>
        <button onClick={() => navigate('/live/stream/1')}
          style={{ backgroundColor: '#bb9027' }}
          className="w-full py-3 rounded-xl text-white font-bold hover:opacity-90 transition-opacity">
          Watch Live Stream
        </button>
        <button onClick={onClose} className="text-slate-400 text-sm hover:text-white">Close</button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
        className="rounded-2xl w-full max-w-md fade-in overflow-hidden"
        onClick={(e) => e.stopPropagation()}>
        <div style={{ borderBottom: '1px solid #1e2d6b' }} className="flex items-center justify-between px-6 py-4">
          <div>
            <div className="text-white font-bold text-sm">Get Tickets</div>
            <div className="text-slate-400 text-xs">{event.title}</div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-6 space-y-3">
          {tiers.map(tier => (
            <button key={tier.key}
              onClick={() => setSelected(tier.key)}
              style={{
                backgroundColor: selected === tier.key ? '#141e48' : '#0a1128',
                border: `2px solid ${selected === tier.key ? '#bb9027' : '#1e2d6b'}`,
              }}
              className="w-full p-4 rounded-xl text-left transition-all hover:border-yellow-700">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-white text-sm font-bold">{tier.label}</div>
                  <div className="text-slate-400 text-xs mt-0.5">{tier.perks}</div>
                </div>
                <div style={{ color: '#bb9027' }} className="font-black text-lg flex-shrink-0 ml-3">
                  {isNGN ? `₦${tier.ngn.toLocaleString()}` : `$${tier.usd}`}
                </div>
              </div>
            </button>
          ))}
          <form onSubmit={handlePay}>
            <input
              placeholder="Email for ticket confirmation"
              style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
              className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none focus:border-yellow-600 transition-colors placeholder-slate-600 mb-3"
            />
            <button type="submit"
              style={{ backgroundColor: '#bb9027' }}
              className="w-full py-3 rounded-xl text-white font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              <Lock size={14} />
              Buy Ticket · {isNGN ? `₦${chosen.ngn.toLocaleString()}` : `$${chosen.usd}`}
            </button>
          </form>
          <p className="text-slate-500 text-xs text-center">Secured by Paystack · {event.artist} receives 50% within 48 hours</p>
        </div>
      </div>
    </div>
  );
}

export default function LiveEvents({ currency }) {
  const [ticketEvent, setTicketEvent] = useState(null);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0a1128, #141e48)' }} className="py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-3 h-3 rounded-full bg-red-500 pulse-dot" />
            <span style={{ color: '#bb9027' }} className="text-sm font-bold uppercase tracking-widest">Live & Upcoming</span>
          </div>
          <h1 className="text-white font-black text-3xl md:text-4xl mb-3">Cinema+ Live Events</h1>
          <p className="text-slate-400 max-w-xl mx-auto">PPV live streaming for comedy, music, faith events & awards. Stream from anywhere in the world.</p>
        </div>
      </div>

      {/* Events */}
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-6">
        {liveEvents.map((event, i) => (
          <div key={event.id}
            style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
            className="rounded-2xl overflow-hidden film-card">
            <div className="flex flex-col md:flex-row">
              {/* Poster area */}
              <div className="md:w-72 flex-shrink-0 relative"
                style={{ background: `linear-gradient(135deg, #141e48, #1e2d6b)`, minHeight: 200 }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                  <div className="text-5xl mb-3">{TYPE_ICONS[event.type] || '🎬'}</div>
                  <div style={{ color: TYPE_COLORS[event.type] || '#bb9027' }}
                    className="text-xs font-black uppercase tracking-widest mb-1">
                    {event.type} · PPV
                  </div>
                  {event.badge && (
                    <span style={{ backgroundColor: event.badge === 'EXCLUSIVE' ? '#7c3aed' : '#ef4444' }}
                      className="text-white text-xs font-black px-3 py-1 rounded-full mt-2">
                      {event.badge}
                    </span>
                  )}
                </div>
                <div style={{ backgroundColor: 'rgba(0,0,0,0.4)' }} className="absolute bottom-3 left-3 right-3 rounded-xl p-2 text-center">
                  <span style={{ color: '#bb9027' }} className="text-xs font-bold">LIVE IN {event.daysUntil} DAYS</span>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 p-6">
                <h2 className="text-white font-black text-xl md:text-2xl mb-1">{event.title}</h2>
                <p style={{ color: '#bb9027' }} className="text-sm font-semibold mb-3">{event.subtitle}</p>

                <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-4">
                  <span className="flex items-center gap-1.5"><Calendar size={14} />{event.date}</span>
                  <span className="flex items-center gap-1.5"><Clock size={14} />{event.time}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={14} />{event.venue}</span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-5">{event.description}</p>

                {/* Tier pills */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {Object.entries(event.tiers).map(([k, v]) => (
                    <div key={k} style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                      className="px-3 py-1.5 rounded-lg text-center">
                      <div className="text-white text-xs font-bold">{v.label}</div>
                      <div style={{ color: '#bb9027' }} className="text-xs font-black">
                        {currency === 'NGN' ? `₦${v.ngn.toLocaleString()}` : `$${v.usd}`}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button onClick={() => setTicketEvent(event)}
                    style={{ backgroundColor: '#bb9027' }}
                    className="flex items-center gap-2 px-6 py-3 rounded-full text-white font-bold hover:opacity-90 transition-opacity">
                    <Radio size={16} />
                    Get Tickets
                    <ChevronRight size={14} />
                  </button>
                  <div style={{ color: '#3a4355' }} className="text-xs">
                    {event.artist} receives 50% within 48 hours
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* How it works */}
      <div style={{ backgroundColor: '#0d1535' }} className="py-14">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-white font-bold text-xl mb-8 text-center">How Cinema+ Live Works</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { step: '01', title: 'Choose Your Tier', desc: 'Standard, Premium, VIP, or Group Watch for 6 screens' },
              { step: '02', title: 'Secure Checkout', desc: 'Pay via Paystack (NGN) or Flutterwave (USD/GBP/EUR)' },
              { step: '03', title: 'Watch Live', desc: 'DRM-protected stream via AWS IVS, BunnyCDN Africa edge' },
              { step: '04', title: 'Replay Available', desc: 'Premium+ tiers get 48hr replay access after the event' },
            ].map(s => (
              <div key={s.step} style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="p-5 rounded-2xl text-center">
                <div style={{ color: '#bb9027' }} className="font-black text-3xl mb-2">{s.step}</div>
                <div className="text-white font-bold text-sm mb-1">{s.title}</div>
                <div className="text-slate-400 text-xs">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {ticketEvent && (
        <TicketModal event={ticketEvent} currency={currency} onClose={() => setTicketEvent(null)} />
      )}
    </div>
  );
}
