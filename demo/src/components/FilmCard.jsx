import { Link } from 'react-router-dom';
import { Star, Play } from 'lucide-react';

const GENRE_COLORS = {
  Drama: '#3b82f6',
  Comedy: '#f59e0b',
  Thriller: '#ef4444',
  Crime: '#dc2626',
  Romance: '#ec4899',
  Action: '#f97316',
};

const POSTER_COLORS = [
  ['#141e48', '#1e2d6b'],
  ['#1a1a2e', '#16213e'],
  ['#0f3460', '#533483'],
  ['#1b1b2f', '#162447'],
  ['#2c003e', '#1b1b2f'],
  ['#0d0d0d', '#141e48'],
];

export default function FilmCard({ film, currency, compact = false }) {
  const idx = film.id % POSTER_COLORS.length;
  const [c1, c2] = POSTER_COLORS[idx];

  const price = currency === 'NGN'
    ? `₦${film.rentalNGN.toLocaleString()}`
    : `$${film.rentalUSD.toFixed(2)}`;

  return (
    <Link to={`/film/${film.id}`} className="film-card block group">
      {/* Poster */}
      <div className="relative overflow-hidden rounded-xl aspect-[2/3]"
        style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}>
        {/* Fake poster art */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
          <div className="w-12 h-12 rounded-full mb-3 flex items-center justify-center"
            style={{ backgroundColor: 'rgba(187,144,39,0.3)', border: '2px solid #bb9027' }}>
            <Play size={20} fill="#bb9027" color="#bb9027" />
          </div>
          <div className="text-center">
            <div className="text-white font-bold text-sm leading-tight">{film.title}</div>
            <div className="text-slate-400 text-xs mt-1">{film.year}</div>
          </div>
        </div>

        {/* Badge */}
        {film.badge && (
          <div className="absolute top-2 left-2">
            <span style={{ backgroundColor: film.badge === 'HOT' ? '#ef4444' : film.badge === 'NEW' ? '#bb9027' : '#3b82f6' }}
              className="text-white text-xs font-black px-2 py-0.5 rounded-md tracking-wide">
              {film.badge}
            </span>
          </div>
        )}

        {/* Rating */}
        <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/60 rounded-md px-1.5 py-0.5">
          <Star size={10} fill="#f59e0b" color="#f59e0b" />
          <span className="text-white text-xs font-bold">{film.rating_score}</span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div style={{ backgroundColor: '#bb9027' }} className="w-12 h-12 rounded-full flex items-center justify-center">
            <Play size={20} fill="white" color="white" />
          </div>
        </div>
      </div>

      {/* Info */}
      {!compact && (
        <div className="mt-2 px-1">
          <div className="text-white text-sm font-semibold truncate">{film.title}</div>
          <div className="flex items-center justify-between mt-1">
            <div className="flex gap-1 flex-wrap">
              {film.genre.slice(0, 2).map(g => (
                <span key={g} className="text-xs px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: `${GENRE_COLORS[g] || '#3a4355'}22`, color: GENRE_COLORS[g] || '#94a3b8' }}>
                  {g}
                </span>
              ))}
            </div>
            <span style={{ color: '#bb9027' }} className="text-xs font-bold">Rent {price}</span>
          </div>
        </div>
      )}
    </Link>
  );
}
