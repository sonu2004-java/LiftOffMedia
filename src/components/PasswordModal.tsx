'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface PasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  redirectTo: string;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ isOpen, onClose, redirectTo }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setPassword('');
      setError('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '8920305461') {
      onClose();
      router.push(redirectTo);
    } else {
      setError('Incorrect password. Please try again.');
      setShake(true);
      setPassword('');
      setTimeout(() => setShake(false), 500);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className={`bg-background border border-border w-full max-w-sm mx-4 p-8 ${shake ? 'animate-shake' : ''}`}
      >
        <div className="mb-6">
          <h2 className="font-display text-xl tracking-[0.2em] uppercase font-light text-foreground mb-1">
            Dashboard Access
          </h2>
          <p className="text-[11px] text-muted-foreground tracking-[0.15em] uppercase">
            Enter password to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              ref={inputRef}
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              placeholder="Password"
              className="w-full bg-transparent border border-border text-foreground placeholder-muted-foreground px-4 py-3 text-sm tracking-[0.1em] focus:outline-none focus:border-foreground/50 transition-colors"
            />
            {error && (
              <p className="mt-2 text-[11px] text-red-400 tracking-[0.1em]">{error}</p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-foreground text-background text-[10px] font-bold tracking-[0.3em] uppercase py-3 hover:bg-foreground/90 transition-colors"
            >
              Enter
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-border text-muted-foreground text-[10px] font-bold tracking-[0.3em] uppercase py-3 hover:text-foreground hover:border-foreground/50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-8px); }
          80% { transform: translateX(8px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default PasswordModal;
