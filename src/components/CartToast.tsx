import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export const CartToast: React.FC = () => {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full bg-[#0F1111] text-white rounded-2xl shadow-2xl border border-white/10 p-3.5 flex items-center gap-3 animate-[fadeIn_150ms_ease-out]">
      {toast.productImage ? (
        <div className="w-11 h-11 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
          <img src={toast.productImage} alt="" className="max-h-full max-w-full object-contain" />
        </div>
      ) : (
        <span className="w-9 h-9 rounded-full bg-success text-white flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[18px]">check</span>
        </span>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-medium text-white line-clamp-2">{toast.text}</p>
        <div className="flex items-center gap-3 mt-1">
          <Link
            to="/cart"
            onClick={dismissToast}
            className="text-[12px] font-semibold text-festival-gold hover:underline"
          >
            Go to Cart
          </Link>
          <Link
            to="/checkout"
            onClick={dismissToast}
            className="text-[12px] font-semibold text-white/80 hover:text-white hover:underline"
          >
            Proceed to Buy
          </Link>
        </div>
      </div>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="text-white/60 hover:text-white p-1"
      >
        <span className="material-symbols-outlined text-[18px]">close</span>
      </button>
    </div>
  );
};
