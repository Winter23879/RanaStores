import React, { useState } from 'react';

export interface SavedCard {
  id: string;
  network: string;
  last4: string;
  nickname: string;
  expiryMonth: string;
  expiryYear: string;
}

interface AddCardModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (card: SavedCard) => void;
}

const MONTHS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
const YEARS = ['2026', '2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035'];

export const AddCardModal: React.FC<AddCardModalProps> = ({ open, onClose, onSave }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [nickname, setNickname] = useState('Prime');
  const [expiryMonth, setExpiryMonth] = useState('01');
  const [expiryYear, setExpiryYear] = useState('2026');
  const [cvv, setCvv] = useState('');
  const [saveRbi, setSaveRbi] = useState(true);
  const [showRbiInfo, setShowRbiInfo] = useState(false);
  const [showCvvHelp, setShowCvvHelp] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const detectNetwork = (num: string) => {
    const clean = num.replace(/\D/g, '');
    if (clean.startsWith('4')) return 'VISA';
    if (clean.startsWith('5')) return 'Mastercard';
    if (clean.startsWith('6') || clean.startsWith('81') || clean.startsWith('82')) return 'RuPay';
    if (clean.startsWith('34') || clean.startsWith('37')) return 'Amex';
    return 'VISA';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = cardNumber.replace(/\D/g, '');
    if (digits.length < 12) {
      setError('Enter a valid 16-digit card number.');
      return;
    }
    if (!/^\d{3,4}$/.test(cvv.trim())) {
      setError('Enter a valid 3 or 4 digit CVV.');
      return;
    }

    onSave({
      id: `card-${Date.now()}`,
      network: detectNetwork(digits),
      last4: digits.slice(-4),
      nickname: nickname.trim() || 'Personal Card',
      expiryMonth,
      expiryYear,
    });
    setCardNumber('');
    setCvv('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[8px] shadow-2xl w-full max-w-[780px] overflow-hidden border border-[#D5D9D9]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-[#F0F2F2] border-b border-[#D5D9D9] px-5 py-3 flex items-center justify-between">
          <span className="font-bold text-[15px] text-[#0F1111]">
            Add a new credit or debit card
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-[6px] border border-[#888C8C]/50 bg-white hover:bg-[#F7F7F7] flex items-center justify-center text-[#0F1111]"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Two-Column Body */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 text-[13px] text-[#0F1111]">
            <div className="md:col-span-7 flex flex-col gap-3.5 md:pr-6 md:border-r md:border-[#E7E7E7]">
              {error && (
                <div className="rounded-[6px] bg-deal-red/10 border border-deal-red/30 px-3 py-2 text-[12px] text-deal-red font-medium">
                  {error}
                </div>
              )}

              <div className="flex items-center gap-3">
                <label htmlFor="card-num" className="w-28 text-right font-bold shrink-0">
                  Card number
                </label>
                <input
                  id="card-num"
                  type="text"
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
                    setCardNumber(digits.replace(/(.{4})/g, '$1 ').trim());
                  }}
                  placeholder="4532 0192 8821 4490"
                  className="flex-1 rounded-[6px] border border-[#888C8C] px-3 py-1.5 font-mono text-[13px] focus:border-[#007185] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <label htmlFor="card-nick" className="w-28 text-right font-bold shrink-0">
                  Nickname
                </label>
                <input
                  id="card-nick"
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="flex-1 rounded-[6px] border border-[#888C8C] px-3 py-1.5 text-[13px] focus:border-[#007185] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <span className="w-28 text-right font-bold shrink-0">Expiry date</span>
                <div className="flex items-center gap-2">
                  <select
                    aria-label="Expiry month"
                    value={expiryMonth}
                    onChange={(e) => setExpiryMonth(e.target.value)}
                    className="rounded-[6px] border border-[#888C8C] bg-[#F0F2F2] px-2.5 py-1.5 text-[13px]"
                  >
                    {MONTHS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Expiry year"
                    value={expiryYear}
                    onChange={(e) => setExpiryYear(e.target.value)}
                    className="rounded-[6px] border border-[#888C8C] bg-[#F0F2F2] px-2.5 py-1.5 text-[13px]"
                  >
                    {YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label htmlFor="card-cvv" className="w-28 text-right font-bold shrink-0">
                  Enter CVV
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="card-cvv"
                    type="password"
                    maxLength={4}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                    className="w-24 rounded-[6px] border border-[#888C8C] px-3 py-1.5 font-mono text-[13px] focus:border-[#007185] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCvvHelp((v) => !v)}
                    className="text-[12px] text-[#007185] hover:underline"
                  >
                    (?)
                  </button>
                </div>
              </div>
              {showCvvHelp && (
                <p className="pl-[124px] text-[11px] text-[#565959]">
                  3-digit security code printed on the back of your Visa, Mastercard, or RuPay card.
                </p>
              )}

              <div className="pl-[124px] flex flex-col gap-1 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={saveRbi}
                    onChange={(e) => setSaveRbi(e.target.checked)}
                    className="w-4 h-4 rounded-[2px] border-[#888C8C]"
                  />
                  <span className="text-[12px]">Save card as per new RBI guidelines.</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowRbiInfo((v) => !v)}
                  className="inline-flex items-center gap-0.5 text-[12px] text-[#007185] hover:underline w-fit pl-6"
                >
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-[14px]">
                    {showRbiInfo ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
                {showRbiInfo && (
                  <p className="pl-6 text-[11px] text-[#565959]">
                    Rana Stores tokenizes your card securely with your issuing bank in compliance
                    with RBI Card-on-File tokenization rules.
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Bank Notice & Card Network Badges */}
            <div className="md:col-span-5 flex flex-col gap-3">
              <p className="text-[13px] text-[#0F1111] leading-snug">
                Please ensure that you enable your card for online payments from your bank&apos;s
                app.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'VISA', bg: 'bg-[#1A1F71] text-white' },
                  { label: 'MasterCard', bg: 'bg-[#EB001B] text-white' },
                  { label: 'AMEX', bg: 'bg-[#2E77BC] text-white' },
                  { label: 'Diners Club', bg: 'bg-[#004A97] text-white' },
                  { label: 'Maestro', bg: 'bg-[#0066CC] text-white' },
                  { label: 'Bajaj Finserv', bg: 'bg-[#005BAB] text-white' },
                  { label: 'RuPay', bg: 'bg-[#097969] text-white' },
                ].map((net) => (
                  <span
                    key={net.label}
                    className={`px-2.5 py-1 rounded-[4px] text-[11px] font-bold tracking-tight shadow-2xs ${net.bg}`}
                  >
                    {net.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Bar */}
          <div className="bg-[#F0F2F2] border-t border-[#D5D9D9] px-5 py-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-1.5 rounded-full border border-[#888C8C] bg-white hover:bg-[#F7F7F7] text-[13px] font-medium text-[#0F1111]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-1.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium text-[13px] border border-[#FCD200] shadow-2xs"
            >
              Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
