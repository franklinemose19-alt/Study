/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './lib/firebase';
import { useStore } from './store/useStore';
import { Toaster } from './components/ui/sonner';

// Views
import Dashboard from './views/Dashboard';
import Lectures from './views/Lectures';
import Notes from './views/Notes';
import Quizzes from './views/Quizzes';
import Planner from './views/Planner';
import Settings from './views/Settings';
import Login from './views/Login';
import Onboarding from './views/Onboarding';
import Landing from './views/Landing';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

export default function App() {
  const { user, setUser } = useStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // In a real app, fetch user data from Firestore here
        // For now, we'll mock the user profile
        setUser({
          id: firebaseUser.uid,
          email: firebaseUser.email || '',
          full_name: firebaseUser.displayName || 'Student',
          campus: 'University of Nairobi',
          course_name: 'Computer Science',
          year_of_study: 3,
          semester: 1,
          plan: 'free',
          wallet_balance_kes: 0,
          created_at: new Date().toISOString(),
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0D0F1A]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#4F6EF7] border-t-transparent"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-[#0D0F1A] text-[#F1F5F9] font-sans">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/onboarding" element={user ? <Onboarding /> : <Navigate to="/login" />} />
          
          <Route
            path="/*"
            element={
              user ? (
                <div className="flex h-screen overflow-hidden">
                  <Sidebar />
                  <div className="flex flex-1 flex-col overflow-hidden">
                    <Header />
                    <main className="flex-1 overflow-y-auto p-6 md:p-8">
                      <div className="mx-auto max-w-7xl">
                        <Routes>
                          <Route path="/dashboard" element={<Dashboard />} />
                          <Route path="/lectures" element={<Lectures />} />
                          <Route path="/notes" element={<Notes />} />
                          <Route path="/quizzes" element={<Quizzes />} />
                          <Route path="/planner" element={<Planner />} />
                          <Route path="/settings/*" element={<Settings />} />
                          <Route path="*" element={<Navigate to="/dashboard" />} />
                        </Routes>
                      </div>
                    </main>
                  </div>
                </div>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
        <Toaster position="top-right" richColors />
      </div>
    </Router>
  );
}

