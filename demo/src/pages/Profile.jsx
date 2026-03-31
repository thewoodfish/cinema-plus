import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Clock, ShoppingBag, CreditCard, Settings, Bell, Shield, LogOut, ChevronRight, Film, Calendar, Check, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { films } from '../data/mockData';

// Simulate purchased/rented films
const MY_FILMS = [
  { ...films[1], accessType: 'purchase', acquiredDate: '28 Mar 2025', expiresAt: null, amountPaid: 2500 },
  { ...films[0], accessType: 'rental', acquiredDate: '30 Mar 2025', expiresAt: '01 Apr 2025 11:42', hoursLeft: 35, amountPaid: 1500 },
  { ...films[4], accessType: 'purchase', acquiredDate: '15 Mar 2025', expiresAt: null, amountPaid: 2500 },
  { ...films[2], accessType: 'rental', acquiredDate: '20 Mar 2025', expiresAt: null, hoursLeft: 0, amountPaid: 1500, expired: true },
];

const SPENDING_HISTORY = [
  { id: 'TXN-9011', date: '30 Mar 2025', film: 'Colours of Fire', type: 'Rental (48hr)', amount: 1500, currency: '₦', status: 'active' },
  { id: 'TXN-8873', date: '28 Mar 2025', film: 'Oversabi Aunty', type: 'Purchase (Own)', amount: 2500, currency: '₦', status: 'owned' },
  { id: 'TXN-8650', date: '15 Mar 2025', film: 'Breath of Life', type: 'Purchase (Own)', amount: 2500, currency: '₦', status: 'owned' },
  { id: 'TXN-8321', date: '20 Mar 2025', film: 'A Very Dirty Christmas', type: 'Rental (48hr)', amount: 1500, currency: '₦', status: 'expired' },
  { id: 'EVT-7891', date: '01 Mar 2025', film: 'Afrobeats Night Lagos (PPV)', type: 'Live Event — Standard', amount: 3000, currency: '₦', status: 'watched' },
];

const TABS = ['My Films', 'Spending', 'Account'];

const POSTER_COLORS = [
  ['#141e48', '#1e2d6b'], ['#1a1a2e', '#16213e'], ['#0f3460', '#533483'],
  ['#1b1b2f', '#162447'], ['#2c003e', '#1b1b2f'], ['#0d0d0d', '#141e48'],
];

const STATUS_STYLES = {
  active: { bg: 'rgba(22,163,74,0.12)', border: '#16a34a30', color: '#4ade80', label: 'Active' },
  owned: { bg: 'rgba(187,144,39,0.12)', border: '#bb902730', color: '#bb9027', label: 'Owned' },
  expired: { bg: 'rgba(100,100,100,0.12)', border: '#33333340', color: '#64748b', label: 'Expired' },
  watched: { bg: 'rgba(59,130,246,0.12)', border: '#3b82f630', color: '#60a5fa', label: 'Watched' },
};

function PasswordSection() {
  const [step, setStep] = useState('idle'); // idle | form | success
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState({ current: false, next: false, confirm: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (next !== confirm) { setError('New passwords don\'t match'); return; }
    if (next.length < 8) { setError('Password must be at least 8 characters'); return; }
    setError('');
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep('success'); }, 1500);
  };

  const Field = ({ label, val, setVal, name }) => (
    <div>
      <label className="text-slate-400 text-xs block mb-1">{label}</label>
      <div className="relative">
        <input required value={val} onChange={(e) => setVal(e.target.value)}
          type={show[name] ? 'text' : 'password'} placeholder="••••••••"
          style={{ backgroundColor: '#0a1128', border: '1px solid #1e2d6b' }}
          className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none focus:border-yellow-600 transition-colors pr-10 placeholder-slate-600"
        />
        <button type="button" onClick={() => setShow(s => ({ ...s, [name]: !s[name] }))}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
          {show[name] ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      </div>
    </div>
  );

  if (step === 'success') return (
    <div style={{ backgroundColor: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.25)' }}
      className="rounded-xl p-4 flex items-center gap-3">
      <div style={{ backgroundColor: '#16a34a' }} className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
        <Check size={16} color="white" strokeWidth={3} />
      </div>
      <div>
        <div className="text-white font-semibold text-sm">Password updated successfully</div>
        <div className="text-slate-400 text-xs mt-0.5">You'll use this on your next sign in</div>
      </div>
    </div>
  );

  if (step === 'idle') return (
    <button onClick={() => setStep('form')}
      style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
      className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:border-yellow-700 transition-colors">
      <div className="flex items-center gap-3">
        <Shield size={16} style={{ color: '#bb9027' }} />
        <div className="text-left">
          <div className="text-white text-sm font-medium">Change Password</div>
          <div className="text-slate-400 text-xs">Last changed: never</div>
        </div>
      </div>
      <ChevronRight size={16} className="text-slate-400" />
    </button>
  );

  return (
    <form onSubmit={handleSubmit}
      style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
      className="rounded-xl p-5 space-y-3">
      <div className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
        <Shield size={15} style={{ color: '#bb9027' }} /> Change Password
      </div>
      <Field label="Current Password" val={current} setVal={setCurrent} name="current" />
      <Field label="New Password" val={next} setVal={setNext} name="next" />
      <Field label="Confirm New Password" val={confirm} setVal={setConfirm} name="confirm" />
      {error && (
        <div className="flex items-center gap-2 text-red-400 text-xs">
          <AlertCircle size={13} /> {error}
        </div>
      )}
      <div className="flex gap-2 pt-1">
        <button type="button" onClick={() => { setStep('idle'); setError(''); }}
          style={{ backgroundColor: '#0a1128', border: '1px solid #1e2d6b' }}
          className="flex-1 py-2.5 rounded-xl text-slate-300 text-sm font-semibold hover:border-slate-500 transition-colors">
          Cancel
        </button>
        <button type="submit" disabled={loading}
          style={{ backgroundColor: '#bb9027' }}
          className="flex-1 py-2.5 rounded-xl text-white text-sm font-bold hover:opacity-90 transition-opacity flex items-center justify-center">
          {loading ? <div className="w-4 h-4 border-2 border-t-white border-white/30 rounded-full animate-spin" /> : 'Update Password'}
        </button>
      </div>
    </form>
  );
}

export default function Profile({ user, onLogout }) {
  const [tab, setTab] = useState('My Films');
  const [editName, setEditName] = useState(false);
  const [editEmail, setEditEmail] = useState(false);
  const [displayName, setDisplayName] = useState(user?.name || 'Temi Adeleke');
  const [displayEmail, setDisplayEmail] = useState(user?.email || 'temi@example.com');
  const [nameDraft, setNameDraft] = useState(displayName);
  const [emailDraft, setEmailDraft] = useState(displayEmail);
  const [notifs, setNotifs] = useState({ newFilms: true, liveEvents: true, settlements: false });
  const [savingName, setSavingName] = useState(false);
  const [savingEmail, setSavingEmail] = useState(false);

  const totalSpent = SPENDING_HISTORY.reduce((a, t) => a + t.amount, 0);
  const ownedCount = MY_FILMS.filter(f => f.accessType === 'purchase').length;
  const activeRentals = MY_FILMS.filter(f => f.accessType === 'rental' && !f.expired).length;

  const saveField = (field, setter, setSaving, setEdit) => (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setter(field);
      setSaving(false);
      setEdit(false);
    }, 900);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0a1128, #141e48)', borderBottom: '1px solid #1e2d6b' }}>
        <div className="max-w-4xl mx-auto px-4 py-10">
          <div className="flex items-center gap-5">
            <div style={{ background: 'linear-gradient(135deg, #bb9027, #f0c84a)' }}
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #bb9027, #f0c84a)', color: '#141e48' }}>
              {displayName[0]}
            </div>
            <div>
              <h1 className="text-white font-black text-2xl">{displayName}</h1>
              <div className="text-slate-400 text-sm">{displayEmail}</div>
              <div className="flex items-center gap-3 mt-2">
                <span style={{ backgroundColor: 'rgba(187,144,39,0.15)', border: '1px solid rgba(187,144,39,0.3)', color: '#bb9027' }}
                  className="text-xs font-bold px-2.5 py-0.5 rounded-full">Viewer</span>
                <span className="text-slate-500 text-xs">Member since Mar 2025</span>
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { label: 'Total Spent', value: `₦${totalSpent.toLocaleString()}`, icon: CreditCard },
              { label: 'Films Owned', value: ownedCount, icon: ShoppingBag },
              { label: 'Active Rentals', value: activeRentals, icon: Clock },
            ].map(s => (
              <div key={s.label} style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
                className="rounded-xl p-4 flex items-center gap-3">
                <s.icon size={18} style={{ color: '#bb9027' }} className="flex-shrink-0" />
                <div>
                  <div className="text-white font-black text-lg leading-none">{s.value}</div>
                  <div className="text-slate-400 text-xs mt-0.5">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ backgroundColor: '#0a1128', borderBottom: '1px solid #1e2d6b' }} className="sticky top-16 z-30">
        <div className="max-w-4xl mx-auto px-4 flex gap-1 py-2">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{
                color: tab === t ? 'white' : '#94a3b8',
                borderBottom: tab === t ? '2px solid #bb9027' : '2px solid transparent',
              }}
              className="px-4 py-2 text-sm font-semibold transition-colors hover:text-white">
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* MY FILMS */}
        {tab === 'My Films' && (
          <div className="space-y-3 fade-in">
            {MY_FILMS.map(f => {
              const [c1, c2] = POSTER_COLORS[f.id % POSTER_COLORS.length];
              return (
                <div key={f.id}
                  style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
                  className="rounded-2xl overflow-hidden flex items-stretch">
                  {/* Mini poster */}
                  <div style={{ background: `linear-gradient(135deg, ${c1}, ${c2})`, width: 80, flexShrink: 0 }}
                    className="flex items-center justify-center">
                    <Play size={20} fill="#bb9027" color="#bb9027" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 p-4 min-w-0 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-white font-bold text-sm truncate">{f.title}</div>
                      <div className="text-slate-400 text-xs mt-0.5">
                        {f.accessType === 'purchase' ? 'Owned forever' : f.expired ? 'Rental expired' : `Rental · ${f.hoursLeft}h remaining`}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span style={{ backgroundColor: STATUS_STYLES[f.expired ? 'expired' : f.accessType === 'purchase' ? 'owned' : 'active'].bg, border: `1px solid ${STATUS_STYLES[f.expired ? 'expired' : f.accessType === 'purchase' ? 'owned' : 'active'].border}`, color: STATUS_STYLES[f.expired ? 'expired' : f.accessType === 'purchase' ? 'owned' : 'active'].color }}
                          className="text-xs px-2 py-0.5 rounded-md font-semibold">
                          {f.expired ? 'Expired' : f.accessType === 'purchase' ? 'Owned' : 'Active Rental'}
                        </span>
                        <span className="text-slate-500 text-xs flex items-center gap-1">
                          <Calendar size={10} /> {f.acquiredDate}
                        </span>
                        <span style={{ color: '#bb9027' }} className="text-xs font-semibold">
                          ₦{f.amountPaid.toLocaleString()} paid
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {!f.expired ? (
                        <Link to={`/film/${f.id}`}
                          style={{ backgroundColor: '#bb9027' }}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-xs font-bold hover:opacity-90 transition-opacity">
                          <Play size={11} fill="white" />
                          Watch
                        </Link>
                      ) : (
                        <Link to={`/film/${f.id}`}
                          style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                          className="px-3 py-1.5 rounded-full text-slate-400 text-xs font-semibold hover:text-white transition-colors">
                          Rent Again
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            <Link to="/"
              style={{ backgroundColor: '#141e48', border: '1px dashed #1e2d6b' }}
              className="w-full rounded-2xl p-5 flex items-center justify-center gap-2 text-slate-400 hover:text-white hover:border-yellow-700 transition-colors">
              <Film size={16} />
              <span className="text-sm font-medium">Browse more films</span>
              <ChevronRight size={14} />
            </Link>
          </div>
        )}

        {/* SPENDING */}
        {tab === 'Spending' && (
          <div className="space-y-5 fade-in">
            {/* Summary cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: 'Total Spent', value: `₦${totalSpent.toLocaleString()}`, sub: `${SPENDING_HISTORY.length} transactions` },
                { label: 'Films Purchased', value: `₦${SPENDING_HISTORY.filter(t => t.type.includes('Purchase')).reduce((a,t) => a+t.amount,0).toLocaleString()}`, sub: `${SPENDING_HISTORY.filter(t=>t.type.includes('Purchase')).length} titles owned` },
                { label: 'Rentals & Events', value: `₦${SPENDING_HISTORY.filter(t => !t.type.includes('Purchase')).reduce((a,t) => a+t.amount,0).toLocaleString()}`, sub: 'rentals + live events' },
              ].map(s => (
                <div key={s.label} style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
                  className="rounded-xl p-4 text-center">
                  <div style={{ color: '#bb9027' }} className="font-black text-xl mb-0.5">{s.value}</div>
                  <div className="text-white text-sm font-semibold">{s.label}</div>
                  <div className="text-slate-400 text-xs mt-0.5">{s.sub}</div>
                </div>
              ))}
            </div>

            {/* Transaction list */}
            <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl overflow-hidden">
              <div style={{ borderBottom: '1px solid #1e2d6b' }} className="px-5 py-4">
                <h2 className="text-white font-bold text-base">Transaction History</h2>
              </div>
              <div className="divide-y" style={{ borderColor: '#1e2d6b' }}>
                {SPENDING_HISTORY.map(t => {
                  const s = STATUS_STYLES[t.status];
                  return (
                    <div key={t.id} className="px-5 py-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Film size={15} style={{ color: '#bb9027' }} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-white text-sm font-semibold truncate">{t.film}</div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span style={{ backgroundColor: s.bg, border: `1px solid ${s.border}`, color: s.color }}
                              className="text-xs px-1.5 py-0.5 rounded font-semibold">{s.label}</span>
                            <span className="text-slate-400 text-xs">{t.type}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div style={{ color: '#bb9027' }} className="font-black">{t.currency}{t.amount.toLocaleString()}</div>
                        <div className="text-slate-500 text-xs font-mono">{t.id}</div>
                        <div className="text-slate-500 text-xs">{t.date}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ACCOUNT */}
        {tab === 'Account' && (
          <div className="space-y-5 fade-in max-w-xl">
            {/* Profile info */}
            <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5 space-y-4">
              <h2 className="text-white font-bold text-base">Profile Information</h2>

              {/* Name */}
              {!editName ? (
                <button onClick={() => { setNameDraft(displayName); setEditName(true); }}
                  style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:border-yellow-700 transition-colors text-left">
                  <div>
                    <div className="text-slate-400 text-xs mb-0.5">Full Name</div>
                    <div className="text-white text-sm font-semibold">{displayName}</div>
                  </div>
                  <ChevronRight size={15} className="text-slate-400" />
                </button>
              ) : (
                <form onSubmit={saveField(nameDraft, setDisplayName, setSavingName, setEditName)}
                  style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                  className="rounded-xl p-4 space-y-3">
                  <label className="text-slate-400 text-xs block">Full Name</label>
                  <input autoFocus value={nameDraft} onChange={(e) => setNameDraft(e.target.value)}
                    style={{ backgroundColor: '#0a1128', border: '1px solid #1e2d6b' }}
                    className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none focus:border-yellow-600 transition-colors"
                  />
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setEditName(false)}
                      style={{ backgroundColor: '#0a1128', border: '1px solid #1e2d6b' }}
                      className="flex-1 py-2 rounded-xl text-slate-300 text-sm font-semibold">Cancel</button>
                    <button type="submit"
                      style={{ backgroundColor: '#bb9027' }}
                      className="flex-1 py-2 rounded-xl text-white text-sm font-bold flex items-center justify-center">
                      {savingName ? <div className="w-4 h-4 border-2 border-t-white border-white/30 rounded-full animate-spin" /> : 'Save'}
                    </button>
                  </div>
                </form>
              )}

              {/* Email */}
              {!editEmail ? (
                <button onClick={() => { setEmailDraft(displayEmail); setEditEmail(true); }}
                  style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:border-yellow-700 transition-colors text-left">
                  <div>
                    <div className="text-slate-400 text-xs mb-0.5">Email Address</div>
                    <div className="text-white text-sm font-semibold">{displayEmail}</div>
                  </div>
                  <ChevronRight size={15} className="text-slate-400" />
                </button>
              ) : (
                <form onSubmit={saveField(emailDraft, setDisplayEmail, setSavingEmail, setEditEmail)}
                  style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                  className="rounded-xl p-4 space-y-3">
                  <label className="text-slate-400 text-xs block">Email Address</label>
                  <input autoFocus type="email" value={emailDraft} onChange={(e) => setEmailDraft(e.target.value)}
                    style={{ backgroundColor: '#0a1128', border: '1px solid #1e2d6b' }}
                    className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none focus:border-yellow-600 transition-colors"
                  />
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setEditEmail(false)}
                      style={{ backgroundColor: '#0a1128', border: '1px solid #1e2d6b' }}
                      className="flex-1 py-2 rounded-xl text-slate-300 text-sm font-semibold">Cancel</button>
                    <button type="submit"
                      style={{ backgroundColor: '#bb9027' }}
                      className="flex-1 py-2 rounded-xl text-white text-sm font-bold flex items-center justify-center">
                      {savingEmail ? <div className="w-4 h-4 border-2 border-t-white border-white/30 rounded-full animate-spin" /> : 'Save'}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Security */}
            <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5 space-y-3">
              <h2 className="text-white font-bold text-base">Security</h2>
              <PasswordSection />
            </div>

            {/* Notifications */}
            <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5">
              <h2 className="text-white font-bold text-base mb-4 flex items-center gap-2">
                <Bell size={16} style={{ color: '#bb9027' }} /> Notifications
              </h2>
              <div className="space-y-3">
                {[
                  { key: 'newFilms', label: 'New film releases', sub: 'When new titles land in your genre' },
                  { key: 'liveEvents', label: 'Live event alerts', sub: 'Upcoming PPV events & on-sale reminders' },
                  { key: 'settlements', label: 'Payment receipts', sub: 'Confirmation after every transaction' },
                ].map(n => (
                  <div key={n.key} className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-white text-sm font-medium">{n.label}</div>
                      <div className="text-slate-400 text-xs">{n.sub}</div>
                    </div>
                    <button
                      onClick={() => setNotifs(s => ({ ...s, [n.key]: !s[n.key] }))}
                      style={{ backgroundColor: notifs[n.key] ? '#bb9027' : '#141e48', border: `2px solid ${notifs[n.key] ? '#bb9027' : '#1e2d6b'}` }}
                      className="w-11 h-6 rounded-full transition-all flex items-center px-0.5 flex-shrink-0">
                      <div style={{ transform: notifs[n.key] ? 'translateX(20px)' : 'translateX(0)' }}
                        className="w-4 h-4 bg-white rounded-full transition-transform shadow" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Danger zone */}
            <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5">
              <h2 className="text-white font-bold text-base mb-4">Account Actions</h2>
              <div className="space-y-2">
                <button onClick={onLogout}
                  style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:border-red-800 transition-colors text-left group">
                  <LogOut size={16} className="text-slate-400 group-hover:text-red-400 transition-colors" />
                  <div>
                    <div className="text-white text-sm font-medium group-hover:text-red-300 transition-colors">Sign Out</div>
                    <div className="text-slate-400 text-xs">Sign out of this device</div>
                  </div>
                </button>
                <button
                  style={{ backgroundColor: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)' }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:border-red-500/50 transition-colors text-left">
                  <AlertCircle size={16} className="text-red-400" />
                  <div>
                    <div className="text-red-400 text-sm font-medium">Delete Account</div>
                    <div className="text-slate-400 text-xs">Permanently remove your account and data</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
