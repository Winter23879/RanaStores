import React, { useState } from 'react';

export interface SavedAddress {
  id: string;
  country: string;
  fullName: string;
  mobile: string;
  pincode: string;
  flat: string;
  area: string;
  landmark: string;
  city: string;
  state: string;
  isDefault?: boolean;
  instructions?: string;
}

const INDIAN_STATES = [
  'ANDHRA PRADESH',
  'DELHI',
  'GUJARAT',
  'KARNATAKA',
  'KERALA',
  'MAHARASHTRA',
  'PUNJAB',
  'RAJASTHAN',
  'TAMIL NADU',
  'TELANGANA',
  'UTTAR PRADESH',
  'WEST BENGAL',
];

interface AddAddressModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (addr: SavedAddress) => void;
}

export const AddAddressModal: React.FC<AddAddressModalProps> = ({ open, onClose, onSave }) => {
  const [country, setCountry] = useState('India');
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [pincode, setPincode] = useState('');
  const [flat, setFlat] = useState('');
  const [area, setArea] = useState('');
  const [landmark, setLandmark] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [isDefault, setIsDefault] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [instructions, setInstructions] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleAutofill = () => {
    setCountry('India');
    setFullName('Krishna M');
    setMobile('9848012345');
    setPincode('524004');
    setFlat('D.no :555, Basic Block, Rajivswagruha');
    setArea('Kothur');
    setLandmark('Near Apollo Hospital');
    setCity('Nellore');
    setState('ANDHRA PRADESH');
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !mobile.trim() || !/^\d{6}$/.test(pincode.trim()) || !flat.trim() || !city.trim() || !state) {
      setError('Please fill in your name, mobile, 6-digit pincode, address, city, and state.');
      return;
    }
    onSave({
      id: `addr-${Date.now()}`,
      country,
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      pincode: pincode.trim(),
      flat: flat.trim(),
      area: area.trim(),
      landmark: landmark.trim(),
      city: city.trim(),
      state,
      isDefault,
      instructions: instructions.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[8px] shadow-2xl w-full max-w-[540px] overflow-hidden my-6 border border-[#D5D9D9]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-[#F0F2F2] border-b border-[#D5D9D9] px-5 py-3 flex items-center justify-between">
          <span className="font-bold text-[15px] text-[#0F1111]">Add an address</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-[6px] hover:bg-black/5 flex items-center justify-center text-[#0F1111]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-3.5 max-h-[82vh] overflow-y-auto text-[13px] text-[#0F1111]">
          <h2 className="font-headline text-[21px] font-bold text-[#0F1111]">
            Enter a new delivery address
          </h2>

          {/* Cyan Autofill Banner */}
          <div className="bg-[#E7F8FC] border border-[#7ED2E6] rounded-[8px] px-4 py-2.5 flex items-center justify-between gap-3">
            <span className="font-bold text-[13px] text-[#0F1111]">
              Save time. Autofill your current location.
            </span>
            <button
              type="button"
              onClick={handleAutofill}
              className="px-4 py-1 rounded-full border border-[#888C8C] bg-white hover:bg-[#F7FAFA] text-[12px] font-medium text-[#0F1111] shadow-2xs shrink-0"
            >
              Autofill
            </button>
          </div>

          {error && (
            <div className="rounded-[6px] bg-deal-red/10 border border-deal-red/30 px-3 py-2 text-[12px] text-deal-red font-medium">
              {error}
            </div>
          )}

          <label className="flex flex-col gap-1">
            <span className="font-bold">Country/Region</span>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="rounded-[6px] border border-[#888C8C] bg-[#F0F2F2] px-3 py-2 text-[13px] focus:border-[#007185] focus:outline-none"
            >
              <option value="India">India</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-bold">Full name (First and Last name)</span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="rounded-[6px] border border-[#888C8C] px-3 py-1.5 text-[13px] focus:border-[#007185] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-bold">Mobile number</span>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="rounded-[6px] border border-[#888C8C] px-3 py-1.5 text-[13px] focus:border-[#007185] focus:outline-none"
            />
            <span className="text-[11px] text-[#565959]">May be used to assist delivery</span>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-bold">Pincode</span>
            <input
              type="text"
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
              placeholder="6 digits [0-9] PIN code"
              className="rounded-[6px] border border-[#888C8C] px-3 py-1.5 text-[13px] placeholder:text-[#767676] focus:border-[#007185] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-bold">Flat, House no., Building, Company, Apartment</span>
            <input
              type="text"
              value={flat}
              onChange={(e) => setFlat(e.target.value)}
              className="rounded-[6px] border border-[#888C8C] px-3 py-1.5 text-[13px] focus:border-[#007185] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-bold">Area, Street, Sector, Village</span>
            <input
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="rounded-[6px] border border-[#888C8C] px-3 py-1.5 text-[13px] focus:border-[#007185] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-bold">Landmark</span>
            <input
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="E.g. near apollo hospital"
              className="rounded-[6px] border border-[#888C8C] px-3 py-1.5 text-[13px] placeholder:text-[#767676] focus:border-[#007185] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-bold">Town/City</span>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="rounded-[6px] border border-[#888C8C] px-3 py-1.5 text-[13px] focus:border-[#007185] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-bold">State</span>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="rounded-[6px] border border-[#888C8C] bg-[#F0F2F2] px-3 py-1.5 text-[13px] focus:border-[#007185] focus:outline-none"
              >
                <option value="">Choose a state</option>
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={isDefault}
              onChange={(e) => setIsDefault(e.target.checked)}
              className="w-4 h-4 rounded-[3px] border-[#888C8C] text-[#007185]"
            />
            <span>Make this my default address</span>
          </label>

          <div className="flex flex-col gap-1">
            <span className="font-bold">Delivery instructions (optional)</span>
            <button
              type="button"
              onClick={() => setShowInstructions((v) => !v)}
              className="inline-flex items-center gap-1 text-[#007185] hover:text-[#C7511F] hover:underline w-fit text-[13px]"
            >
              <span>Add preferences, notes, access codes and more</span>
              <span className="material-symbols-outlined text-[16px]">
                {showInstructions ? 'expand_less' : 'expand_more'}
              </span>
            </button>
            {showInstructions && (
              <textarea
                rows={2}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Call on arrival, security gate code, preferred AC installation window..."
                className="mt-1 rounded-[6px] border border-[#888C8C] px-3 py-2 text-[13px]"
              />
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-6 py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium text-[13px] shadow-2xs border border-[#FCD200]"
            >
              Use this address
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
