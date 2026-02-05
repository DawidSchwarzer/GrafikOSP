
export type Role = 'Dowódca' | 'Kierowca' | 'Ratownik';

export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  roles: Role[];
  isAvailable: boolean;
}

export interface Shift {
  commanderId?: string;
  driverId?: string;
  rescuerIds: string[];
}

export interface DailySchedule {
  date: string; // YYYY-MM-DD
  morning: Shift;
  afternoon: Shift;
  night: Shift;
}

export type Tab = 'dashboard' | 'weekly' | 'calendar' | 'statistics' | 'members';

export interface AuthState {
  isLoggedIn: boolean;
  username: string | null;
}

export type Readiness = 'ready' | 'incomplete' | 'empty';
