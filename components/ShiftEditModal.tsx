
import React, { useState } from 'react';
import { DailySchedule, Member, Shift } from '../types';
import { getMemberName } from '../utils';

interface ShiftEditModalProps {
  date: string;
  schedule?: DailySchedule;
  members: Member[];
  isLoggedIn: boolean;
  onClose: () => void;
  onSave: (s: DailySchedule) => void;
  onDelete: (date: string) => void;
}

const ShiftEditModal: React.FC<ShiftEditModalProps> = ({ date, schedule, members, isLoggedIn, onClose, onSave, onDelete }) => {
  const [data, setData] = useState<DailySchedule>(schedule || {
    date,
    morning: { rescuerIds: [] },
    afternoon: { rescuerIds: [] },
    night: { rescuerIds: [] }
  });

  const updateShift = (type: 'morning' | 'afternoon' | 'night', field: keyof Shift, value: any) => {
    setData(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [field]: value
      }
    }));
  };

  const toggleRescuer = (type: 'morning' | 'afternoon' | 'night', id: string) => {
    const rescuers = data[type].rescuerIds;
    const next = rescuers.includes(id) ? rescuers.filter(rid => rid !== id) : [...rescuers, id];
    updateShift(type, 'rescuerIds', next);
  };

  const renderShiftForm = (type: 'morning' | 'afternoon' | 'night', title: string) => {
    const shift = data[type];
    const commanders = members.filter(m => m.roles.includes('Dowódca'));
    const drivers = members.filter(m => m.roles.includes('Kierowca'));
    const rescuers = members.filter(m => m.roles.includes('Ratownik'));

    return (
      <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4">
        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase mb-1 block">Dowódca</label>
            {isLoggedIn ? (
              <select 
                value={shift.commanderId || ''} 
                onChange={e => updateShift(type, 'commanderId', e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs font-bold"
              >
                <option value="">Wybierz...</option>
                {commanders.map(m => <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>)}
              </select>
            ) : (
              <div className="text-xs font-black text-slate-700 dark:text-slate-300">{getMemberName(shift.commanderId, members)}</div>
            )}
          </div>
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase mb-1 block">Kierowca</label>
            {isLoggedIn ? (
              <select 
                value={shift.driverId || ''} 
                onChange={e => updateShift(type, 'driverId', e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs font-bold"
              >
                <option value="">Wybierz...</option>
                {drivers.map(m => <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>)}
              </select>
            ) : (
              <div className="text-xs font-black text-slate-700 dark:text-slate-300">{getMemberName(shift.driverId, members)}</div>
            )}
          </div>
        </div>
        <div>
          <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block">Ratownicy ({shift.rescuerIds.length})</label>
          <div className="flex flex-wrap gap-1">
            {isLoggedIn ? (
              rescuers.map(m => (
                <button
                  key={m.id}
                  onClick={() => toggleRescuer(type, m.id)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black border transition-all ${shift.rescuerIds.includes(m.id) ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 border-slate-900 dark:border-slate-100' : 'bg-white dark:bg-slate-900 text-slate-500 border-slate-200 dark:border-slate-700 hover:bg-slate-50'}`}
                >
                  {m.lastName}
                </button>
              ))
            ) : (
              shift.rescuerIds.length > 0 ? (
                shift.rescuerIds.map(id => <span key={id} className="text-[10px] font-bold px-2 py-1 bg-white dark:bg-slate-900 border dark:border-slate-700 rounded-lg">{getMemberName(id, members)}</span>)
              ) : <span className="text-[10px] italic text-slate-400">Brak</span>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
        <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
          <div>
            <h3 className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white">Edycja Dnia</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{date}</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center text-2xl font-bold bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-full">×</button>
        </div>
        <div className="p-8 space-y-6 overflow-y-auto">
          {renderShiftForm('morning', '08:00 - 14:00')}
          {renderShiftForm('afternoon', '16:00 - 21:00')}
          {renderShiftForm('night', '22:00 - 08:00')}
        </div>
        <div className="p-8 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-between gap-4">
          <button 
            onClick={() => { if(confirm('Wyczyścić ten dzień?')) { onDelete(date); onClose(); } }}
            className="px-6 py-3 font-black text-xs text-red-600 uppercase tracking-widest"
          >
            Wyczyść
          </button>
          <div className="flex gap-3">
            <button onClick={onClose} className="px-6 py-3 font-black text-xs text-slate-400 uppercase tracking-widest">Anuluj</button>
            {isLoggedIn && (
              <button 
                onClick={() => { onSave(data); onClose(); }}
                className="bg-red-600 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-red-100"
              >
                Zapisz zmiany
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShiftEditModal;
