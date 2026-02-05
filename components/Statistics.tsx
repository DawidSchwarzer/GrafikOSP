
import React, { useMemo } from 'react';
import { DailySchedule, Member } from '../types';

interface StatisticsProps {
  schedules: DailySchedule[];
  members: Member[];
}

const Statistics: React.FC<StatisticsProps> = ({ schedules, members }) => {
  const ranking = useMemo(() => {
    const counts: Record<string, number> = {};
    members.forEach(m => counts[m.id] = 0);

    schedules.forEach(day => {
      const shifts = [day.morning, day.afternoon, day.night];
      shifts.forEach(s => {
        if (s.commanderId) counts[s.commanderId]++;
        if (s.driverId) counts[s.driverId]++;
        s.rescuerIds.forEach(id => counts[id]++);
      });
    });

    return Object.entries(counts)
      .map(([id, count]) => ({
        id,
        count,
        member: members.find(m => m.id === id)
      }))
      .filter(r => r.member && r.count > 0)
      .sort((a, b) => b.count - a.count);
  }, [schedules, members]);

  const maxCount = ranking[0]?.count || 1;

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-5">
          <div className="bg-amber-500 text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-200 dark:shadow-none">
            <span className="text-2xl">🏆</span>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none">Ranking Aktywności</h2>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">Udział w dyżurach bojowych</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-8">
          <StatMini label="Wszystkich" value={ranking.length.toString()} />
          <StatMini label="Top Wynik" value={maxCount.toString()} />
          <StatMini label="Dyżurów" value={(schedules.length * 3).toString()} />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/50">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Najaktywniejsi Strażacy</h3>
        </div>
        <div className="divide-y divide-slate-50 dark:divide-slate-800">
          {ranking.length > 0 ? (
            ranking.map((row, idx) => (
              <div key={row.id} className="p-6 flex items-center gap-6 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm border-2 ${idx < 3 ? 'border-amber-400 text-amber-500 bg-amber-50 dark:bg-amber-900/20' : 'border-slate-100 dark:border-slate-800 text-slate-300'}`}>
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-end mb-2">
                    <span className="font-black text-slate-800 dark:text-slate-200 uppercase tracking-tight">{row.member?.firstName} {row.member?.lastName}</span>
                    <span className="text-xs font-black text-slate-900 dark:text-slate-100">{row.count} dyżurów</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 ${idx < 3 ? 'bg-red-600' : 'bg-slate-400 dark:bg-slate-600'}`}
                      style={{ width: `${(row.count / maxCount) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-20 text-center text-slate-400 font-bold italic">Brak danych do wyświetlenia</div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatMini: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="text-center">
    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <p className="text-xl font-black text-slate-900 dark:text-white leading-none tracking-tighter">{value}</p>
  </div>
);

export default Statistics;
