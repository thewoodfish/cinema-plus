import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { TrendingUp, Film, DollarSign, Eye, Download, Bell, Settings, ChevronRight, Check, ArrowUpRight, Users, Calendar } from 'lucide-react';
import { dashboardData } from '../data/mockData';

const TABS = ['Overview', 'Revenue', 'Audience', 'Transactions', 'Statements'];

function StatCard({ label, value, sub, icon: Icon, trend, color = '#bb9027' }) {
  return (
    <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5">
      <div className="flex items-start justify-between mb-3">
        <div style={{ backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
          className="w-9 h-9 rounded-xl flex items-center justify-center">
          <Icon size={17} style={{ color }} />
        </div>
        {trend && (
          <span className="text-xs font-bold flex items-center gap-0.5 text-green-400">
            <ArrowUpRight size={12} />+{trend}%
          </span>
        )}
      </div>
      <div className="text-white font-black text-2xl mb-0.5">{value}</div>
      <div className="text-slate-400 text-xs">{label}</div>
      {sub && <div className="text-slate-500 text-xs mt-0.5">{sub}</div>}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }} className="rounded-xl px-3 py-2 text-xs">
        <div className="text-slate-400 mb-1">{label}</div>
        {payload.map((p, i) => (
          <div key={i} className="flex items-center gap-2">
            <span style={{ color: p.color }}>●</span>
            <span className="text-white">{p.name}: ₦{p.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function ProducerDashboard() {
  const [tab, setTab] = useState('Overview');
  const { producer, summary, revenueByTitle, monthlyRevenue, audienceByCountry, deviceSplit, recentTransactions, royaltyStatements } = dashboardData;

  const fmt = (n) => n >= 1000000
    ? `₦${(n / 1000000).toFixed(2)}M`
    : n >= 1000
    ? `₦${(n / 1000).toFixed(0)}K`
    : `₦${n}`;

  return (
    <div className="min-h-screen">
      {/* Sidebar + Main layout */}
      <div className="flex">
        {/* Sidebar */}
        <div style={{ backgroundColor: '#0a1128', borderRight: '1px solid #1e2d6b', width: 220 }}
          className="hidden lg:flex flex-col sticky top-16 h-[calc(100vh-64px)] flex-shrink-0">
          {/* Producer info */}
          <div style={{ borderBottom: '1px solid #1e2d6b' }} className="p-5">
            <div style={{ backgroundColor: '#bb9027' }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm mb-3">
              {producer.name[0]}
            </div>
            <div className="text-white font-bold text-sm">{producer.name}</div>
            <div className="text-slate-400 text-xs">{producer.company}</div>
            <div style={{ backgroundColor: 'rgba(187,144,39,0.15)', border: '1px solid rgba(187,144,39,0.3)', color: '#bb9027' }}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold mt-2">
              ⭐ {producer.tier}
            </div>
          </div>

          {/* Nav */}
          <nav className="p-3 space-y-1 flex-1">
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{
                  backgroundColor: tab === t ? '#141e48' : 'transparent',
                  color: tab === t ? 'white' : '#94a3b8',
                  borderLeft: tab === t ? '2px solid #bb9027' : '2px solid transparent',
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all hover:bg-slate-800/50">
                {t}
              </button>
            ))}
          </nav>

          {/* Upgrade */}
          <div style={{ borderTop: '1px solid #1e2d6b' }} className="p-4">
            <div style={{ background: 'linear-gradient(135deg, #bb9027, #8a6a1a)' }}
              className="rounded-xl p-3 text-center">
              <div className="text-white font-bold text-xs mb-1">Pro Plan Active</div>
              <div className="text-yellow-100 text-xs opacity-80">₦50,000/month</div>
              <button className="mt-2 w-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold py-1.5 rounded-lg transition-colors">
                Upgrade to Premium
              </button>
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* Top bar */}
          <div style={{ backgroundColor: '#0a1128', borderBottom: '1px solid #1e2d6b' }}
            className="sticky top-16 z-40 px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-white font-black text-lg">Producer Hub</h1>
              <div className="text-slate-400 text-xs">March 2025 · Updated just now</div>
            </div>
            <div className="flex items-center gap-3">
              {/* Mobile tab selector */}
              <select value={tab} onChange={(e) => setTab(e.target.value)}
                style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="lg:hidden text-white text-sm px-3 py-1.5 rounded-xl outline-none">
                {TABS.map(t => <option key={t}>{t}</option>)}
              </select>
              <button style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="p-2 rounded-xl text-slate-400 hover:text-white transition-colors">
                <Bell size={16} />
              </button>
              <button style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="p-2 rounded-xl text-slate-400 hover:text-white transition-colors">
                <Settings size={16} />
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* OVERVIEW TAB */}
            {tab === 'Overview' && (
              <div className="space-y-6 fade-in">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <StatCard label="Your Earnings (All Time)" value={fmt(summary.producerShare)} trend={summary.revenueGrowth} icon={DollarSign} />
                  <StatCard label="Total Views" value={summary.totalViews.toLocaleString()} trend={summary.monthlyGrowth} icon={Eye} color="#3b82f6" />
                  <StatCard label="Gross Revenue" value={fmt(summary.totalRevenue)} icon={TrendingUp} color="#8b5cf6" />
                  <StatCard label="Active Titles" value={producer.titles} sub="films on platform" icon={Film} color="#10b981" />
                </div>

                {/* Revenue chart */}
                <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-white font-bold text-base">Monthly Revenue</h2>
                      <div className="text-slate-400 text-xs">Gross vs Your Share (60%)</div>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="flex items-center gap-1.5"><span style={{ backgroundColor: '#1e2d6b' }} className="w-3 h-1 rounded-full inline-block" />Gross</span>
                      <span className="flex items-center gap-1.5"><span style={{ backgroundColor: '#bb9027' }} className="w-3 h-1 rounded-full inline-block" />Your Share</span>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={monthlyRevenue}>
                      <defs>
                        <linearGradient id="grossGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1e2d6b" stopOpacity={0.6} />
                          <stop offset="95%" stopColor="#1e2d6b" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="shareGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#bb9027" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#bb9027" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e2d6b" />
                      <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tickFormatter={(v) => `₦${v/1000}K`} tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="gross" name="Gross" stroke="#1e2d6b" fill="url(#grossGrad)" strokeWidth={2} />
                      <Area type="monotone" dataKey="share" name="Your Share" stroke="#bb9027" fill="url(#shareGrad)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Title performance */}
                <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5">
                  <h2 className="text-white font-bold text-base mb-4">Performance by Title</h2>
                  <div className="space-y-3">
                    {revenueByTitle.map((t, i) => (
                      <div key={t.title} style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                        className="rounded-xl p-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div style={{ backgroundColor: '#bb9027' }}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-xs flex-shrink-0">
                            {i + 1}
                          </div>
                          <div className="min-w-0">
                            <div className="text-white font-semibold text-sm truncate">{t.title}</div>
                            <div className="text-slate-400 text-xs">{t.views.toLocaleString()} views</div>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div style={{ color: '#bb9027' }} className="font-black text-base">₦{t.share.toLocaleString()}</div>
                          <div className="text-slate-400 text-xs">your share</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* REVENUE TAB */}
            {tab === 'Revenue' && (
              <div className="space-y-6 fade-in">
                <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5">
                  <h2 className="text-white font-bold text-base mb-5">Monthly Revenue Breakdown</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyRevenue}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e2d6b" />
                      <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tickFormatter={(v) => `₦${v/1000}K`} tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="gross" name="Gross" fill="#1e2d6b" radius={[4,4,0,0]} />
                      <Bar dataKey="share" name="Your Share" fill="#bb9027" radius={[4,4,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5">
                  <h2 className="text-white font-bold text-base mb-4">Revenue Split Explained</h2>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { label: 'Your Share (60%)', value: fmt(summary.producerShare), color: '#bb9027', desc: 'Settled within 48 hours via Paystack Split' },
                      { label: 'Cinema+ Share (40%)', value: fmt(summary.cinemaPlus), color: '#3b82f6', desc: 'Platform operations, CDN, DRM, support' },
                      { label: 'Gross Revenue', value: fmt(summary.totalRevenue), color: '#8b5cf6', desc: 'Total consumer payments processed' },
                    ].map(s => (
                      <div key={s.label} style={{ backgroundColor: '#141e48', border: `1px solid ${s.color}30` }}
                        className="rounded-xl p-4 text-center">
                        <div style={{ color: s.color }} className="font-black text-2xl mb-1">{s.value}</div>
                        <div className="text-white font-semibold text-sm mb-1">{s.label}</div>
                        <div className="text-slate-400 text-xs">{s.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* AUDIENCE TAB */}
            {tab === 'Audience' && (
              <div className="space-y-6 fade-in">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* By country */}
                  <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5">
                    <h2 className="text-white font-bold text-base mb-4 flex items-center gap-2">
                      <Users size={16} style={{ color: '#bb9027' }} /> Audience by Country
                    </h2>
                    <div className="space-y-3">
                      {audienceByCountry.map(c => (
                        <div key={c.country} className="flex items-center gap-3">
                          <span className="text-lg">{c.flag}</span>
                          <div className="flex-1">
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-white">{c.country}</span>
                              <span style={{ color: '#bb9027' }} className="font-bold">{c.pct}%</span>
                            </div>
                            <div style={{ backgroundColor: '#1e2d6b' }} className="h-1.5 rounded-full overflow-hidden">
                              <div style={{ width: `${c.pct}%`, backgroundColor: '#bb9027' }} className="h-full rounded-full" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Device split */}
                  <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5">
                    <h2 className="text-white font-bold text-base mb-4">Device Split</h2>
                    <ResponsiveContainer width="100%" height={180}>
                      <PieChart>
                        <Pie data={deviceSplit} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                          dataKey="pct" nameKey="device" paddingAngle={3}>
                          {deviceSplit.map((_, i) => (
                            <Cell key={i} fill={['#bb9027', '#1e2d6b', '#3b82f6'][i]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v) => `${v}%`} contentStyle={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b', borderRadius: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="flex justify-center gap-5 mt-2">
                      {deviceSplit.map((d, i) => (
                        <div key={d.device} className="flex items-center gap-1.5 text-xs">
                          <span style={{ backgroundColor: ['#bb9027', '#1e2d6b', '#3b82f6'][i] }} className="w-2.5 h-2.5 rounded-full" />
                          <span className="text-slate-300">{d.device} {d.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
                  className="rounded-2xl p-5">
                  <h2 className="text-white font-bold text-base mb-3">Diaspora Insight</h2>
                  <div style={{ backgroundColor: 'rgba(187,144,39,0.08)', border: '1px solid rgba(187,144,39,0.2)' }}
                    className="rounded-xl p-4">
                    <div style={{ color: '#bb9027' }} className="font-bold text-base mb-2">
                      46% of your revenue comes from outside Nigeria
                    </div>
                    <div className="text-slate-300 text-sm leading-relaxed">
                      UK and US diaspora audiences pay in GBP/USD via Flutterwave — equivalent to 3–4× the NGN purchasing power. Your films are reaching a high-value global audience.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TRANSACTIONS TAB */}
            {tab === 'Transactions' && (
              <div className="fade-in">
                <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl overflow-hidden">
                  <div style={{ borderBottom: '1px solid #1e2d6b' }} className="px-5 py-4 flex items-center justify-between">
                    <h2 className="text-white font-bold text-base">Recent Transactions</h2>
                    <button style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-white hover:border-yellow-600 transition-colors">
                      <Download size={12} /> Export CSV
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr style={{ backgroundColor: '#141e48' }}>
                          {['Ref', 'Date', 'Film', 'Type', 'Country', 'Gross', 'Your Share'].map(h => (
                            <th key={h} className="text-left px-4 py-3 text-slate-400 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {recentTransactions.map((t, i) => (
                          <tr key={t.id}
                            style={{ borderTop: '1px solid #1e2d6b', backgroundColor: i % 2 === 0 ? 'transparent' : '#141e4820' }}
                            className="hover:bg-slate-800/20 transition-colors">
                            <td className="px-4 py-3 font-mono text-xs" style={{ color: '#bb9027' }}>{t.id}</td>
                            <td className="px-4 py-3 text-slate-400 text-xs whitespace-nowrap">{t.date}</td>
                            <td className="px-4 py-3 text-white text-xs font-medium whitespace-nowrap">{t.film}</td>
                            <td className="px-4 py-3 text-xs">
                              <span style={{ backgroundColor: '#1e2d6b', color: '#94a3b8' }}
                                className="px-2 py-0.5 rounded-md">{t.type}</span>
                            </td>
                            <td className="px-4 py-3 text-slate-300 text-xs whitespace-nowrap">{t.country}</td>
                            <td className="px-4 py-3 text-white text-xs font-semibold whitespace-nowrap">₦{t.gross.toLocaleString()}</td>
                            <td className="px-4 py-3 text-xs font-bold whitespace-nowrap" style={{ color: '#bb9027' }}>₦{t.share.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* STATEMENTS TAB */}
            {tab === 'Statements' && (
              <div className="space-y-4 fade-in">
                <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }} className="rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-white font-bold text-base flex items-center gap-2">
                      <Calendar size={16} style={{ color: '#bb9027' }} /> Monthly Royalty Statements
                    </h2>
                    <div className="text-slate-400 text-xs">Generated on 1st of each month</div>
                  </div>
                  <div className="space-y-3">
                    {royaltyStatements.map(s => (
                      <div key={s.month}
                        style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                        className="rounded-xl p-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div style={{
                            backgroundColor: s.status === 'paid' ? 'rgba(22,163,74,0.15)' : 'rgba(187,144,39,0.15)',
                            border: `1px solid ${s.status === 'paid' ? '#16a34a40' : '#bb902740'}`,
                          }} className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0">
                            {s.status === 'paid'
                              ? <Check size={16} color="#16a34a" />
                              : <span className="text-xs" style={{ color: '#bb9027' }}>●</span>
                            }
                          </div>
                          <div>
                            <div className="text-white font-semibold text-sm">{s.month}</div>
                            <div className="text-slate-400 text-xs">
                              {s.status === 'paid' ? `Settled ${s.date}` : `Processing · Due ${s.date}`}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 flex-shrink-0">
                          <div className="text-right">
                            <div style={{ color: '#bb9027' }} className="font-black text-base">₦{s.share.toLocaleString()}</div>
                            <div className="text-slate-400 text-xs">gross: ₦{s.gross.toLocaleString()}</div>
                          </div>
                          <button style={{ backgroundColor: s.status === 'paid' ? '#1e2d6b' : '#2a2a2a', border: '1px solid #2a3a6b' }}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${s.status === 'paid' ? 'text-white hover:border-yellow-600' : 'text-slate-600 cursor-not-allowed'}`}
                            disabled={s.status !== 'paid'}>
                            <Download size={12} />
                            PDF
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 48hr SLA reminder */}
                <div style={{ backgroundColor: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.2)' }}
                  className="rounded-2xl p-5 flex items-start gap-4">
                  <Check size={20} color="#16a34a" className="flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white font-bold text-sm mb-1">48-Hour Settlement SLA</div>
                    <div className="text-slate-300 text-sm leading-relaxed">
                      Every transaction settles your 60% directly to your Paystack account within 48 hours via Paystack Split API. Cinema+ never holds your money. Monthly statements document every naira.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
