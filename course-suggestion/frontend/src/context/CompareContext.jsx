import React, { createContext, useState, useContext, useEffect } from 'react';
import { useToast } from './ToastContext';

const CompareContext = createContext();

export const useCompare = () => useContext(CompareContext);

export const CompareProvider = ({ children }) => {
  const [selectedCourses, setSelectedCourses] = useState([]);
  const { addToast } = useToast();

  const toggleCompare = (course) => {
    setSelectedCourses(prev => {
      const exists = prev.find(c => c._id === course._id);
      if (exists) {
        return prev.filter(c => c._id !== course._id);
      }
      
      if (prev.length >= 3) {
        addToast('You can compare up to 3 courses at a time.', 'warning');
        return prev;
      }
      
      addToast(`Added ${course.title} to comparison`, 'info');
      return [...prev, course];
    });
  };

  const clearCompare = () => setSelectedCourses([]);

  return (
    <CompareContext.Provider value={{ selectedCourses, toggleCompare, clearCompare }}>
      {children}
    </CompareContext.Provider>
  );
};
