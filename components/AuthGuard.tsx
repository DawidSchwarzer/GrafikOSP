
import React, { useState } from 'react';
import { ACCESS_CODE } from '../constants';

interface AuthGuardProps {
  onGrant: () => void;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ onGrant }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.toUpperCase() === ACCESS_CODE) {
      onGrant();
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[3rem] p-10 shadow-2xl border-b-8 border-red-600 animate-fade-in transition-colors">
        <div className="bg-slate-100 dark:bg-slate-800 w-20 h-20 rounded-[1.8rem] flex items-center justify-center mx-auto mb-8">
          <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter uppercase text-center">Autoryzacja Systemu</h1>
        <p className="text-slate-400 dark:text-slate-500 font-bold mb-10 text-[10px] uppercase tracking-[0.2em] text-center">Wprowadź kod dostępu jednostki</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <input 
            autoFocus
            type="password"
            value={code}
            onChange={e => setCode(e.target.value)}
            placeholder="KOD DOSTĘPU"
            className={`w-full p-6 bg-slate-50 dark:bg-slate-800 border-2 rounded-[2rem] text-center text-2xl font-black tracking-[0.5em] outline-none transition-all dark:text-white ${error ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-slate-100 dark:border-slate-700 focus:border-red-600'}`}
          />
          <button className="w-full bg-slate-900 dark:bg-red-600 hover:bg-black dark:hover:bg-red-700 text-white py-6 rounded-[2rem] font-black text-xs uppercase tracking-widest active:scale-[0.98] transition-all shadow-xl shadow-slate-200 dark:shadow-none">
            Wejdź do systemu
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthGuard;
