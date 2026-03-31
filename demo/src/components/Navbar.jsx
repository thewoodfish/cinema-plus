import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, ChevronDown, User, LogOut, Film } from 'lucide-react';

export default function Navbar({ currency, onCurrencyToggle, user, onLogin, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [avatarOpen, setAvatarOpen] = useState(false);
  const avatarRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  // Close avatar dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target)) {
        setAvatarOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <nav style={{ backgroundColor: '#0a1128', borderBottom: '1px solid #1e2d6b' }}
      className="sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div style={{ background: 'linear-gradient(135deg, #bb9027, #f0c84a)', color: '#141e48' }}
            className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm">
            C+
          </div>
          <span className="font-bold text-white text-lg hidden sm:block">Cinema<span style={{ color: '#bb9027' }}>+</span></span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-white' : 'text-slate-400 hover:text-white'}`}>Films</Link>
          <Link to="/live" className={`text-sm font-medium transition-colors flex items-center gap-1.5 ${isActive('/live') ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
            <span className="w-2 h-2 rounded-full bg-red-500 pulse-dot inline-block" />
            Live Events
          </Link>
          <Link to="/dashboard" className={`text-sm font-medium transition-colors ${isActive('/dashboard') ? 'text-white' : 'text-slate-400 hover:text-white'}`}>Producer Hub</Link>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Currency toggle */}
          <button
            onClick={onCurrencyToggle}
            data-currency-toggle
            style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white hover:border-yellow-400 transition-colors">
            {currency === 'NGN' ? '₦ NGN' : '$ USD'}
            <ChevronDown size={12} />
          </button>

          {/* Search */}
          {searchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                autoFocus value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search films..."
                style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="text-sm text-white px-3 py-1.5 rounded-l-full outline-none w-40 placeholder-slate-500"
              />
              <button type="submit" style={{ backgroundColor: '#bb9027' }}
                className="px-3 py-1.5 rounded-r-full text-white">
                <Search size={14} />
              </button>
              <button type="button" onClick={() => setSearchOpen(false)} className="ml-2 text-slate-400 hover:text-white">
                <X size={16} />
              </button>
            </form>
          ) : (
            <button onClick={() => setSearchOpen(true)} className="text-slate-400 hover:text-white transition-colors">
              <Search size={18} />
            </button>
          )}

          {/* User avatar / dropdown */}
          {user ? (
            <div className="relative" ref={avatarRef}>
              <button
                onClick={() => setAvatarOpen(!avatarOpen)}
                style={{ backgroundColor: '#bb9027' }}
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white hover:opacity-90 transition-opacity">
                {user.name[0].toUpperCase()}
              </button>

              {avatarOpen && (
                <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
                  className="absolute right-0 top-10 rounded-2xl shadow-2xl w-52 overflow-hidden fade-in z-50">
                  {/* User info header */}
                  <div style={{ borderBottom: '1px solid #1e2d6b' }} className="px-4 py-3">
                    <div className="text-white font-bold text-sm truncate">{user.name}</div>
                    <div className="text-slate-400 text-xs truncate">{user.email || 'viewer account'}</div>
                  </div>
                  {/* Menu items */}
                  <div className="py-1.5">
                    <Link to="/profile"
                      onClick={() => setAvatarOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-sm">
                      <User size={15} className="text-slate-400" />
                      My Profile
                    </Link>
                    <Link to="/profile"
                      onClick={() => setAvatarOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-sm">
                      <Film size={15} className="text-slate-400" />
                      My Films
                    </Link>
                  </div>
                  <div style={{ borderTop: '1px solid #1e2d6b' }} className="py-1.5">
                    <button
                      onClick={() => { onLogout(); setAvatarOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:text-red-400 hover:bg-red-500/5 transition-colors text-sm text-left">
                      <LogOut size={15} className="text-slate-400" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button onClick={onLogin}
              style={{ backgroundColor: '#bb9027' }}
              className="hidden sm:block px-4 py-1.5 rounded-full text-sm font-bold text-white hover:opacity-90 transition-opacity">
              Sign In
            </button>
          )}

          {/* Mobile menu toggle */}
          <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div style={{ backgroundColor: '#0d1535', borderTop: '1px solid #1e2d6b' }} className="md:hidden px-4 py-4 space-y-1">
          <Link to="/" onClick={() => setMobileOpen(false)} className="block text-sm text-slate-300 hover:text-white py-2 px-2 rounded-lg hover:bg-white/5 transition-colors">Films</Link>
          <Link to="/live" onClick={() => setMobileOpen(false)} className="block text-sm text-slate-300 hover:text-white py-2 px-2 rounded-lg hover:bg-white/5 transition-colors">Live Events</Link>
          <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block text-sm text-slate-300 hover:text-white py-2 px-2 rounded-lg hover:bg-white/5 transition-colors">Producer Hub</Link>
          {user && (
            <Link to="/profile" onClick={() => setMobileOpen(false)} className="block text-sm text-slate-300 hover:text-white py-2 px-2 rounded-lg hover:bg-white/5 transition-colors">My Profile</Link>
          )}
          <div className="flex items-center justify-between pt-3 mt-2" style={{ borderTop: '1px solid #1e2d6b' }}>
            <button onClick={onCurrencyToggle} style={{ backgroundColor: '#141e48' }}
              className="px-3 py-1.5 rounded-full text-xs font-bold text-white border border-slate-700">
              {currency === 'NGN' ? '₦ NGN' : '$ USD'}
            </button>
            {!user
              ? <button onClick={() => { onLogin(); setMobileOpen(false); }} style={{ backgroundColor: '#bb9027' }}
                  className="px-4 py-1.5 rounded-full text-sm font-bold text-white">Sign In</button>
              : <button onClick={() => { onLogout(); setMobileOpen(false); }} className="text-red-400 text-sm font-semibold px-3 py-1.5">Sign Out</button>
            }
          </div>
        </div>
      )}
    </nav>
  );
}
