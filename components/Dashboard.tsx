
import React, { useState } from 'react';
import { DailySchedule, Member, Shift } from '../types';
import { getMemberName, checkShiftReadiness, formatDatePolish, getDayISO } from '../utils';

interface DashboardProps {
  schedules: DailySchedule[];
  members: Member[];
  isLoggedIn: boolean;
  onUpdate: (schedule: DailySchedule) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ schedules, members, isLoggedIn, onUpdate }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const isoDate = getDayISO(currentDate);
  const schedule = schedules.find(s => s.date === isoDate) || {
    date: isoDate,
    morning: { rescuerIds: [] },
    afternoon: { rescuerIds: [] },
    night: { rescuerIds: [] }
  };

  const changeDay = (days: number) => {
    const next = new Date(currentDate);
    next.setDate(next.getDate() + days);
    setCurrentDate(next);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm gap-4">
        <div className="flex items-center gap-5">
          <div className="bg-red-600 text-white w-14 h-14 rounded-2xl flex flex-col items-center justify-center font-black shadow-lg">
            <span className="text-[10px] uppercase opacity-70">{currentDate.toLocaleDateString('pl-PL', { month: 'short' })}</span>
            <span className="text-2xl leading-none">{currentDate.getDate()}</span>
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Status Operacyjny</h3>
            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-1">
              {formatDatePolish(currentDate)}
            </p>
          </div>
        </div>
        <div className="flex gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button onClick={() => changeDay(-1)} className="p-2.5 bg-white dark:bg-slate-900 dark:text-white rounded-xl hover:bg-slate-50 shadow-sm transition-all">←</button>
          <button onClick={() => setCurrentDate(new Date())} className="px-6 py-2.5 bg-white dark:bg-slate-900 dark:text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-sm transition-all">Dzisiaj</button>
          <button onClick={() => changeDay(1)} className="p-2.5 bg-white dark:bg-slate-900 dark:text-white rounded-xl hover:bg-slate-50 shadow-sm transition-all">→</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ShiftCard title="Poranna" time="08:00 - 14:00" shift={schedule.morning} members={members} />
        <ShiftCard title="Popołudniowa" time="16:00 - 21:00" shift={schedule.afternoon} members={members} />
        <ShiftCard title="Nocna" time="22:00 - 08:00" shift={schedule.night} members={members} />
      </div>
    </div>
  );
};

const ShiftCard: React.FC<{ title: string; time: string; shift: Shift; members: Member[] }> = ({ title, time, shift, members }) => {
  const readiness = checkShiftReadiness(shift);
  
  const statusStyles = {
    ready: 'border-green-500 bg-green-50/30 dark:bg-green-900/10 text-green-600',
    incomplete: 'border-red-500 bg-red-50/30 dark:bg-red-900/10 text-red-600',
    empty: 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400'
  };

  return (
    <div className={`p-6 rounded-[2.5rem] border-2 transition-all shadow-sm ${statusStyles[readiness]}`}>
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Zmiana</p>
          <h4 className="text-xl font-black tracking-tight">{title.toUpperCase()}</h4>
          <p className="text-[10px] font-bold opacity-60 uppercase">{time}</p>
        </div>
        <div className={`text-[9px] font-black px-3 py-1 rounded-full border border-current uppercase tracking-wider ${readiness === 'ready' ? 'animate-pulse' : ''}`}>
          {readiness === 'ready' ? 'GOTOWY' : readiness === 'empty' ? 'PUSTY' : 'NIEPEŁNY'}
        </div>
      </div>

      <div className="space-y-4">
        <PersonRow label="Dowódca" name={getMemberName(shift.commanderId, members)} icon="D" active={!!shift.commanderId} />
        <PersonRow label="Kierowca" name={getMemberName(shift.driverId, members)} icon="K" active={!!shift.driverId} />
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <p className="text-[9px] font-black uppercase tracking-widest opacity-50 mb-2">Ratownicy ({shift.rescuerIds.length})</p>
          <div className="flex flex-wrap gap-1">
            {shift.rescuerIds.length > 0 ? (
              shift.rescuerIds.map(id => (
                <span key={id} className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                  {getMemberName(id, members)}
                </span>
              ))
            ) : (
              <span className="text-[10px] italic opacity-50">Brak obsady ratowniczej</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const PersonRow: React.FC<{ label: string; name: string; icon: string; active: boolean }> = ({ label, name, icon, active }) => (
  <div className="flex items-center gap-3">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs transition-colors ${active ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : 'bg-slate-100 text-slate-300 dark:bg-slate-800 dark:text-slate-700'}`}>
      {icon}
    </div>
    <div>
      <p className="text-[9px] font-black uppercase tracking-widest opacity-50 leading-none mb-1">{label}</p>
      <p className="text-sm font-bold tracking-tight">{name}</p>
    </div>
  </div>
);

export default Dashboard;
