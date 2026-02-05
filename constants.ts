
import { Member, DailySchedule, Role } from './types';

export const ACCESS_CODE = "MORAWA";
export const ADMIN_CREDENTIALS = {
  login: "BECZALA",
  pass: "SIANOCIEPY2026"
};

export const ROLES: Role[] = ['Dowódca', 'Kierowca', 'Ratownik'];

export const INITIAL_MEMBERS: Member[] = [
  { id: '1', firstName: 'Jan', lastName: 'Kowalski', roles: ['Dowódca', 'Ratownik'], phoneNumber: '111222333', isAvailable: true },
  { id: '2', firstName: 'Piotr', lastName: 'Nowak', roles: ['Kierowca', 'Ratownik'], phoneNumber: '444555666', isAvailable: true },
  { id: '3', firstName: 'Adam', lastName: 'Wisniewski', roles: ['Ratownik'], phoneNumber: '777888999', isAvailable: true },
  { id: '4', firstName: 'Marek', lastName: 'Zieliński', roles: ['Ratownik'], phoneNumber: '000111222', isAvailable: true },
  { id: '5', firstName: 'Łukasz', lastName: 'Dąbrowski', roles: ['Ratownik'], phoneNumber: '333444555', isAvailable: true },
];

export const INITIAL_SCHEDULES: DailySchedule[] = [];
