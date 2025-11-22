import React, { useState, useEffect } from 'react';
import { plan } from './data/plan';
import WeekView from './components/WeekView';
import WorkoutModal from './components/WorkoutModal';
import Auth from './components/Auth';
import { auth, db } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import './styles/index.css';

function App() {
  const [user, setUser] = useState(null);
  const [completedDays, setCompletedDays] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [selectedWorkoutId, setSelectedWorkoutId] = useState(null);

  // Handle Auth State Changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        // Fallback to local storage if not logged in
        const saved = localStorage.getItem('halfie_progress');
        setCompletedDays(saved ? JSON.parse(saved) : {});
        setIsLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync with Firestore (if logged in) or LocalStorage (if logged out)
  useEffect(() => {
    if (user) {
      setIsLoading(true);
      const docRef = doc(db, "users", user.uid);
      const unsubscribe = onSnapshot(docRef, (doc) => {
        if (doc.exists()) {
          setCompletedDays(doc.data().progress || {});
        } else {
          setCompletedDays({});
        }
        setIsLoading(false);
      });
      return () => unsubscribe();
    }
  }, [user]);

  const toggleDay = async (dayId) => {
    const newCompletedDays = {
      ...completedDays,
      [dayId]: !completedDays[dayId]
    };

    // Optimistic update
    setCompletedDays(newCompletedDays);

    if (user) {
      // Save to Firestore
      try {
        await setDoc(doc(db, "users", user.uid), { progress: newCompletedDays }, { merge: true });
      } catch (e) {
        console.error("Error saving to cloud:", e);
        // Revert on error (optional, but good practice)
      }
    } else {
      // Save to LocalStorage
      localStorage.setItem('halfie_progress', JSON.stringify(newCompletedDays));
    }
  };

  const handleCardClick = (weekId, dayIndex, dayData) => {
    const dayId = `${weekId}-${dayIndex}`;
    setSelectedWorkout(dayData);
    setSelectedWorkoutId(dayId);
  };

  // Calculate progress
  const totalDays = plan.reduce((acc, week) => acc + week.days.filter(d => d.type !== 'Rest').length, 0);
  const completedCount = Object.values(completedDays).filter(Boolean).length;
  const progress = Math.round((completedCount / totalDays) * 100);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>Halfie 🏃</h1>

          <div className="flex items-center gap-4">
            <div className="progress-container">
              <div className="progress-text">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            <Auth user={user} />
          </div>
        </div>
      </header>

      <main className="main-content">
        {isLoading ? (
          <div className="flex justify-center items-center h-64 text-gray-400">
            Loading progress...
          </div>
        ) : (
          plan.map(week => (
            <WeekView
              key={week.id}
              week={week}
              completedDays={completedDays}
              onToggleDay={(dayIndex, dayData) => handleCardClick(week.id, dayIndex, dayData)}
            />
          ))
        )}
      </main>

      <footer className="app-footer">
        <p>Training Plan: Sub-1:45 Half Marathon</p>
      </footer>

      {/* Modal */}
      {selectedWorkout && (
        <WorkoutModal
          workout={selectedWorkout}
          isCompleted={completedDays[selectedWorkoutId]}
          onClose={() => setSelectedWorkout(null)}
          onToggleComplete={() => toggleDay(selectedWorkoutId)}
        />
      )}
    </div>
  );
}

export default App;
