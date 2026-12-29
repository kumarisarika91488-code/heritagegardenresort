import React, { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Lock, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { RESORT_INFO } from '../data/navigation';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { loginAdmin } = useSiteData();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setPassword('');
    setShowPassword(false);
    setError('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!password.trim()) {
      setError('Please enter the admin password.');
      return;
    }
    const ok = loginAdmin(password);
    if (ok) {
      setError('');
      setPassword('');
      onSuccess();
    } else {
      setError('Wrong password. Please try again.');
      inputRef.current?.select();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0D271B]/65 backdrop-blur-[2px] animate-backdrop-fade"
      />

      <div className="relative z-10 w-full max-w-[440px] bg-[#FDFCF8] border border-[#B99A62]/45 border-t-[3px] border-t-[#123D29] shadow-[0_32px_72px_-20px_rgba(18,61,41,0.35)] rounded-[4px] p-7 sm:p-8 animate-modal-reveal">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close admin login"
          className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center text-[#123D29] hover:bg-[#123D29]/[0.06] rounded-[3px] cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" strokeWidth={1.8} />
        </button>

        <div className="flex flex-col items-center text-center mb-7">
          <div className="w-16 h-16 rounded-full bg-[#F8F7F1] border border-[#B99A62]/40 p-1.5 mb-4 flex items-center justify-center">
            <img
              src={RESORT_INFO.logoSrc}
              alt={RESORT_INFO.brandName}
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>
          <h2
            id="admin-login-title"
            className="font-display text-[28px] leading-[1.2] text-[#123D29]"
          >
            Admin Login
          </h2>
          <p className="mt-2 text-[15px] text-[#4A5B52]">
            Enter password to edit your website.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label
              htmlFor="admin-password-input"
              className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#123D29] mb-2"
            >
              Password
            </label>
            <div className="relative">
              <Lock
                className="w-5 h-5 text-[#7D6234] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.7}
              />
              <input
                ref={inputRef}
                id="admin-password-input"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter password"
                autoComplete="current-password"
                className="w-full h-[54px] pl-11 pr-12 text-[18px] tracking-[0.12em] bg-[#FFFFFF] border-2 border-[#123D29]/25 focus:border-[#123D29] rounded-[4px] text-[#123D29] placeholder:text-[15px] placeholder:tracking-normal placeholder:text-[#7D8C84] focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="w-11 h-11 absolute right-1 top-1/2 -translate-y-1/2 inline-flex items-center justify-center text-[#4A5B52] hover:text-[#123D29] cursor-pointer rounded-[3px]"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" strokeWidth={1.7} />
                ) : (
                  <Eye className="w-5 h-5" strokeWidth={1.7} />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="px-4 py-3 text-[14px] font-medium text-[#7A2020] bg-[#FDF2F2] border border-[#7A2020]/25 rounded-[4px]"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full h-[54px] inline-flex items-center justify-center gap-2.5 bg-[#123D29] hover:bg-[#183F2C] active:scale-[0.99] text-[#FFFFFF] border border-[#B99A62]/70 rounded-[4px] text-[16px] font-semibold tracking-[0.06em] cursor-pointer transition-all"
          >
            <Lock className="w-4 h-4 text-[#E6D5B3]" strokeWidth={2} />
            <span>Open Admin Panel</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full h-[46px] text-[14px] font-medium text-[#4A5B52] hover:text-[#123D29] cursor-pointer transition-colors"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};
