import { useState, useEffect } from 'react';
import { ArrowLeft, Users, MessageCircle, Send, Heart, Share2, Shield, Volume2, Maximize } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { liveEvents } from '../data/mockData';

const MOCK_COMMENTS = [
  { user: 'Temi_Lagos', msg: 'This is INCREDIBLE 🔥🔥', time: '2s ago' },
  { user: 'AdaobiUK', msg: 'Watching from London!! Cinema+ is the best 🇬🇧', time: '5s ago' },
  { user: 'BabaLarry', msg: 'Ali Baba is killing it 😂😂', time: '8s ago' },
  { user: 'NnekaAmerica', msg: 'Just joined from Atlanta! Can everyone see the stream?', time: '12s ago' },
  { user: 'CinemaFan01', msg: '60% straight to the artist 💯 that\'s why I support Cinema+', time: '15s ago' },
  { user: 'JideAbuja', msg: 'Audio is perfect, no buffering 🙌', time: '18s ago' },
  { user: 'KemisOntario', msg: 'Brought the whole family for Group Watch 👨‍👩‍👧‍👦', time: '22s ago' },
];

export default function LiveStream() {
  const navigate = useNavigate();
  const event = liveEvents[0];
  const [viewerCount] = useState(4821 + Math.floor(Math.random() * 200));
  const [comments, setComments] = useState(MOCK_COMMENTS);
  const [newMsg, setNewMsg] = useState('');
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(1249);
  const [tick, setTick] = useState(0);
  const [elapsed, setElapsed] = useState(2847); // start partway in

  // Simulate live comments
  useEffect(() => {
    const dummyComments = [
      { user: 'BlessingPort', msg: 'WOW just WOW 🙌🙌🙌' },
      { user: 'ToluCalgary', msg: 'This is better than being there in person lol' },
      { user: 'EmekaNairobiDiaspora', msg: 'Cinema+ changed the game for us abroad 🌍' },
      { user: 'AbiolaTV', msg: 'Stream quality is flawless 👌' },
      { user: 'NigeriaFilmFan', msg: 'Who else is watching from Toronto? 🇨🇦' },
    ];
    const interval = setInterval(() => {
      const comment = dummyComments[Math.floor(Math.random() * dummyComments.length)];
      setComments(c => [{ ...comment, time: 'just now' }, ...c].slice(0, 20));
      setTick(t => t + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Tick elapsed time
  useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const fmt = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return h > 0 ? `${h}:${m.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}` : `${m}:${sec.toString().padStart(2,'0')}`;
  };

  const sendComment = (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;
    setComments(c => [{ user: 'You', msg: newMsg, time: 'just now' }, ...c].slice(0, 20));
    setNewMsg('');
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#050c1a' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#0a1128', borderBottom: '1px solid #1e2d6b' }}
        className="flex items-center justify-between px-4 py-3 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/live')} className="text-slate-400 hover:text-white">
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="text-white font-bold text-sm">{event.title}</div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 pulse-dot" />
              <span className="text-red-400 text-xs font-bold">LIVE</span>
              <span className="text-slate-400 text-xs">· {fmt(elapsed)}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs">
            <Users size={13} />
            <span>{(viewerCount + tick).toLocaleString()} watching</span>
          </div>
          <div style={{ backgroundColor: 'rgba(187,144,39,0.15)', border: '1px solid rgba(187,144,39,0.3)' }}
            className="flex items-center gap-1.5 px-2 py-1 rounded-full">
            <Shield size={11} style={{ color: '#bb9027' }} />
            <span style={{ color: '#bb9027' }} className="text-xs font-bold">DRM</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Stream area */}
        <div className="flex-1 flex flex-col">
          {/* Video */}
          <div className="relative flex items-center justify-center flex-1"
            style={{ background: 'linear-gradient(135deg, #000, #0a1128, #141e48)', minHeight: 320 }}>
            {/* Watermark */}
            <div className="absolute top-4 right-4 opacity-20 text-white text-xs font-mono pointer-events-none select-none">
              WM:EVT01·{Date.now().toString(36).toUpperCase().slice(-6)}
            </div>

            {/* Simulated live stage */}
            <div className="text-center relative z-10">
              <div className="text-7xl mb-4 animate-pulse">🎤</div>
              <div className="text-white font-bold text-lg mb-1">{event.title}</div>
              <div style={{ color: '#bb9027' }} className="text-sm font-semibold">{event.subtitle}</div>
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-red-400 text-sm font-bold">LIVE</span>
                <span className="text-slate-400 text-sm">· AWS IVS · BunnyCDN Africa</span>
              </div>
            </div>

            {/* Controls overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button className="text-white hover:text-yellow-400 transition-colors">
                  <Volume2 size={18} />
                </button>
                <div className="text-white text-xs bg-black/60 px-2 py-1 rounded-lg">
                  {fmt(elapsed)} · LIVE
                </div>
              </div>
              <button className="text-white hover:text-yellow-400 transition-colors">
                <Maximize size={18} />
              </button>
            </div>
          </div>

          {/* Event info strip */}
          <div style={{ backgroundColor: '#0d1535', borderTop: '1px solid #1e2d6b' }} className="px-4 py-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-bold text-sm">{event.title}</div>
                <div className="text-slate-400 text-xs">{event.venue} · {event.date}</div>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => { setLiked(!liked); setLikeCount(n => liked ? n - 1 : n + 1); }}
                  className="flex items-center gap-1.5 text-sm"
                  style={{ color: liked ? '#ef4444' : '#94a3b8' }}>
                  <Heart size={16} fill={liked ? '#ef4444' : 'none'} />
                  {likeCount.toLocaleString()}
                </button>
                <button className="text-slate-400 hover:text-white">
                  <Share2 size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Live chat */}
        <div style={{ backgroundColor: '#0a1128', borderLeft: '1px solid #1e2d6b', width: 320 }}
          className="hidden lg:flex flex-col flex-shrink-0">
          <div style={{ borderBottom: '1px solid #1e2d6b' }} className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle size={16} style={{ color: '#bb9027' }} />
              <span className="text-white text-sm font-bold">Live Chat</span>
            </div>
            <span className="text-slate-400 text-xs">{(viewerCount + tick).toLocaleString()} viewers</span>
          </div>

          {/* Comments */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 flex flex-col-reverse">
            {comments.map((c, i) => (
              <div key={i} className="text-sm fade-in">
                <span style={{ color: '#bb9027' }} className="font-bold text-xs">{c.user} </span>
                <span className="text-slate-300 text-xs">{c.msg}</span>
              </div>
            ))}
          </div>

          {/* Chat input */}
          <div style={{ borderTop: '1px solid #1e2d6b' }} className="p-3">
            <form onSubmit={sendComment} className="flex gap-2">
              <input value={newMsg} onChange={(e) => setNewMsg(e.target.value)}
                placeholder="Say something..."
                style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="flex-1 px-3 py-2 rounded-xl text-white text-xs outline-none placeholder-slate-600"
              />
              <button type="submit" style={{ backgroundColor: '#bb9027' }}
                className="px-3 py-2 rounded-xl hover:opacity-90 transition-opacity">
                <Send size={13} color="white" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
