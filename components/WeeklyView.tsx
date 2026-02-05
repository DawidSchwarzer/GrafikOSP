
import React, { useState, useMemo } from 'react';
import { DailySchedule, Member, Shift } from '../types';
import { getMemberName, checkShiftReadiness, getDayISO } from '../utils';

interface WeeklyViewProps {
  schedules: DailySchedule[];
  members: Member[];
  isLoggedIn: boolean;
  onUpdate: (schedule: DailySchedule) => void;
}

const WeeklyView: React.FC<WeeklyViewProps> = ({ schedules, members }) => {
  const [baseDate, setBaseDate] = useState(() => {
    const d = new Date();
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  });

  const weekDays = useMemo(() => {
    const days = [];
    const current = new Date(baseDate);
    for (let i = 0; i < 7; i++) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    return days;
  }, [baseDate]);

  const changeWeek = (direction: number) => {
    const next = new Date(baseDate);
    next.setDate(next.getDate() + direction * 7);
    setBaseDate(next);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm gap-4 transition-colors">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Harmonogram Tygodniowy</h2>
          <p className="text-sm font-medium text-slate-500">
            {weekDays[0].toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' })} - {weekDays[6].toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => changeWeek(-1)} className="px-5 py-2.5 border dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 font-black text-[10px] uppercase tracking-widest transition-all">Wstecz</button>
          <button onClick={() => changeWeek(1)} className="px-5 py-2.5 border dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 font-black text-[10px] uppercase tracking-widest transition-all">Dalej</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {weekDays.map(day => {
          const iso = getDayISO(day);
          const sched = schedules.find(s => s.date === iso);
          const isToday = getDayISO(new Date()) === iso;

          return (
            <div key={iso} className={`flex flex-col gap-3 p-4 rounded-3xl border transition-all ${isToday ? 'bg-red-50/30 border-red-200 dark:bg-red-900/10 dark:border-red-900/40 ring-2 ring-red-100 dark:ring-red-900/10' : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'}`}>
              <div className="pb-2 border-b border-slate-100 dark:border-slate-800 flex justify-between items-end">
                <div>
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{day.toLocaleDateString('pl-PL', { weekday: 'long' })}</h3>
                  <span className={`text-xl font-black ${isToday ? 'text-red-600' : 'text-slate-800 dark:text-slate-200'}`}>{day.getDate()}</span>
                </div>
                {isToday && <span className="bg-red-600 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest mb-1">Dziś</span>}
              </div>
              <div className="space-y-2">
                <MiniShift label="RANO" shift={sched?.morning} members={members} />
                <MiniShift label="POP" shift={sched?.afternoon} members={members} />
                <MiniShift label="NOC" shift={sched?.night} members={members} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const MiniShift: React.FC<{ label: string; shift?: Shift; members: Member[] }> = ({ label, shift, members }) => {
  const readiness = checkShiftReadiness(shift);
  const color = readiness === 'ready' ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : readiness === 'empty' ? 'bg-slate-50 text-slate-300 dark:bg-slate-800 dark:text-slate-700' : 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400';

  return (
    <div className={`p-2 rounded-xl border border-transparent ${color} text-[9px] font-bold truncate`}>
      {label}: {getMemberName(shift?.commanderId, members).split(' ')[1] || '---'} / {getMemberName(shift?.driverId, members).split(' ')[1] || '---'} ({shift?.rescuerIds.length || 0})
    </div>
  );
};

export default WeeklyView;
