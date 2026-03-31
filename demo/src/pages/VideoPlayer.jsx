import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Settings, Volume2, Maximize, Pause, Play, SkipForward, SkipBack, Shield } from 'lucide-react';

export default function VideoPlayer({ film, onBack }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [volume, setVolume] = useState(80);
  const [quality, setQuality] = useState('1080p');
  const [showSettings, setShowSettings] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const controlsTimer = useRef(null);
  const progressTimer = useRef(null);

  const totalSecs = 6900; // ~115 min

  useEffect(() => {
    if (playing) {
      progressTimer.current = setInterval(() => {
        setElapsed(e => {
          const next = e + 1;
          setProgress((next / totalSecs) * 100);
          return next;
        });
      }, 1000);
    } else {
      clearInterval(progressTimer.current);
    }
    return () => clearInterval(progressTimer.current);
  }, [playing]);

  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(controlsTimer.current);
    if (playing) {
      controlsTimer.current = setTimeout(() => setShowControls(false), 3000);
    }
  };

  const fmt = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col" onMouseMove={handleMouseMove}>
      {/* Simulated video area */}
      <div className="flex-1 relative flex items-center justify-center cursor-pointer"
        onClick={() => setPlaying(!playing)}>
        {/* Fake "video" backdrop */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #000 0%, #0a1128 40%, #141e48 80%, #000 100%)' }}>
          {/* Simulated film grain */}
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")', backgroundSize: '200px 200px' }} />
        </div>

        {/* Film title watermark (forensic watermarking simulation) */}
        <div className="absolute top-8 right-8 opacity-20 text-white text-xs font-mono pointer-events-none select-none">
          WM:{film.id}·{Date.now().toString(36).toUpperCase()}
        </div>

        {/* DRM badge */}
        <div className="absolute top-8 left-8 flex items-center gap-1.5 opacity-60 pointer-events-none">
          <Shield size={12} color="#bb9027" />
          <span className="text-xs font-mono" style={{ color: '#bb9027' }}>DRM PROTECTED</span>
        </div>

        {/* Center content */}
        <div className="relative z-10 text-center">
          {!playing ? (
            <div className="flex flex-col items-center gap-4">
              <div style={{ backgroundColor: 'rgba(187,144,39,0.9)' }}
                className="w-24 h-24 rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform">
                <Play size={40} fill="white" color="white" />
              </div>
              <div>
                <div className="text-white font-bold text-2xl">{film.title}</div>
                <div className="text-slate-400 text-sm mt-1">{film.runtime} · {film.year}</div>
              </div>
              <div style={{ backgroundColor: 'rgba(0,0,0,0.6)', border: '1px solid rgba(187,144,39,0.3)' }}
                className="px-4 py-2 rounded-full text-xs text-slate-300 flex items-center gap-2">
                <Shield size={12} style={{ color: '#bb9027' }} />
                Widevine DRM Active · Watermarked Stream
              </div>
            </div>
          ) : (
            <div style={{ color: '#bb9027' }} className="text-lg font-bold">▶ Now Playing</div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className={`transition-all duration-300 ${showControls || !playing ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.95), transparent)' }}>

        {/* Progress bar */}
        <div className="px-6 pt-4">
          <div className="flex items-center gap-3 text-xs text-slate-400 mb-2">
            <span>{fmt(elapsed)}</span>
            <div className="flex-1 relative h-1 rounded-full bg-slate-700 cursor-pointer"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = (e.clientX - rect.left) / rect.width;
                setProgress(pct * 100);
                setElapsed(Math.floor(pct * totalSecs));
              }}>
              <div style={{ width: `${progress}%`, backgroundColor: '#bb9027' }}
                className="h-full rounded-full transition-all relative">
                <div style={{ backgroundColor: '#bb9027' }}
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full shadow-lg" />
              </div>
            </div>
            <span>{film.runtime}</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="px-6 pb-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="text-slate-400 hover:text-white transition-colors">
              <ArrowLeft size={20} />
            </button>
            <button className="text-slate-400 hover:text-white transition-colors" onClick={() => setElapsed(e => Math.max(0, e - 10))}>
              <SkipBack size={20} />
            </button>
            <button onClick={() => setPlaying(!playing)}
              style={{ backgroundColor: '#bb9027' }}
              className="w-11 h-11 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity">
              {playing ? <Pause size={18} fill="white" color="white" /> : <Play size={18} fill="white" color="white" />}
            </button>
            <button className="text-slate-400 hover:text-white transition-colors" onClick={() => setElapsed(e => Math.min(totalSecs, e + 10))}>
              <SkipForward size={20} />
            </button>
            <div className="flex items-center gap-2">
              <Volume2 size={16} className="text-slate-400" />
              <input type="range" min={0} max={100} value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="w-20 accent-yellow-500 h-1" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-white text-sm font-bold">{film.title}</div>
            <div className="relative">
              <button onClick={() => setShowSettings(!showSettings)}
                className="text-slate-400 hover:text-white transition-colors">
                <Settings size={18} />
              </button>
              {showSettings && (
                <div style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                  className="absolute bottom-8 right-0 rounded-xl p-3 w-40 shadow-2xl">
                  <div className="text-slate-400 text-xs mb-2 uppercase tracking-wider">Quality</div>
                  {['4K', '1080p', '720p', '480p'].map(q => (
                    <button key={q} onClick={() => { setQuality(q); setShowSettings(false); }}
                      className={`w-full text-left px-2 py-1.5 rounded-lg text-sm transition-colors ${quality === q ? 'text-yellow-400 font-bold' : 'text-slate-300 hover:text-white'}`}>
                      {q} {quality === q && '✓'}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button className="text-slate-400 hover:text-white transition-colors">
              <Maximize size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
