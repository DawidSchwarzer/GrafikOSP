
import React, { useState, useEffect } from 'react';
import { AuthState, Tab, Member, DailySchedule } from './types';
import { INITIAL_MEMBERS } from './constants';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import WeeklyView from './components/WeeklyView';
import CalendarView from './components/CalendarView';
import Statistics from './components/Statistics';
import MembersList from './components/MembersList';
import AuthGuard from './components/AuthGuard';
import LoginModal from './components/LoginModal';

// Firebase imports
import { db } from './firebase';
import { 
  collection, 
  onSnapshot, 
  doc, 
  setDoc, 
  deleteDoc, 
  query 
} from "firebase/firestore";

const App: React.FC = () => {
  const [hasAccess, setHasAccess] = useState<boolean>(() => sessionStorage.getItem('osp_access') === 'true');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem('osp_theme') as 'light' | 'dark') || 'light');
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [auth, setAuth] = useState<AuthState>(() => {
    const saved = localStorage.getItem('osp_admin_auth');
    return saved ? JSON.parse(saved) : { isLoggedIn: false, username: null };
  });

  const [members, setMembers] = useState<Member[]>([]);
  const [schedules, setSchedules] = useState<DailySchedule[]>([]);

  // Theme effect
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('osp_theme', theme);
  }, [theme]);

  // Auth persistence
  useEffect(() => {
    localStorage.setItem('osp_admin_auth', JSON.stringify(auth));
  }, [auth]);

  // Real-time Listeners for Firestore
  useEffect(() => {
    if (!hasAccess) return;

    // Listen to Members
    const qMembers = query(collection(db, "members"));
    const unsubMembers = onSnapshot(qMembers, (snapshot) => {
      const membersData: Member[] = [];
      snapshot.forEach((doc) => membersData.push({ id: doc.id, ...doc.data() } as Member));
      
      // If DB is empty, seed with initial members (only if logged in or for first time)
      if (membersData.length === 0 && auth.isLoggedIn) {
        INITIAL_MEMBERS.forEach(m => upsertMember(m));
      } else {
        setMembers(membersData);
      }
    });

    // Listen to Schedules
    const qSchedules = query(collection(db, "schedules"));
    const unsubSchedules = onSnapshot(qSchedules, (snapshot) => {
      const schedulesData: DailySchedule[] = [];
      snapshot.forEach((doc) => schedulesData.push(doc.data() as DailySchedule));
      setSchedules(schedulesData);
    });

    return () => {
      unsubMembers();
      unsubSchedules();
    };
  }, [hasAccess, auth.isLoggedIn]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  const handleGrantAccess = () => {
    setHasAccess(true);
    sessionStorage.setItem('osp_access', 'true');
  };

  const handleLogout = () => {
    setAuth({ isLoggedIn: false, username: null });
  };

  // Cloud Update Functions
  const updateSchedule = async (newDay: DailySchedule) => {
    try {
      await setDoc(doc(db, "schedules", newDay.date), newDay);
    } catch (e) {
      console.error("Błąd zapisu grafiku: ", e);
    }
  };

  const deleteSchedule = async (date: string) => {
    try {
      await deleteDoc(doc(db, "schedules", date));
    } catch (e) {
      console.error("Błąd usuwania grafiku: ", e);
    }
  };

  const upsertMember = async (member: Member) => {
    try {
      const { id, ...data } = member;
      await setDoc(doc(db, "members", id), data);
    } catch (e) {
      console.error("Błąd zapisu strażaka: ", e);
    }
  };

  const deleteMember = async (id: string) => {
    if (confirm('Czy na pewno chcesz usunąć strażaka?')) {
      try {
        await deleteDoc(doc(db, "members", id));
      } catch (e) {
        console.error("Błąd usuwania strażaka: ", e);
      }
    }
  };

  if (!hasAccess) {
    return <AuthGuard onGrant={handleGrantAccess} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Header 
        auth={auth} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLoginClick={() => setIsLoginModalOpen(true)} 
        onLogout={handleLogout}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="container mx-auto px-4 py-8 max-w-7xl flex-1 animate-fade-in">
        {activeTab === 'dashboard' && (
          <Dashboard 
            schedules={schedules} 
            members={members} 
            isLoggedIn={auth.isLoggedIn} 
            onUpdate={updateSchedule} 
          />
        )}
        {activeTab === 'weekly' && (
          <WeeklyView 
            schedules={schedules} 
            members={members} 
            isLoggedIn={auth.isLoggedIn} 
            onUpdate={updateSchedule} 
          />
        )}
        {activeTab === 'calendar' && (
          <CalendarView 
            schedules={schedules} 
            members={members} 
            isLoggedIn={auth.isLoggedIn} 
            onUpdate={updateSchedule}
            onDelete={deleteSchedule}
          />
        )}
        {activeTab === 'statistics' && (
          <Statistics 
            schedules={schedules} 
            members={members} 
          />
        )}
        {activeTab === 'members' && (
          <MembersList 
            members={members} 
            isLoggedIn={auth.isLoggedIn} 
            onUpsert={upsertMember} 
            onDelete={deleteMember} 
          />
        )}
      </main>

      <footer className="py-12 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 dark:text-slate-700">
            OSP SZOPIENICE &copy; 2024 • SYSTEM GRAFIKU • CHMURA AKTYWNA
          </p>
        </div>
      </footer>

      {isLoginModalOpen && (
        <LoginModal 
          onClose={() => setIsLoginModalOpen(false)} 
          onLogin={(user) => {
            setAuth({ isLoggedIn: true, username: user });
            setIsLoginModalOpen(false);
          }} 
        />
      )}
    </div>
  );
};

export default App;
