import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem('ecoTrackActivities');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ecoTrackActivities', JSON.stringify(activities));
  }, [activities]);

  const addActivity = (activity) => {
    setActivities([
      ...activities,
      { ...activity, id: Date.now().toString(), date: new Date().toISOString() }
    ]);
  };

  const deleteActivity = (id) => {
    setActivities(activities.filter(a => a.id !== id));
  };

  return (
    <AppContext.Provider value={{ activities, addActivity, deleteActivity }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
