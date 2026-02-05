
import React, { useState } from 'react';
import { Member, Role } from '../types';
import { ROLES } from '../constants';

interface MembersListProps {
  members: Member[];
  isLoggedIn: boolean;
  onUpsert: (m: Member) => void;
  onDelete: (id: string) => void;
}

const MembersList: React.FC<MembersListProps> = ({ members, isLoggedIn, onUpsert, onDelete }) => {
  const [editing, setEditing] = useState<Member | null>(null);
  const [search, setSearch] = useState('');

  const filtered = members.filter(m => 
    `${m.firstName} ${m.lastName}`.toLowerCase().includes(search.toLowerCase())
  ).sort((a,b) => a.lastName.localeCompare(b.lastName));

  const startAdd = () => {
    setEditing({
      id: Math.random().toString(36).substr(2, 9),
      firstName: '',
      lastName: '',
      roles: ['Ratownik'],
      isAvailable: true,
      phoneNumber: ''
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none">Baza Strażaków</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">Jednostka OSP Szopienice</p>
        </div>
        <div className="flex w-full md:w-auto gap-3">
          <input 
            type="text" 
            placeholder="Szukaj..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 md:w-64 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-2xl px-4 py-3 text-xs font-bold"
          />
          {isLoggedIn && (
            <button onClick={startAdd} className="bg-red-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg">Dodaj</button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(member => (
          <div key={member.id} className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-slate-900 dark:bg-slate-800 rounded-2xl flex items-center justify-center font-black text-white text-xl uppercase">
                {member.firstName[0]}{member.lastName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-black text-slate-900 dark:text-white text-lg leading-none truncate">{member.firstName} {member.lastName}</h3>
                <div className="flex flex-wrap gap-1 mt-2">
                  {member.roles.map(r => (
                    <span key={r} className="text-[8px] font-black px-1.5 py-0.5 rounded bg-slate-50 dark:bg-slate-800 text-slate-400 border border-slate-100 dark:border-slate-700 uppercase">{r}</span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center text-[10px] font-bold">
                <span className="text-slate-400 uppercase tracking-widest">Telefon</span>
                <span className="text-slate-700 dark:text-slate-300 font-black">{member.phoneNumber || 'Brak'}</span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-bold">
                <span className="text-slate-400 uppercase tracking-widest">Status</span>
                <span className={member.isAvailable ? 'text-green-500' : 'text-red-500'}>{member.isAvailable ? 'AKTYWNY' : 'URLOP'}</span>
              </div>
            </div>

            {isLoggedIn && (
              <div className="flex gap-2">
                <button 
                  onClick={() => setEditing(member)}
                  className="flex-1 py-3 text-[10px] font-black uppercase tracking-widest bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-900 hover:text-white transition-all"
                >
                  Edytuj
                </button>
                <button 
                  onClick={() => onDelete(member.id)}
                  className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-red-600 bg-red-50 dark:bg-red-900/10 rounded-xl hover:bg-red-600 hover:text-white transition-all"
                >
                  Usuń
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[200] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden p-8 animate-slide-up">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6">Profil Strażaka</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label="Imię" value={editing.firstName} onChange={v => setEditing({...editing, firstName: v})} />
                <Input label="Nazwisko" value={editing.lastName} onChange={v => setEditing({...editing, lastName: v})} />
              </div>
              <Input label="Nr telefonu" value={editing.phoneNumber || ''} onChange={v => setEditing({...editing, phoneNumber: v})} />
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Funkcje</label>
                <div className="grid grid-cols-3 gap-2">
                  {ROLES.map(role => (
                    <button
                      key={role}
                      onClick={() => {
                        const next = editing.roles.includes(role) 
                          ? editing.roles.filter(r => r !== role)
                          : [...editing.roles, role];
                        setEditing({...editing, roles: next});
                      }}
                      className={`py-3 text-[10px] font-black rounded-xl border transition-all ${editing.roles.includes(role) ? 'bg-red-600 border-red-600 text-white' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'}`}
                    >
                      {role.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setEditing(null)} className="flex-1 py-4 font-black text-xs text-slate-400 uppercase tracking-widest">Anuluj</button>
              <button 
                onClick={() => { onUpsert(editing); setEditing(null); }}
                className="flex-[2] bg-slate-900 dark:bg-slate-100 dark:text-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest"
              >
                Zapisz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Input: React.FC<{ label: string; value: string; onChange: (v: string) => void }> = ({ label, value, onChange }) => (
  <div>
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">{label}</label>
    <input 
      type="text" 
      value={value} 
      onChange={e => onChange(e.target.value)}
      className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl p-3 text-sm font-bold"
    />
  </div>
);

export default MembersList;
