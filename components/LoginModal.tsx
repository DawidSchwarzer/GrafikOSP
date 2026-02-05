
import React, { useState } from 'react';
import { ADMIN_CREDENTIALS } from '../constants';

interface LoginModalProps {
  onClose: () => void;
  onLogin: (user: string) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onClose, onLogin }) => {
  const [login, setLogin] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login === ADMIN_CREDENTIALS.login && pass === ADMIN_CREDENTIALS.pass) {
      onLogin(login);
    } else {
      setError('Błędne dane logowania');
    }
  };

  return (
    <div className="fixed inset-0 z-[250] bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-[3rem] p-10 shadow-2xl animate-slide-up border dark:border-slate-800">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2 text-center tracking-tighter uppercase">Panel Admina</h2>
        <p className="text-slate-400 font-bold mb-8 text-[10px] uppercase tracking-widest text-center">Zaloguj się aby edytować</p>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="text" 
            placeholder="Login" 
            value={login}
            onChange={e => setLogin(e.target.value)}
            className="w-full p-4 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-2xl text-sm font-bold dark:text-white focus:ring-2 focus:ring-red-600 outline-none"
          />
          <input 
            type="password" 
            placeholder="Hasło" 
            value={pass}
            onChange={e => setPass(e.target.value)}
            className="w-full p-4 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-2xl text-sm font-bold dark:text-white focus:ring-2 focus:ring-red-600 outline-none"
          />
          {error && <p className="text-red-600 text-[10px] font-black uppercase text-center">{error}</p>}
          <div className="pt-4 flex flex-col gap-2">
            <button className="w-full bg-red-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-700 transition-all shadow-lg shadow-red-100 dark:shadow-none">Zaloguj</button>
            <button type="button" onClick={onClose} className="w-full py-2 font-black text-[10px] text-slate-400 uppercase tracking-widest">Anuluj</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
