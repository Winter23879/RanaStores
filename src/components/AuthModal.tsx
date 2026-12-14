import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    authModalTab,
    setAuthModalOpen,
    loginCustomer,
    signupCustomer,
  } = useStore();

  const [loginInput, setLoginInput] = useState('krishna@ranastores.in');
  const [loginPassword, setLoginPassword] = useState('demo1234');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [error, setError] = useState('');

  if (!authModalOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginCustomer(loginInput, loginPassword);
    if (!res.ok) setError(res.error || 'Login failed');
    else setError('');
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const res = signupCustomer({
      name: signupName,
      email: signupEmail,
      phone: signupPhone,
      password: signupPassword,
    });
    if (!res.ok) setError(res.error || 'Sign up failed');
    else setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={() => setAuthModalOpen(false)}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-[#D5D9D9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-light-primary text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-festival-gold text-[#0F1111] flex items-center justify-center font-headline font-bold">
              R
            </span>
            <div>
              <h2 className="font-headline text-[17px] font-bold leading-tight">
                Rana Stores Account
              </h2>
              <p className="text-[11px] text-white/75">
                Orders, GST invoices, saved addresses &amp; faster checkout
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 border-b border-gray-200 bg-[#F8F9FB]">
          <button
            type="button"
            onClick={() => {
              setAuthModalOpen(true, 'login');
              setError('');
            }}
            className={`py-3 text-[13px] font-bold border-b-2 transition-colors ${
              authModalTab === 'login'
                ? 'border-[#002046] text-[#0F1111] bg-white'
                : 'border-transparent text-gray-500 hover:text-[#0F1111]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthModalOpen(true, 'signup');
              setError('');
            }}
            className={`py-3 text-[13px] font-bold border-b-2 transition-colors ${
              authModalTab === 'signup'
                ? 'border-[#002046] text-[#0F1111] bg-white'
                : 'border-transparent text-gray-500 hover:text-[#0F1111]'
            }`}
          >
            Create Account
          </button>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 rounded-lg bg-deal-red/10 border border-deal-red/30 px-3 py-2 text-[12px] text-deal-red font-medium">
              {error}
            </div>
          )}

          {authModalTab === 'login' ? (
            <form onSubmit={handleLogin} className="flex flex-col gap-3.5 text-[13px]">
              <label className="flex flex-col gap-1">
                <span className="font-bold">Email or mobile phone number</span>
                <input
                  type="text"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="you@example.com or +91 98480 12345"
                  className="rounded-lg border border-gray-300 px-3 py-2 focus:border-[#007185] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-bold">Password</span>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter password"
                  className="rounded-lg border border-gray-300 px-3 py-2 focus:border-[#007185] focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-semibold text-[13px] border border-[#FCD200] mt-1"
              >
                Sign In
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="flex flex-col gap-3 text-[13px]">
              <label className="flex flex-col gap-1">
                <span className="font-bold">Your name</span>
                <input
                  type="text"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  placeholder="First and last name"
                  className="rounded-lg border border-gray-300 px-3 py-2 focus:border-[#007185] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-bold">Email address</span>
                <input
                  type="email"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="rounded-lg border border-gray-300 px-3 py-2 focus:border-[#007185] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-bold">Mobile number</span>
                <input
                  type="tel"
                  value={signupPhone}
                  onChange={(e) => setSignupPhone(e.target.value)}
                  placeholder="+91 98480 12345"
                  className="rounded-lg border border-gray-300 px-3 py-2 focus:border-[#007185] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-bold">Password</span>
                <input
                  type="password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  placeholder="At least 4 characters"
                  className="rounded-lg border border-gray-300 px-3 py-2 focus:border-[#007185] focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-semibold text-[13px] border border-[#FCD200] mt-1"
              >
                Create your Rana Stores account
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
