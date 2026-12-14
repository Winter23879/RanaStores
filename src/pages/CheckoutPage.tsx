import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FALLBACK_IMAGE, formatINR } from '../data/products';
import { OrderRecord, useStore } from '../context/StoreContext';
import { AddAddressModal, SavedAddress } from '../components/checkout/AddAddressModal';
import { AddCardModal, SavedCard } from '../components/checkout/AddCardModal';

type PayMethod = 'upi-qr' | 'upi-id' | 'card' | 'emi' | 'cod';

const INITIAL_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr-1',
    country: 'India',
    fullName: 'Krishna M',
    mobile: '9848012345',
    pincode: '524004',
    flat: 'D.no :555, Basic Block, Rajivswagruha',
    area: 'Kothur',
    landmark: 'Near Apollo Hospital',
    city: 'Nellore',
    state: 'ANDHRA PRADESH',
    isDefault: true,
  },
  {
    id: 'addr-2',
    country: 'India',
    fullName: 'Aarav Mehta',
    mobile: '9820144512',
    pincode: '400050',
    flat: '402, Sea Breeze Apartments, 14th Road',
    area: 'Bandra West',
    landmark: 'Opposite Pali Hill',
    city: 'Mumbai',
    state: 'MAHARASHTRA',
  },
];

const INITIAL_CARDS: SavedCard[] = [
  {
    id: 'card-1',
    network: 'VISA',
    last4: '8891',
    nickname: 'HDFC Millennia',
    expiryMonth: '08',
    expiryYear: '2029',
  },
];

export const CheckoutPage: React.FC = () => {
  const {
    getProductById,
    cart,
    buyNowItem,
    setBuyNowItem,
    updateQty,
    couponCode,
    couponDiscount,
    applyCoupon,
    clearCart,
    placeOrderRecord,
  } = useStore();

  const activeItems = buyNowItem ? [buyNowItem] : cart;
  const itemSaleTotal = activeItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

  // Addresses & Cards
  const [addresses, setAddresses] = useState<SavedAddress[]>(INITIAL_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(INITIAL_ADDRESSES[0].id);
  const [editingAddress, setEditingAddress] = useState(false);
  const [showAddAddressModal, setShowAddAddressModal] = useState(false);
  const [showInstructionsBox, setShowInstructionsBox] = useState(false);

  const [cards, setCards] = useState<SavedCard[]>(INITIAL_CARDS);
  const [selectedCardId, setSelectedCardId] = useState<string>(INITIAL_CARDS[0].id);
  const [showAddCardModal, setShowAddCardModal] = useState(false);

  // Payment method state
  const [payMethod, setPayMethod] = useState<PayMethod>('upi-qr');
  const [editingPayment, setEditingPayment] = useState(false);
  const [emiMonths, setEmiMonths] = useState(3);
  const [upiId, setUpiId] = useState('aarav@okhdfcbank');
  const [upiStatus, setUpiStatus] = useState('Verified: Aarav Mehta (HDFC Bank)');

  // Promo & GST & Delivery slot
  const [showPromoBox, setShowPromoBox] = useState(false);
  const [promoDraft, setPromoDraft] = useState(couponCode || 'DIWALI10');
  const [promoMsg, setPromoMsg] = useState('');
  const [installSlot, setInstallSlot] = useState<'morning' | 'evening'>('morning');
  const [gstEnabled, setGstEnabled] = useState(false);

  // QR Modal & Confirmed Order
  const [showQrModal, setShowQrModal] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const activeAddress =
    addresses.find((a) => a.id === selectedAddressId) || addresses[0];
  const activeCard = cards.find((c) => c.id === selectedCardId) || cards[0];

  const hasBankCashback = payMethod === 'card' || payMethod === 'emi';
  const bankCashback = hasBankCashback && itemSaleTotal >= 15000 ? 3000 : 0;
  const effectiveCoupon = activeItems.length > 0 ? Math.min(couponDiscount, itemSaleTotal) : 0;
  const marketplaceFee = activeItems.length > 0 ? 5 : 0;
  const orderTotal = Math.max(0, itemSaleTotal - effectiveCoupon - bankCashback + marketplaceFee);

  const formatAddressLine = (a: SavedAddress) =>
    [a.flat, a.area, a.city, a.state, a.pincode, a.country].filter(Boolean).join(', ');

  const handleSaveAddress = (newAddr: SavedAddress) => {
    setAddresses((prev) => [newAddr, ...prev]);
    setSelectedAddressId(newAddr.id);
    setEditingAddress(false);
  };

  const handleSaveCard = (newCard: SavedCard) => {
    setCards((prev) => [newCard, ...prev]);
    setSelectedCardId(newCard.id);
    setPayMethod('card');
    setEditingPayment(false);
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(promoDraft);
    setPromoMsg(res.message);
  };

  const handleStepItemQty = (key: string, delta: number) => {
    if (buyNowItem) {
      const nextQty = buyNowItem.quantity + delta;
      if (nextQty <= 0) {
        setBuyNowItem(null);
      } else {
        setBuyNowItem({ ...buyNowItem, quantity: nextQty });
      }
      return;
    }
    updateQty(key, delta);
  };

  const finalizeOrder = () => {
    const payLabel =
      payMethod === 'upi-qr'
        ? 'UPI QR Scan'
        : payMethod === 'upi-id'
          ? `UPI (${upiId})`
          : payMethod === 'card'
            ? `${activeCard?.network || 'Card'} ending in ${activeCard?.last4 || '8891'}`
            : payMethod === 'emi'
              ? `No-Cost EMI (${emiMonths} Months)`
              : 'Pay on Delivery';

    const slotLabel =
      installSlot === 'morning' ? 'Tomorrow · 10 AM – 2 PM' : 'Tomorrow · 3 PM – 7 PM';

    const order = placeOrderRecord({
      items: activeItems,
      totalPaid: orderTotal,
      paymentMethod: payLabel,
      installSlot: slotLabel,
      address: formatAddressLine(activeAddress),
    });

    setShowQrModal(false);
    setConfirmedOrder(order);
    if (!buyNowItem) {
      clearCart();
    } else {
      setBuyNowItem(null);
    }
  };

  const handlePrimaryPayClick = () => {
    if (activeItems.length === 0) return;
    if (payMethod === 'upi-qr') {
      setShowQrModal(true);
      return;
    }
    finalizeOrder();
  };

  const ctaButtonText =
    payMethod === 'upi-qr' || payMethod === 'upi-id'
      ? 'Pay with UPI'
      : payMethod === 'card'
        ? 'Pay with Card'
        : payMethod === 'emi'
          ? 'Place Order with EMI'
          : 'Place your order';

  const paymentSummaryTitle =
    payMethod === 'upi-qr'
      ? 'Pay by scanning the QR code'
      : payMethod === 'upi-id'
        ? `Pay with UPI (${upiId})`
        : payMethod === 'card'
          ? `Paying with ${activeCard?.network} ending in ${activeCard?.last4}`
          : payMethod === 'emi'
            ? `No-Cost EMI (${emiMonths} Months)`
            : 'Pay on Delivery (Cash / UPI at Doorstep)';

  const paymentSummarySub =
    payMethod === 'upi-qr'
      ? 'A UPI QR code will appear on the next step. Scan to complete your payment.'
      : payMethod === 'upi-id'
        ? upiStatus
        : payMethod === 'card'
          ? `${activeCard?.nickname} · Expires ${activeCard?.expiryMonth}/${activeCard?.expiryYear} · ₹3,000 HDFC cashback applied`
          : payMethod === 'emi'
            ? `${formatINR(Math.round(orderTotal / emiMonths))}/month · ₹3,000 instant bank discount`
            : 'Pay via UPI QR or cash when our partner delivers your sealed unit.';

  return (
    <div className="min-h-screen flex flex-col bg-[#EAEDED] text-[#0F1111]">
      {/* Checkout Header */}
      <header className="sticky top-0 z-40 w-full bg-light-primary text-white shadow-sm">
        <div className="max-w-[1260px] mx-auto px-page-margin py-3 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-festival-gold to-festival-marigold text-[#0F1111] flex items-center justify-center font-headline font-bold">
              R
            </span>
            <span className="font-headline text-[19px] font-bold">Rana Stores</span>
          </Link>

          <div className="flex items-center gap-1.5 text-[17px] font-semibold">
            <span>Secure checkout</span>
            <span className="material-symbols-outlined text-[18px] text-festival-gold">lock</span>
          </div>

          <div className="flex items-center gap-4 text-[13px]">
            <Link to="/catalog" className="hidden sm:inline text-white/80 hover:text-festival-gold">
              Continue Shopping
            </Link>
            <Link to="/cart" className="text-white hover:text-festival-gold flex items-center gap-1">
              <span className="material-symbols-outlined text-[20px]">shopping_cart</span>
              <span>Cart</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1260px] w-full mx-auto px-page-margin py-6">
        {confirmedOrder ? (
          <div className="bg-white rounded-[8px] border border-[#D5D9D9] p-8 max-w-2xl mx-auto flex flex-col gap-4 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[36px] text-success">
                check_circle
              </span>
              <div>
                <h1 className="font-headline text-[24px] font-bold text-[#0F1111]">
                  Order placed, thank you!
                </h1>
                <p className="text-[14px] text-[#565959] mt-1">
                  Order <strong>#{confirmedOrder.id}</strong> confirmed via{' '}
                  <strong>{confirmedOrder.paymentMethod}</strong>.
                </p>
              </div>
            </div>

            <div className="bg-[#F7F7F7] rounded-[8px] p-4 text-[13px] space-y-1.5">
              <div>
                <strong>Delivering to:</strong> {activeAddress.fullName} —{' '}
                {confirmedOrder.address}
              </div>
              <div>
                <strong>Delivery &amp; Installation Slot:</strong> {confirmedOrder.installSlot}
              </div>
              <div>
                <strong>Total Paid:</strong>{' '}
                <span className="font-mono font-bold">{formatINR(confirmedOrder.totalPaid)}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/orders"
                className="px-6 py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium text-[13px] border border-[#FCD200]"
              >
                View Order &amp; GST Invoice
              </Link>
              <Link
                to="/catalog"
                className="px-6 py-2.5 rounded-full border border-[#888C8C] bg-white hover:bg-[#F7F7F7] text-[#0F1111] text-[13px] font-medium"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : activeItems.length === 0 ? (
          <div className="bg-white rounded-[8px] border border-[#D5D9D9] p-10 text-center flex flex-col items-center gap-3 max-w-xl mx-auto">
            <span className="material-symbols-outlined text-[44px] text-gray-300">
              shopping_cart
            </span>
            <h1 className="font-headline text-[20px] font-bold">No items in checkout</h1>
            <Link
              to="/catalog"
              className="px-6 py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[13px] font-medium"
            >
              Browse Today&apos;s Big Deals
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT 8-9 COLS: Stacked White Checkout Cards */}
            <div className="lg:col-span-9 flex flex-col gap-3.5">
              {/* 1. Delivering To Card */}
              <section className="bg-white rounded-[4px] border border-[#D5D9D9] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-[18px] font-bold text-[#0F1111]">
                      Delivering to {activeAddress.fullName}
                    </h2>
                    <p className="text-[13px] text-[#0F1111]">
                      {formatAddressLine(activeAddress)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowInstructionsBox((v) => !v)}
                      className="text-[12px] text-[#007185] hover:text-[#C7511F] hover:underline w-fit mt-0.5"
                    >
                      {activeAddress.instructions
                        ? `Delivery note: "${activeAddress.instructions}" (Edit)`
                        : 'Add delivery instructions'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingAddress((v) => !v)}
                    className="text-[13px] text-[#007185] hover:text-[#C7511F] hover:underline shrink-0"
                  >
                    {editingAddress ? 'Close' : 'Change'}
                  </button>
                </div>

                {showInstructionsBox && (
                  <div className="mt-3 pt-3 border-t border-[#E7E7E7] flex gap-2 max-w-lg">
                    <input
                      type="text"
                      value={activeAddress.instructions || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAddresses((prev) =>
                          prev.map((a) =>
                            a.id === activeAddress.id ? { ...a, instructions: val } : a
                          )
                        );
                      }}
                      placeholder="Gate code, call on arrival, or lift access note..."
                      className="flex-1 rounded-[6px] border border-[#888C8C] px-3 py-1.5 text-[12px]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowInstructionsBox(false)}
                      className="px-4 py-1.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[12px] font-medium"
                    >
                      Save
                    </button>
                  </div>
                )}

                {/* Address Selector Panel when "Change" is clicked */}
                {editingAddress && (
                  <div className="mt-4 pt-4 border-t border-[#E7E7E7] flex flex-col gap-2.5">
                    <span className="text-[14px] font-bold">Your delivery addresses</span>
                    {addresses.map((addr) => (
                      <label
                        key={addr.id}
                        className={`rounded-[8px] border p-3 flex items-start gap-2.5 cursor-pointer text-[13px] ${
                          addr.id === selectedAddressId
                            ? 'bg-[#FCF5EE] border-[#FBD8B4]'
                            : 'bg-white border-[#D5D9D9]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="checkout-addr"
                          checked={addr.id === selectedAddressId}
                          onChange={() => setSelectedAddressId(addr.id)}
                          className="mt-1"
                        />
                        <div>
                          <span className="font-bold">{addr.fullName}</span>{' '}
                          <span>{formatAddressLine(addr)}</span>
                          <div className="text-[12px] text-[#565959] mt-0.5">
                            Phone: {addr.mobile}
                          </div>
                        </div>
                      </label>
                    ))}
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => setShowAddAddressModal(true)}
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-[#007185] hover:text-[#C7511F] hover:underline"
                      >
                        <span className="material-symbols-outlined text-[18px]">add</span>
                        <span>Add a new delivery address</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingAddress(false)}
                        className="px-5 py-1.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[12px] font-medium border border-[#FCD200]"
                      >
                        Deliver to this address
                      </button>
                    </div>
                  </div>
                )}
              </section>

              {/* 2. Payment Method Card */}
              <section className="bg-white rounded-[4px] border border-[#D5D9D9] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-[18px] font-bold text-[#0F1111]">
                      {paymentSummaryTitle}
                    </h2>
                    <p className="text-[13px] text-[#0F1111]">{paymentSummarySub}</p>
                    <button
                      type="button"
                      onClick={() => setShowPromoBox((v) => !v)}
                      className="text-[12px] text-[#007185] hover:text-[#C7511F] hover:underline w-fit mt-0.5"
                    >
                      Use a gift card, voucher or promo code
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingPayment((v) => !v)}
                    className="text-[13px] text-[#007185] hover:text-[#C7511F] hover:underline shrink-0"
                  >
                    {editingPayment ? 'Close' : 'Change'}
                  </button>
                </div>

                {showPromoBox && (
                  <form onSubmit={handleApplyPromo} className="mt-3 pt-3 border-t border-[#E7E7E7] flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={promoDraft}
                      onChange={(e) => setPromoDraft(e.target.value)}
                      placeholder="Enter code (e.g. DIWALI10)"
                      className="rounded-[6px] border border-[#888C8C] px-3 py-1.5 font-mono text-[12px] uppercase"
                    />
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-full border border-[#888C8C] bg-white hover:bg-[#F7F7F7] text-[12px] font-medium"
                    >
                      Apply
                    </button>
                    {promoMsg && <span className="text-[12px] text-success font-medium">{promoMsg}</span>}
                  </form>
                )}

                {/* Expanded Payment Options */}
                {editingPayment && (
                  <div className="mt-4 pt-4 border-t border-[#E7E7E7] flex flex-col gap-3 text-[13px]">
                    <span className="text-[14px] font-bold">Select a payment method</span>

                    {/* QR Scan */}
                    <label
                      className={`rounded-[8px] border p-3 flex items-start gap-2.5 cursor-pointer ${
                        payMethod === 'upi-qr'
                          ? 'bg-[#FCF5EE] border-[#FBD8B4]'
                          : 'border-[#D5D9D9]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="pay-opt"
                        checked={payMethod === 'upi-qr'}
                        onChange={() => setPayMethod('upi-qr')}
                        className="mt-1"
                      />
                      <div>
                        <div className="font-bold">Pay by scanning the QR code</div>
                        <div className="text-[12px] text-[#565959]">
                          Works with Google Pay, PhonePe, Paytm &amp; BHIM UPI.
                        </div>
                      </div>
                    </label>

                    {/* UPI ID */}
                    <div
                      className={`rounded-[8px] border p-3 flex flex-col gap-2 ${
                        payMethod === 'upi-id'
                          ? 'bg-[#FCF5EE] border-[#FBD8B4]'
                          : 'border-[#D5D9D9]'
                      }`}
                    >
                      <label className="flex items-center gap-2.5 cursor-pointer font-bold">
                        <input
                          type="radio"
                          name="pay-opt"
                          checked={payMethod === 'upi-id'}
                          onChange={() => setPayMethod('upi-id')}
                        />
                        <span>Other UPI Apps (Enter UPI ID)</span>
                      </label>
                      {payMethod === 'upi-id' && (
                        <div className="pl-6 flex flex-wrap items-center gap-2">
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            className="rounded-[6px] border border-[#888C8C] bg-white px-3 py-1.5 font-mono text-[12px]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setUpiStatus(
                                upiId.includes('@')
                                  ? `Verified: ${upiId}`
                                  : 'Enter a valid UPI ID'
                              )
                            }
                            className="px-4 py-1.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[12px] font-medium"
                          >
                            Verify
                          </button>
                          <span className="text-[12px] text-success">{upiStatus}</span>
                        </div>
                      )}
                    </div>

                    {/* Credit or Debit Cards */}
                    <div
                      className={`rounded-[8px] border p-3 flex flex-col gap-2.5 ${
                        payMethod === 'card'
                          ? 'bg-[#FCF5EE] border-[#FBD8B4]'
                          : 'border-[#D5D9D9]'
                      }`}
                    >
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="flex items-center gap-2.5 font-bold">
                          <input
                            type="radio"
                            name="pay-opt"
                            checked={payMethod === 'card'}
                            onChange={() => setPayMethod('card')}
                          />
                          <span>Credit or debit card</span>
                        </span>
                        <span className="text-[11px] font-bold text-deal-red">
                          Save ₹3,000 HDFC Cashback
                        </span>
                      </label>

                      <div className="pl-6 flex flex-col gap-2">
                        {cards.map((c) => (
                          <label
                            key={c.id}
                            className="flex items-center gap-2 text-[12px] cursor-pointer"
                          >
                            <input
                              type="radio"
                              name="saved-card"
                              checked={payMethod === 'card' && selectedCardId === c.id}
                              onChange={() => {
                                setPayMethod('card');
                                setSelectedCardId(c.id);
                              }}
                            />
                            <span className="px-1.5 py-0.5 rounded bg-[#1A1F71] text-white text-[10px] font-bold">
                              {c.network}
                            </span>
                            <span className="font-semibold">{c.nickname}</span>
                            <span className="text-[#565959]">ending in {c.last4}</span>
                            <span className="text-[#565959]">
                              (Exp {c.expiryMonth}/{c.expiryYear})
                            </span>
                          </label>
                        ))}
                        <button
                          type="button"
                          onClick={() => setShowAddCardModal(true)}
                          className="inline-flex items-center gap-1 text-[12px] font-medium text-[#007185] hover:text-[#C7511F] hover:underline w-fit"
                        >
                          <span className="material-symbols-outlined text-[16px]">add_card</span>
                          <span>Add a new credit or debit card</span>
                        </button>
                      </div>
                    </div>

                    {/* EMI */}
                    <div
                      className={`rounded-[8px] border p-3 flex flex-col gap-2 ${
                        payMethod === 'emi'
                          ? 'bg-[#FCF5EE] border-[#FBD8B4]'
                          : 'border-[#D5D9D9]'
                      }`}
                    >
                      <label className="flex items-center justify-between cursor-pointer font-bold">
                        <span className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="pay-opt"
                            checked={payMethod === 'emi'}
                            onChange={() => setPayMethod('emi')}
                          />
                          <span>EMI (No-Cost Credit Card &amp; Bajaj Finserv)</span>
                        </span>
                        <span className="font-mono text-[12px] text-[#007185]">
                          From {formatINR(Math.round(orderTotal / 12))}/mo
                        </span>
                      </label>
                      {payMethod === 'emi' && (
                        <div className="pl-6 flex flex-wrap gap-2">
                          {[3, 6, 9, 12].map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setEmiMonths(m)}
                              className={`px-3 py-1.5 rounded-[6px] border text-[12px] ${
                                emiMonths === m
                                  ? 'border-[#007185] bg-white font-bold'
                                  : 'border-[#D5D9D9] bg-white'
                              }`}
                            >
                              {m}m · {formatINR(Math.round(orderTotal / m))}/mo
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* COD */}
                    <label
                      className={`rounded-[8px] border p-3 flex items-center gap-2.5 cursor-pointer ${
                        payMethod === 'cod'
                          ? 'bg-[#FCF5EE] border-[#FBD8B4]'
                          : 'border-[#D5D9D9]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="pay-opt"
                        checked={payMethod === 'cod'}
                        onChange={() => setPayMethod('cod')}
                      />
                      <span className="font-bold">Cash on Delivery / Pay on Delivery</span>
                    </label>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setEditingPayment(false)}
                        className="px-5 py-1.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[12px] font-medium border border-[#FCD200]"
                      >
                        Use this payment method
                      </button>
                    </div>
                  </div>
                )}
              </section>

              {/* 3. Arriving By / Item Review Card */}
              <section className="bg-white rounded-[4px] border border-[#D5D9D9] p-5 flex flex-col gap-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[18px] font-bold text-[#0F1111]">
                    Arriving by Tomorrow, 15 Dec 2026
                  </h2>
                  <label className="inline-flex items-center gap-2 text-[12px] text-[#0F1111] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gstEnabled}
                      onChange={(e) => setGstEnabled(e.target.checked)}
                      className="rounded text-[#007185]"
                    />
                    <span>Include GST Input Tax Invoice</span>
                  </label>
                </div>

                <div className="bg-[#F7F7F7] rounded-[8px] p-4 grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Left: Items List with Yellow Stepper */}
                  <div className="md:col-span-7 flex flex-col gap-4 divide-y divide-[#E7E7E7]">
                    {activeItems.map((item, idx) => {
                      const product = getProductById(item.productId);
                      if (!product) return null;
                      return (
                        <div
                          key={item.key}
                          className={`flex items-start gap-3.5 ${idx > 0 ? 'pt-4' : ''}`}
                        >
                          <Link
                            to={`/product/${product.slug}`}
                            className="w-24 h-24 rounded-[6px] bg-white p-1.5 flex items-center justify-center shrink-0"
                          >
                            <img
                              src={product.image}
                              alt={product.title}
                              onError={(e) => {
                                e.currentTarget.src = FALLBACK_IMAGE;
                              }}
                              className="max-h-full max-w-full object-cover rounded"
                            />
                          </Link>

                          <div className="flex-1 min-w-0 flex flex-col gap-1 text-[13px]">
                            <Link
                              to={`/product/${product.slug}`}
                              className="font-medium text-[#0F1111] hover:text-[#C7511F] leading-snug"
                            >
                              {product.title}
                            </Link>
                            <div className="flex items-baseline gap-2">
                              {product.discountPct > 0 && (
                                <span className="text-deal-red font-bold text-[13px]">
                                  -{product.discountPct}%
                                </span>
                              )}
                              <span className="font-bold text-[16px] text-[#0F1111] tabular-nums">
                                {formatINR(item.unitPrice)}
                              </span>
                            </div>
                            {item.unitMrp > item.unitPrice && (
                              <span className="text-[11px] text-[#565959]">
                                M.R.P.:{' '}
                                <span className="line-through tabular-nums">
                                  {formatINR(item.unitMrp)}
                                </span>
                              </span>
                            )}
                            <span className="text-[11px] text-[#565959]">
                              Ships from Rana Stores Warehouse · Sold by{' '}
                              <span className="text-[#007185]">{product.seller}</span>
                            </span>

                            <div className="pt-1.5 flex items-center gap-3">
                              <div className="w-[116px] h-7 rounded-full border-2 border-[#FFD814] bg-white flex items-center justify-between px-2">
                                <button
                                  type="button"
                                  onClick={() => handleStepItemQty(item.key, -1)}
                                  aria-label="Decrease quantity"
                                  className="flex items-center justify-center text-[#0F1111] hover:text-[#B12704]"
                                >
                                  <span className="material-symbols-outlined text-[15px]">
                                    {item.quantity === 1 ? 'delete' : 'remove'}
                                  </span>
                                </button>
                                <span className="text-[13px] font-bold tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleStepItemQty(item.key, 1)}
                                  aria-label="Increase quantity"
                                  className="flex items-center justify-center text-[#0F1111] hover:text-[#007185]"
                                >
                                  <span className="material-symbols-outlined text-[15px]">add</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right: Delivery Slot Radio Selector */}
                  <div className="md:col-span-5 flex flex-col gap-2.5 text-[13px] md:pl-4 md:border-l md:border-[#E7E7E7]">
                    <span className="font-bold text-[12px] text-[#565959] uppercase">
                      Choose a delivery &amp; install option:
                    </span>
                    <label className="flex items-start justify-between gap-2 cursor-pointer">
                      <span className="flex items-start gap-2">
                        <input
                          type="radio"
                          name="delivery-slot"
                          checked={installSlot === 'morning'}
                          onChange={() => setInstallSlot('morning')}
                          className="mt-1"
                        />
                        <span>
                          <strong className="text-[#007185]">Tomorrow, 10 AM – 2 PM</strong>
                          <div className="text-[11px] text-[#565959]">
                            Rana Express + Free Technician Install
                          </div>
                        </span>
                      </span>
                      <span className="font-semibold text-[12px]">FREE</span>
                    </label>

                    <label className="flex items-start justify-between gap-2 cursor-pointer">
                      <span className="flex items-start gap-2">
                        <input
                          type="radio"
                          name="delivery-slot"
                          checked={installSlot === 'evening'}
                          onChange={() => setInstallSlot('evening')}
                          className="mt-1"
                        />
                        <span>
                          <strong className="text-[#0F1111]">Tomorrow, 3 PM – 7 PM</strong>
                          <div className="text-[11px] text-[#565959]">
                            Standard Evening Delivery Slot
                          </div>
                        </span>
                      </span>
                      <span className="font-semibold text-[12px]">FREE</span>
                    </label>
                  </div>
                </div>
              </section>

              {/* 4. Bottom Order Confirm Bar */}
              <section className="bg-white rounded-[4px] border border-[#D5D9D9] p-5 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handlePrimaryPayClick}
                  className="px-8 py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium text-[14px] border border-[#FCD200] shadow-2xs shrink-0"
                >
                  {ctaButtonText}
                </button>
                <div className="flex flex-col">
                  <span className="text-[18px] font-bold text-[#0F1111] tabular-nums">
                    Order Total: {formatINR(orderTotal)}
                  </span>
                  <span className="text-[11px] text-[#565959]">
                    By placing your order, you agree to Rana Stores&apos;{' '}
                    <span className="text-[#007185]">privacy notice</span> and{' '}
                    <span className="text-[#007185]">conditions of use</span>.
                  </span>
                </div>
              </section>

              {/* 5. Fine Print Box */}
              <section className="bg-white rounded-[4px] border border-[#D5D9D9] p-4 text-[11px] text-[#565959] leading-relaxed">
                <p>
                  Need help? Check our <span className="text-[#007185]">help pages</span> or{' '}
                  <span className="text-[#007185]">contact us 24x7</span> (1800-202-7262).
                </p>
                <p className="mt-1.5">
                  When your order is placed, we&apos;ll send an order confirmation &amp; GST invoice.
                  If you choose an electronic payment method (UPI, credit/debit card, or EMI), your
                  transaction is protected by 256-bit encryption. If you choose Pay on Delivery, you
                  can pay via cash or UPI QR when our delivery partner hands over your sealed item.
                </p>
              </section>
            </div>

            {/* RIGHT 3 COLS: Sticky Order Summary Box */}
            <aside className="lg:col-span-3 lg:sticky lg:top-20 bg-white rounded-[4px] border border-[#D5D9D9] p-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={handlePrimaryPayClick}
                className="w-full py-2.5 px-4 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium text-[13px] border border-[#FCD200] shadow-2xs"
              >
                {ctaButtonText}
              </button>

              <p className="text-[11px] text-[#565959] text-center leading-snug pb-3 border-b border-[#E7E7E7]">
                By placing your order, you agree to Rana Stores&apos;{' '}
                <span className="text-[#007185]">privacy notice</span> and{' '}
                <span className="text-[#007185]">conditions of use</span>.
              </p>

              <dl className="flex flex-col gap-1.5 text-[12px] text-[#0F1111]">
                <div className="flex justify-between">
                  <dt>Items:</dt>
                  <dd className="tabular-nums">{formatINR(itemSaleTotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Delivery:</dt>
                  <dd className="tabular-nums">₹0</dd>
                </div>
                {effectiveCoupon > 0 && (
                  <div className="flex justify-between text-success font-medium">
                    <dt>Coupon ({couponCode}):</dt>
                    <dd className="tabular-nums">-{formatINR(effectiveCoupon)}</dd>
                  </div>
                )}
                {bankCashback > 0 && (
                  <div className="flex justify-between text-success font-medium">
                    <dt>HDFC Card Discount:</dt>
                    <dd className="tabular-nums">-{formatINR(bankCashback)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#007185]">Marketplace Fee:</dt>
                  <dd className="tabular-nums">₹{marketplaceFee}</dd>
                </div>
              </dl>

              <div className="pt-2.5 border-t border-[#E7E7E7] flex items-center justify-between">
                <span className="text-[16px] font-bold text-[#0F1111]">Order Total:</span>
                <span className="text-[17px] font-bold text-[#B12704] tabular-nums">
                  {formatINR(orderTotal)}
                </span>
              </div>

              <div className="pt-2 border-t border-[#E7E7E7] flex items-center justify-between text-[11px] text-[#565959]">
                <span className="font-bold text-[#007185]">✔ Rana Assured</span>
                <span>💎 {Math.round(orderTotal / 50)} pts earned</span>
              </div>
            </aside>
          </div>
        )}
      </main>

      {/* Modals */}
      <AddAddressModal
        open={showAddAddressModal}
        onClose={() => setShowAddAddressModal(false)}
        onSave={handleSaveAddress}
      />

      <AddCardModal
        open={showAddCardModal}
        onClose={() => setShowAddCardModal(false)}
        onSave={handleSaveCard}
      />

      {/* UPI QR Scan Confirmation Modal */}
      {showQrModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setShowQrModal(false)}
        >
          <div
            className="bg-white rounded-[10px] shadow-2xl max-w-sm w-full p-6 flex flex-col items-center text-center gap-4 border border-[#D5D9D9]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between pb-2 border-b border-[#E7E7E7]">
              <span className="font-bold text-[15px]">Scan &amp; Pay via UPI</span>
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="text-gray-500 hover:text-black"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-4 rounded-xl bg-[#F7F7F7] border border-[#D5D9D9] flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-[120px] text-[#0F1111]">
                qr_code_2
              </span>
              <span className="font-mono text-[13px] font-bold text-[#B12704]">
                Pay {formatINR(orderTotal)}
              </span>
              <span className="text-[11px] text-[#565959]">
                Scan with Google Pay, PhonePe, Paytm, or BHIM
              </span>
            </div>
            <button
              type="button"
              onClick={finalizeOrder}
              className="w-full py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium text-[13px] border border-[#FCD200]"
            >
              Confirm UPI Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
