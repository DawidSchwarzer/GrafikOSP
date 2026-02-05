
import React from 'react';
import { AuthState, Tab } from '../types';

interface HeaderProps {
  auth: AuthState;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  onLoginClick: () => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ auth, activeTab, setActiveTab, onLoginClick, onLogout, theme, toggleTheme }) => {
  const navItems: { id: Tab; label: string }[] = [
    { id: 'dashboard', label: 'Dziś' },
    { id: 'weekly', label: 'Tydzień' },
    { id: 'calendar', label: 'Miesiąc' },
    { id: 'statistics', label: 'Ranking' },
    { id: 'members', label: 'Strażacy' },
  ];

  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-red-600 p-2 rounded-xl shadow-lg shadow-red-200 dark:shadow-red-900/20">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="font-black text-lg tracking-tight leading-none text-slate-900 dark:text-white uppercase">OSP Szopienice</h1>
            <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-0.5">System Grafik</p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`text-[10px] font-black uppercase tracking-widest px-5 py-2 rounded-xl transition-all active:scale-95 ${
                activeTab === item.id 
                  ? 'text-red-600 bg-white dark:bg-slate-900 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          
          {auth.isLoggedIn ? (
            <button
              onClick={onLogout}
              className="bg-slate-900 dark:bg-slate-800 hover:bg-black text-white text-[10px] font-black uppercase tracking-widest px-4 py-2.5 rounded-xl transition-all"
            >
              Wyloguj
            </button>
          ) : (
            <button
              onClick={onLoginClick}
              className="bg-red-600 hover:bg-red-700 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2.5 rounded-xl transition-all shadow-md shadow-red-200 dark:shadow-none"
            >
              Login
            </button>
          )}
        </div>
      </div>

      <div className="lg:hidden flex border-t border-slate-100 dark:border-slate-800 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex-1 py-4 px-4 text-center text-[10px] font-black tracking-widest transition-all ${
              activeTab === item.id ? 'text-red-600 border-b-2 border-red-600' : 'text-slate-400'
            }`}
          >
            {item.label.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  );
};

export default Header;
