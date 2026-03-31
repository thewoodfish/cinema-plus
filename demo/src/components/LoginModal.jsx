import { useState } from 'react';
import { X, Eye, EyeOff, Check, ArrowLeft, Mail } from 'lucide-react';

// mode: 'login' | 'signup' | 'forgot' | 'forgot_sent' | 'success'
export default function LoginModal({ onClose, onSuccess }) {
  const [mode, setMode] = useState('login');
  const [showPw, setShowPw] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [pw, setPw] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMode('success');
      setTimeout(() => onSuccess({ name: name || email.split('@')[0], email }), 1200);
    }, 1400);
  };

  const handleForgot = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setMode('forgot_sent'); }, 1200);
  };

  if (mode === 'success') return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
        className="rounded-2xl p-8 flex flex-col items-center gap-4 w-full max-w-sm text-center fade-in">
        <div style={{ backgroundColor: '#16a34a' }} className="w-14 h-14 rounded-full flex items-center justify-center">
          <Check size={28} color="white" strokeWidth={3} />
        </div>
        <div className="text-white font-bold text-lg">Welcome to Cinema+</div>
        <div className="text-slate-400 text-sm">Africa's post-cinema revenue infrastructure</div>
      </div>
    </div>
  );

  if (mode === 'forgot_sent') return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
        className="rounded-2xl w-full max-w-sm fade-in overflow-hidden"
        onClick={(e) => e.stopPropagation()}>
        <div style={{ borderBottom: '1px solid #1e2d6b' }} className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div style={{ background: 'linear-gradient(135deg, #bb9027, #f0c84a)', color: '#141e48' }}
              className="w-7 h-7 rounded-lg flex items-center justify-center font-black text-xs">C+</div>
            <span className="text-white font-bold">Cinema<span style={{ color: '#bb9027' }}>+</span></span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-8 flex flex-col items-center gap-4 text-center">
          <div style={{ backgroundColor: 'rgba(187,144,39,0.15)', border: '1px solid rgba(187,144,39,0.3)' }}
            className="w-14 h-14 rounded-full flex items-center justify-center">
            <Mail size={26} style={{ color: '#bb9027' }} />
          </div>
          <div>
            <div className="text-white font-bold text-base mb-1">Check your inbox</div>
            <div className="text-slate-400 text-sm leading-relaxed">
              We've sent a password reset link to<br />
              <span className="text-white font-semibold">{email || 'your email'}</span>
            </div>
          </div>
          <div style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
            className="w-full rounded-xl p-3 text-xs text-slate-400 text-left space-y-1.5">
            <div>• Link expires in <span className="text-white">30 minutes</span></div>
            <div>• Check spam if not in inbox</div>
            <div>• Only one reset link is active at a time</div>
          </div>
          <button onClick={() => setMode('login')}
            style={{ backgroundColor: '#bb9027' }}
            className="w-full py-3 rounded-xl text-white font-bold hover:opacity-90 transition-opacity">
            Back to Sign In
          </button>
          <button onClick={() => { setMode('forgot'); setLoading(false); }}
            className="text-slate-400 text-sm hover:text-white transition-colors">
            Didn't receive it? Resend
          </button>
        </div>
      </div>
    </div>
  );

  if (mode === 'forgot') return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
        className="rounded-2xl w-full max-w-sm fade-in overflow-hidden"
        onClick={(e) => e.stopPropagation()}>
        <div style={{ borderBottom: '1px solid #1e2d6b' }} className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <button onClick={() => setMode('login')} className="text-slate-400 hover:text-white mr-1">
              <ArrowLeft size={16} />
            </button>
            <span className="text-white font-bold text-sm">Reset Password</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-6">
          <p className="text-slate-400 text-sm mb-5 leading-relaxed">
            Enter your email address and we'll send you a link to reset your password.
          </p>
          <form onSubmit={handleForgot} className="space-y-4">
            <div>
              <label className="text-slate-400 text-xs block mb-1">Email Address</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none focus:border-yellow-600 transition-colors placeholder-slate-600"
              />
            </div>
            <button type="submit" disabled={loading}
              style={{ backgroundColor: '#bb9027' }}
              className="w-full py-3 rounded-xl text-white font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              {loading
                ? <div className="w-5 h-5 rounded-full border-2 border-t-white border-yellow-200/40 animate-spin" />
                : <><Mail size={15} /> Send Reset Link</>
              }
            </button>
          </form>
          <p className="text-slate-500 text-xs text-center mt-4">
            Remembered it? <button onClick={() => setMode('login')} className="text-yellow-500 hover:text-yellow-400">Back to sign in</button>
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
        className="rounded-2xl w-full max-w-sm fade-in overflow-hidden"
        onClick={(e) => e.stopPropagation()}>

        <div style={{ borderBottom: '1px solid #1e2d6b' }} className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div style={{ background: 'linear-gradient(135deg, #bb9027, #f0c84a)', color: '#141e48' }}
              className="w-7 h-7 rounded-lg flex items-center justify-center font-black text-xs">C+</div>
            <span className="text-white font-bold">Cinema<span style={{ color: '#bb9027' }}>+</span></span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={18} /></button>
        </div>

        <div className="p-6">
          <div style={{ backgroundColor: '#141e48' }} className="flex rounded-xl p-1 mb-5 gap-1">
            <button onClick={() => setMode('login')}
              style={{ backgroundColor: mode === 'login' ? '#1e2d6b' : 'transparent' }}
              className="flex-1 py-2 rounded-lg text-xs font-semibold text-white transition-colors">Sign In</button>
            <button onClick={() => setMode('signup')}
              style={{ backgroundColor: mode === 'signup' ? '#1e2d6b' : 'transparent' }}
              className="flex-1 py-2 rounded-lg text-xs font-semibold text-white transition-colors">Create Account</button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <div>
                <label className="text-slate-400 text-xs block mb-1">Full Name</label>
                <input required value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Temi Adeleke"
                  style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                  className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none focus:border-yellow-600 transition-colors placeholder-slate-600"
                />
              </div>
            )}
            <div>
              <label className="text-slate-400 text-xs block mb-1">Email or Phone</label>
              <input required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder={mode === 'login' ? 'you@example.com or +234...' : 'your@email.com'}
                style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none focus:border-yellow-600 transition-colors placeholder-slate-600"
              />
            </div>
            <div className="relative">
              <label className="text-slate-400 text-xs block mb-1">Password</label>
              <input required value={pw} onChange={(e) => setPw(e.target.value)}
                type={showPw ? 'text' : 'password'} placeholder="••••••••"
                style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none focus:border-yellow-600 transition-colors placeholder-slate-600 pr-10"
              />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-3 bottom-2.5 text-slate-400 hover:text-white">
                {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>

            <button type="submit" disabled={loading}
              style={{ backgroundColor: '#bb9027' }}
              className="w-full py-3 rounded-xl text-white font-bold hover:opacity-90 transition-opacity mt-1 flex items-center justify-center">
              {loading
                ? <div className="w-5 h-5 rounded-full border-2 border-t-white border-yellow-200/40 animate-spin" />
                : mode === 'login' ? 'Sign In' : 'Create Account'
              }
            </button>
          </form>

          {mode === 'login' && (
            <p className="text-slate-500 text-xs text-center mt-3">
              Forgot password?{' '}
              <button onClick={() => setMode('forgot')} className="text-yellow-500 hover:text-yellow-400 transition-colors">
                Reset via email
              </button>
            </p>
          )}

          <div className="mt-4 pt-4" style={{ borderTop: '1px solid #1e2d6b' }}>
            <div className="text-slate-500 text-xs text-center mb-3">Or continue with</div>
            <div className="flex gap-2">
              <button style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="flex-1 py-2 rounded-xl text-white text-xs font-medium hover:border-slate-500 transition-colors">
                🇬 Google
              </button>
              <button style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="flex-1 py-2 rounded-xl text-white text-xs font-medium hover:border-slate-500 transition-colors">
                📱 Phone OTP
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
