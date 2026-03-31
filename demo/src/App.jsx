import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import Navbar from './components/Navbar';
import LoginModal from './components/LoginModal';
import Home from './pages/Home';
import FilmDetail from './pages/FilmDetail';
import LiveEvents from './pages/LiveEvents';
import LiveStream from './pages/LiveStream';
import ProducerDashboard from './pages/ProducerDashboard';
import Profile from './pages/Profile';

export default function App() {
  const [currency, setCurrency] = useState('NGN');
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  const handleCurrencyToggle = () => {
    setCurrency(c => c === 'NGN' ? 'USD' : 'NGN');
  };

  return (
    <BrowserRouter>
      <div style={{ backgroundColor: '#0a1128', minHeight: '100vh' }}>
        <Navbar
          currency={currency}
          onCurrencyToggle={handleCurrencyToggle}
          user={user}
          onLogin={() => setShowLogin(true)}
          onLogout={() => setUser(null)}
        />

        <Routes>
          <Route path="/" element={<Home currency={currency} />} />
          <Route path="/film/:id" element={
            <FilmDetail currency={currency} user={user} onLogin={() => setShowLogin(true)} />
          } />
          <Route path="/live" element={<LiveEvents currency={currency} />} />
          <Route path="/live/stream/:id" element={<LiveStream />} />
          <Route path="/dashboard" element={<ProducerDashboard />} />
          <Route path="/profile" element={
            user
              ? <Profile user={user} onLogout={() => setUser(null)} />
              : <div className="min-h-screen flex items-center justify-center flex-col gap-4">
                  <div className="text-slate-400">Sign in to view your profile</div>
                  <button onClick={() => setShowLogin(true)} style={{ backgroundColor: '#bb9027' }}
                    className="px-6 py-2.5 rounded-full text-white font-bold">Sign In</button>
                </div>
          } />
        </Routes>

        {/* Footer */}
        <footer style={{ backgroundColor: '#0d1535', borderTop: '1px solid #1e2d6b' }} className="mt-10 py-10">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div style={{ background: 'linear-gradient(135deg, #bb9027, #f0c84a)', color: '#141e48' }}
                    className="w-7 h-7 rounded-lg flex items-center justify-center font-black text-xs">C+</div>
                  <span className="text-white font-bold">Cinema<span style={{ color: '#bb9027' }}>+</span></span>
                </div>
                <div className="text-slate-400 text-xs max-w-xs">Africa's post-cinema revenue infrastructure. 60% to creators, settled in 48 hours.</div>
              </div>
              <div className="flex flex-wrap gap-6 text-xs text-slate-400">
                <span>Cinema+ Ltd · Ibadan, Nigeria</span>
                <span>NDPR Compliant</span>
                <span>NFVCB Registered</span>
                <span style={{ color: '#bb9027' }}>hello@cinemaplus.ng</span>
              </div>
            </div>
            <div style={{ borderTop: '1px solid #1e2d6b' }} className="mt-6 pt-6 text-center text-slate-500 text-xs">
              © 2025 Cinema+ Ltd. All rights reserved. Powered by Paystack · Flutterwave · AWS IVS
            </div>
          </div>
        </footer>

        {showLogin && (
          <LoginModal
            onClose={() => setShowLogin(false)}
            onSuccess={(userData) => {
              setUser(userData);
              setShowLogin(false);
            }}
          />
        )}
      </div>
    </BrowserRouter>
  );
}
