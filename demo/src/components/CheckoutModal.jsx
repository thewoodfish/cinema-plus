import { useState } from 'react';
import { X, CreditCard, Smartphone, Check, Lock, ArrowLeft } from 'lucide-react';

const STEPS = { select: 0, payment: 1, processing: 2, success: 3 };

export default function CheckoutModal({ film, currency, onClose, onSuccess }) {
  const [step, setStep] = useState(STEPS.select);
  const [selected, setSelected] = useState('rental');
  const [payMethod, setPayMethod] = useState('card');
  const [cardNum, setCardNum] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [phone, setPhone] = useState('');

  const isNGN = currency === 'NGN';

  const options = [
    {
      key: 'rental',
      label: '48-Hour Rental',
      desc: 'Stream once, anytime within 48 hours',
      price: isNGN ? film.rentalNGN : film.rentalUSD,
      symbol: isNGN ? '₦' : '$',
    },
    {
      key: 'purchase',
      label: 'Buy & Own Forever',
      desc: 'Unlimited access, watch anytime',
      price: isNGN ? film.purchaseNGN : film.purchaseUSD,
      symbol: isNGN ? '₦' : '$',
    },
    {
      key: 'family',
      label: 'Family Pack (4 screens, 72hr)',
      desc: 'Share with 3 others simultaneously',
      price: isNGN ? 4500 : 7.50,
      symbol: isNGN ? '₦' : '$',
    },
  ];

  const chosen = options.find(o => o.key === selected);

  const formatCard = (v) => {
    const digits = v.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };
  const formatExpiry = (v) => {
    const digits = v.replace(/\D/g, '').slice(0, 4);
    if (digits.length > 2) return `${digits.slice(0,2)}/${digits.slice(2)}`;
    return digits;
  };

  const handlePay = (e) => {
    e.preventDefault();
    setStep(STEPS.processing);
    setTimeout(() => { setStep(STEPS.success); }, 2200);
  };

  if (step === STEPS.processing) return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
        className="rounded-2xl p-10 flex flex-col items-center gap-5 w-full max-w-sm">
        <div className="w-16 h-16 rounded-full border-4 border-t-yellow-400 border-slate-700 animate-spin" />
        <div className="text-white font-semibold text-center">Processing payment via Paystack...</div>
        <div className="text-slate-400 text-sm text-center">Please don't close this window</div>
      </div>
    </div>
  );

  if (step === STEPS.success) return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
        className="rounded-2xl p-8 flex flex-col items-center gap-5 w-full max-w-sm text-center fade-in">
        <div style={{ backgroundColor: '#16a34a' }} className="w-16 h-16 rounded-full flex items-center justify-center">
          <Check size={32} color="white" strokeWidth={3} />
        </div>
        <div>
          <div className="text-white font-bold text-xl mb-1">Payment Successful!</div>
          <div className="text-slate-400 text-sm">{film.title} is ready to watch</div>
        </div>
        <div style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
          className="w-full rounded-xl p-4 text-left space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Amount paid</span>
            <span className="text-white font-bold">{chosen.symbol}{isNGN ? chosen.price.toLocaleString() : chosen.price.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Access type</span>
            <span className="text-white">{chosen.label}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Ref</span>
            <span style={{ color: '#bb9027' }} className="font-mono text-xs">TXN-{Math.floor(Math.random()*9000)+1000}</span>
          </div>
        </div>
        <div style={{ backgroundColor: '#0a2200', border: '1px solid #16a34a22' }}
          className="w-full rounded-xl p-3 text-center">
          <div className="text-green-400 text-xs">Producer receives 60% within 48 hours via Paystack Split</div>
        </div>
        <button onClick={onSuccess}
          style={{ backgroundColor: '#bb9027' }}
          className="w-full py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity">
          Watch Now
        </button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div style={{ backgroundColor: '#0d1535', border: '1px solid #1e2d6b' }}
        className="rounded-2xl w-full max-w-md fade-in overflow-hidden"
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div style={{ borderBottom: '1px solid #1e2d6b' }} className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            {step === STEPS.payment && (
              <button onClick={() => setStep(STEPS.select)} className="text-slate-400 hover:text-white mr-1">
                <ArrowLeft size={16} />
              </button>
            )}
            <div>
              <div className="text-white font-bold text-sm">{step === STEPS.select ? 'Choose Access' : 'Secure Checkout'}</div>
              <div className="text-slate-400 text-xs">{film.title}</div>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={18} /></button>
        </div>

        <div className="p-6">
          {step === STEPS.select && (
            <div className="space-y-3">
              {options.map(opt => (
                <button key={opt.key}
                  onClick={() => setSelected(opt.key)}
                  style={{
                    backgroundColor: selected === opt.key ? '#141e48' : '#0a1128',
                    border: `2px solid ${selected === opt.key ? '#bb9027' : '#1e2d6b'}`,
                  }}
                  className="w-full p-4 rounded-xl text-left flex items-center justify-between transition-all hover:border-yellow-700">
                  <div>
                    <div className="text-white text-sm font-semibold">{opt.label}</div>
                    <div className="text-slate-400 text-xs mt-0.5">{opt.desc}</div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-3">
                    <div style={{ color: '#bb9027' }} className="font-black text-lg">
                      {opt.symbol}{isNGN ? opt.price.toLocaleString() : opt.price.toFixed(2)}
                    </div>
                  </div>
                </button>
              ))}

              <button onClick={() => setStep(STEPS.payment)}
                style={{ backgroundColor: '#bb9027' }}
                className="w-full mt-2 py-3 rounded-xl text-white font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <Lock size={14} />
                Continue to Payment
              </button>

              <div className="flex items-center justify-center gap-2 mt-2">
                <Lock size={12} className="text-slate-500" />
                <span className="text-slate-500 text-xs">Secured by Paystack · Instant access after payment</span>
              </div>
            </div>
          )}

          {step === STEPS.payment && (
            <form onSubmit={handlePay} className="space-y-4">
              {/* Order summary */}
              <div style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                className="rounded-xl p-3 flex justify-between items-center">
                <div>
                  <div className="text-slate-400 text-xs">You're paying for</div>
                  <div className="text-white text-sm font-semibold">{chosen.label}</div>
                </div>
                <div style={{ color: '#bb9027' }} className="font-black text-xl">
                  {chosen.symbol}{isNGN ? chosen.price.toLocaleString() : chosen.price.toFixed(2)}
                </div>
              </div>

              {/* Payment method tabs */}
              <div style={{ backgroundColor: '#141e48' }} className="flex rounded-xl p-1 gap-1">
                <button type="button" onClick={() => setPayMethod('card')}
                  style={{ backgroundColor: payMethod === 'card' ? '#1e2d6b' : 'transparent' }}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors">
                  <CreditCard size={13} /> Card
                </button>
                <button type="button" onClick={() => setPayMethod('ussd')}
                  style={{ backgroundColor: payMethod === 'ussd' ? '#1e2d6b' : 'transparent' }}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors">
                  <Smartphone size={13} /> USSD/Transfer
                </button>
              </div>

              {payMethod === 'card' ? (
                <div className="space-y-3">
                  <div>
                    <label className="text-slate-400 text-xs block mb-1">Card Number</label>
                    <input
                      required value={cardNum}
                      onChange={(e) => setCardNum(formatCard(e.target.value))}
                      placeholder="4084 0841 2345 6789"
                      style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                      className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none focus:border-yellow-600 transition-colors font-mono placeholder-slate-600"
                    />
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="text-slate-400 text-xs block mb-1">Expiry</label>
                      <input required value={expiry} onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        placeholder="MM/YY"
                        style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                        className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none focus:border-yellow-600 transition-colors font-mono placeholder-slate-600"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-slate-400 text-xs block mb-1">CVV</label>
                      <input required value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g,'').slice(0,3))}
                        placeholder="123" type="password"
                        style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                        className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none focus:border-yellow-600 transition-colors font-mono placeholder-slate-600"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                    className="rounded-xl p-4 text-center">
                    <div className="text-white font-mono text-2xl font-black tracking-widest mb-1">*901*{film.id}*{isNGN ? chosen.price : Math.round(chosen.price * 1550)}#</div>
                    <div className="text-slate-400 text-xs">Dial this USSD code on your phone to pay</div>
                  </div>
                  <div>
                    <label className="text-slate-400 text-xs block mb-1">Mobile Number</label>
                    <input value={phone} onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 801 234 5678"
                      style={{ backgroundColor: '#141e48', border: '1px solid #1e2d6b' }}
                      className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none placeholder-slate-600"
                    />
                  </div>
                </div>
              )}

              <button type="submit"
                style={{ backgroundColor: '#bb9027' }}
                className="w-full py-3 rounded-xl text-white font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <Lock size={14} />
                Pay {chosen.symbol}{isNGN ? chosen.price.toLocaleString() : chosen.price.toFixed(2)} · Powered by Paystack
              </button>

              <p className="text-slate-500 text-xs text-center">
                256-bit SSL encryption · NDPR compliant · Instant access on payment
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
