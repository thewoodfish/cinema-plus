import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Play, Star, Clock, Calendar, Users, ArrowLeft, Share2, Heart } from 'lucide-react';
import { films } from '../data/mockData';
import CheckoutModal from '../components/CheckoutModal';
import VideoPlayer from '../pages/VideoPlayer';

const POSTER_COLORS = [
  ['#141e48', '#1e2d6b'],
  ['#1a1a2e', '#16213e'],
  ['#0f3460', '#533483'],
  ['#1b1b2f', '#162447'],
  ['#2c003e', '#1b1b2f'],
  ['#0d0d0d', '#141e48'],
];

export default function FilmDetail({ currency, user, onLogin }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const film = films.find(f => f.id === parseInt(id));
  const [showCheckout, setShowCheckout] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(false);

  if (!film) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-slate-400 text-lg mb-4">Film not found</div>
        <Link to="/" style={{ backgroundColor: '#bb9027' }} className="px-6 py-2 rounded-full text-white font-bold">Back to Films</Link>
      </div>
    </div>
  );

  if (playing) return <VideoPlayer film={film} onBack={() => setPlaying(false)} />;

  const idx = film.id % POSTER_COLORS.length;
  const [c1, c2] = POSTER_COLORS[idx];
  const isNGN = currency === 'NGN';

  const related = films.filter(f => f.id !== film.id && f.genre.some(g => film.genre.includes(g))).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero backdrop */}
      <div className="relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${c1}, ${c2})`, minHeight: 420 }}>
        <div style={{ background: 'radial-gradient(circle at 20% 50%, rgba(187,144,39,0.1) 0%, transparent 60%)' }} className="absolute inset-0" />

        <div className="max-w-7xl mx-auto px-4 py-8 relative">
          {/* Back */}
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm">Back</span>
          </button>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Poster */}
            <div className="flex-shrink-0">
              <div className="w-48 md:w-56 rounded-2xl overflow-hidden shadow-2xl aspect-[2/3] flex flex-col items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${c2}, ${c1})`, border: '2px solid rgba(187,144,39,0.3)' }}>
                <div style={{ backgroundColor: 'rgba(187,144,39,0.2)', border: '2px solid #bb9027' }}
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-3">
                  <Play size={28} fill="#bb9027" color="#bb9027" />
                </div>
                <div className="text-white font-bold text-sm text-center px-4">{film.title}</div>
                <div className="text-slate-400 text-xs mt-1">{film.year}</div>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              {/* Badge */}
              {film.badge && (
                <div className="inline-block mb-3">
                  <span style={{ backgroundColor: film.badge === 'HOT' ? '#ef4444' : film.badge === 'NEW' ? '#bb9027' : '#3b82f6' }}
                    className="text-white text-xs font-black px-3 py-1 rounded-full tracking-wide">
                    {film.badge}
                  </span>
                </div>
              )}

              <h1 className="text-white font-black text-3xl md:text-4xl mb-2">{film.title}</h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
                <span style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} className="px-2 py-0.5 rounded text-slate-300 text-xs">{film.rating}</span>
                <span className="text-slate-400 flex items-center gap-1"><Clock size={13} />{film.runtime}</span>
                <span className="text-slate-400 flex items-center gap-1"><Calendar size={13} />{film.year}</span>
                <span className="flex items-center gap-1"><Star size={13} fill="#f59e0b" color="#f59e0b" /><span className="text-white font-bold">{film.rating_score}</span></span>
                <span className="text-slate-400 flex items-center gap-1"><Users size={13} />{film.views.toLocaleString()} views</span>
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-4">
                {film.genre.map(g => (
                  <span key={g} style={{ backgroundColor: 'rgba(187,144,39,0.15)', border: '1px solid rgba(187,144,39,0.3)', color: '#bb9027' }}
                    className="px-3 py-1 rounded-full text-xs font-semibold">{g}</span>
                ))}
              </div>

              <p className="text-slate-300 text-base leading-relaxed mb-4 max-w-2xl">{film.synopsis}</p>

              <div className="text-slate-400 text-sm mb-6">
                <span className="text-slate-500">Director: </span><span className="text-white">{film.director}</span>
                <span className="mx-3">·</span>
                <span className="text-slate-500">Producer: </span><span className="text-white">{film.producer}</span>
              </div>

              {/* Cast */}
              <div className="mb-6">
                <div className="text-slate-500 text-xs mb-2 uppercase tracking-wider">Cast</div>
                <div className="flex flex-wrap gap-2">
                  {film.cast.map(c => (
                    <span key={c} style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                      className="px-3 py-1 rounded-full text-white text-xs">{c}</span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                <button onClick={() => user ? setShowCheckout(true) : onLogin()}
                  style={{ backgroundColor: '#bb9027' }}
                  className="flex items-center gap-2 px-6 py-3 rounded-full text-white font-bold hover:opacity-90 transition-opacity">
                  <Play size={16} fill="white" />
                  Rent for {isNGN ? `₦${film.rentalNGN.toLocaleString()}` : `$${film.rentalUSD.toFixed(2)}`}
                </button>
                <button onClick={() => user ? setShowCheckout(true) : onLogin()}
                  style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)' }}
                  className="px-6 py-3 rounded-full text-white font-semibold hover:bg-white/15 transition-colors">
                  Buy {isNGN ? `₦${film.purchaseNGN.toLocaleString()}` : `$${film.purchaseUSD.toFixed(2)}`}
                </button>
                <button onClick={() => setLiked(!liked)}
                  style={{ backgroundColor: liked ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.08)', border: `1px solid ${liked ? '#ef4444' : 'rgba(255,255,255,0.2)'}` }}
                  className="px-4 py-3 rounded-full transition-all">
                  <Heart size={16} fill={liked ? '#ef4444' : 'none'} color={liked ? '#ef4444' : 'white'} />
                </button>
                <button style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)' }}
                  className="px-4 py-3 rounded-full hover:bg-white/15 transition-colors">
                  <Share2 size={16} color="white" />
                </button>
              </div>

              {/* Creator value prop */}
              <div style={{ backgroundColor: 'rgba(187,144,39,0.1)', border: '1px solid rgba(187,144,39,0.25)' }}
                className="mt-5 rounded-xl p-3 flex items-center gap-3 max-w-lg">
                <div style={{ color: '#bb9027' }} className="text-2xl">💸</div>
                <div className="text-sm">
                  <span style={{ color: '#bb9027' }} className="font-bold">60% goes to {film.producer}</span>
                  <span className="text-slate-400"> — settled within 48 hours via Paystack Split</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trailer */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-white font-bold text-xl mb-5">Trailer</h2>
        <div className="relative rounded-2xl overflow-hidden" style={{ paddingBottom: '42%', maxWidth: 800 }}>
          <div className="absolute inset-0 flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}>
            <button onClick={() => user ? setShowCheckout(true) : onLogin()}
              className="flex flex-col items-center gap-3 group">
              <div style={{ backgroundColor: '#bb9027' }}
                className="w-20 h-20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                <Play size={32} fill="white" color="white" />
              </div>
              <span className="text-white text-sm font-semibold">Watch Trailer</span>
            </button>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 pb-12">
          <h2 className="text-white font-bold text-xl mb-5">You Might Also Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map(f => (
              <Link key={f.id} to={`/film/${f.id}`} className="film-card block group">
                <div className="relative overflow-hidden rounded-xl aspect-[2/3]"
                  style={{ background: `linear-gradient(135deg, ${POSTER_COLORS[f.id % POSTER_COLORS.length][0]}, ${POSTER_COLORS[f.id % POSTER_COLORS.length][1]})` }}>
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-3">
                    <Play size={16} fill="#bb9027" color="#bb9027" className="mb-2" />
                    <div className="text-white font-semibold text-xs text-center leading-tight">{f.title}</div>
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div style={{ backgroundColor: '#bb9027' }} className="w-10 h-10 rounded-full flex items-center justify-center">
                      <Play size={16} fill="white" color="white" />
                    </div>
                  </div>
                </div>
                <div className="mt-2 text-white text-xs font-semibold truncate">{f.title}</div>
                <div style={{ color: '#bb9027' }} className="text-xs">Rent {isNGN ? `₦${f.rentalNGN.toLocaleString()}` : `$${f.rentalUSD}`}</div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {showCheckout && (
        <CheckoutModal
          film={film}
          currency={currency}
          onClose={() => setShowCheckout(false)}
          onSuccess={() => { setShowCheckout(false); setPlaying(true); }}
        />
      )}
    </div>
  );
}
