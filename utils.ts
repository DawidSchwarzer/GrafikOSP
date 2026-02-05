
import { Member, Shift, Readiness } from './types';

export const getMemberName = (id: string | undefined, members: Member[]): string => {
  if (!id) return '---';
  const member = members.find(m => m.id === id);
  if (!member) return '---';
  return `${member.firstName} ${member.lastName}`;
};

export const checkShiftReadiness = (shift: Shift | undefined): Readiness => {
  if (!shift || (!shift.commanderId && !shift.driverId && shift.rescuerIds.length === 0)) {
    return 'empty';
  }
  const hasCommander = !!shift.commanderId;
  const hasDriver = !!shift.driverId;
  const rescuersCount = shift.rescuerIds.length;

  if (hasCommander && hasDriver && rescuersCount >= 3) {
    return 'ready';
  }
  return 'incomplete';
};

export const formatDatePolish = (date: Date): string => {
  return date.toLocaleDateString('pl-PL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

export const getDayISO = (date: Date): string => {
  return date.toISOString().split('T')[0];
};
