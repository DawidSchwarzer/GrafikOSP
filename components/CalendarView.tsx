
import React, { useState } from 'react';
import { DailySchedule, Member } from '../types';
import { checkShiftReadiness } from '../utils';
import ShiftEditModal from './ShiftEditModal';

interface CalendarViewProps {
  schedules: DailySchedule[];
  members: Member[];
  isLoggedIn: boolean;
  onUpdate: (schedule: DailySchedule) => void;
  onDelete: (date: string) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ schedules, members, isLoggedIn, onUpdate, onDelete }) => {
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const emptyDays = firstDay === 0 ? 6 : firstDay - 1;

  const monthName = viewDate.toLocaleString('pl-PL', { month: 'long', year: 'numeric' });

  const renderCells = () => {
    const cells = [];
    for (let i = 0; i < emptyDays; i++) {
      cells.push(<div key={`empty-${i}`} className="h-32 bg-slate-50/30 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-800 opacity-20" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const sched = schedules.find(s => s.date === dateStr);
      const isToday = new Date().toISOString().split('T')[0] === dateStr;

      cells.push(
        <div 
          key={dateStr}
          onClick={() => setSelectedDate(dateStr)}
          className={`h-32 p-2 border border-slate-100 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group overflow-hidden ${isToday ? 'bg-red-50/20 dark:bg-red-900/10 ring-1 ring-inset ring-red-200 dark:ring-red-900/20' : 'bg-white dark:bg-slate-900'}`}
        >
          <div className="flex justify-between items-center mb-1">
            <span className={`text-[11px] font-black ${isToday ? 'bg-red-600 text-white w-5 h-5 flex items-center justify-center rounded-full' : 'text-slate-400'}`}>{day}</span>
            {sched && <StatusDot sched={sched} />}
          </div>
          {sched && (
            <div className="space-y-1">
              <MiniIndicator label="R" readiness={checkShiftReadiness(sched.morning)} />
              <MiniIndicator label="P" readiness={checkShiftReadiness(sched.afternoon)} />
              <MiniIndicator label="N" readiness={checkShiftReadiness(sched.night)} />
            </div>
          )}
        </div>
      );
    }
    return cells;
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden transition-colors">
      <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
        <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">{monthName}</h2>
        <div className="flex gap-2">
          <button onClick={() => setViewDate(new Date(year, month - 1, 1))} className="p-3 bg-white dark:bg-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-2xl hover:shadow-md transition-all">←</button>
          <button onClick={() => setViewDate(new Date())} className="px-6 py-2.5 bg-white dark:bg-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:shadow-md transition-all">Dziś</button>
          <button onClick={() => setViewDate(new Date(year, month + 1, 1))} className="p-3 bg-white dark:bg-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-2xl hover:shadow-md transition-all">→</button>
        </div>
      </div>
      <div className="grid grid-cols-7 text-center bg-slate-50/30 dark:bg-slate-800/30 border-b border-slate-100 dark:border-slate-800">
        {['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Ndz'].map(d => (
          <div key={d} className="py-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {renderCells()}
      </div>

      {selectedDate && (
        <ShiftEditModal 
          date={selectedDate} 
          schedule={schedules.find(s => s.date === selectedDate)}
          members={members}
          isLoggedIn={isLoggedIn}
          onClose={() => setSelectedDate(null)}
          onSave={onUpdate}
          onDelete={onDelete}
        />
      )}
    </div>
  );
};

const StatusDot: React.FC<{ sched: DailySchedule }> = ({ sched }) => {
  const allReady = checkShiftReadiness(sched.morning) === 'ready' && 
                   checkShiftReadiness(sched.afternoon) === 'ready' && 
                   checkShiftReadiness(sched.night) === 'ready';
  return <div className={`w-2 h-2 rounded-full ${allReady ? 'bg-green-500' : 'bg-red-500'}`} />;
};

const MiniIndicator: React.FC<{ label: string; readiness: string }> = ({ label, readiness }) => (
  <div className={`text-[8px] font-black px-1.5 py-0.5 rounded truncate flex items-center gap-1 ${readiness === 'ready' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : readiness === 'empty' ? 'bg-slate-50 text-slate-300 dark:bg-slate-800 dark:text-slate-700' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
    <span>{label}:</span>
    <span className="uppercase">{readiness === 'ready' ? 'OK' : readiness === 'empty' ? '---' : 'BRAK'}</span>
  </div>
);

export default CalendarView;
