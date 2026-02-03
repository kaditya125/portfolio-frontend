import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ViewModeContextType {
  isCompact: boolean;
  setIsCompact: (value: boolean) => void;
  toggleViewMode: () => void;
}

const ViewModeContext = createContext<ViewModeContextType | undefined>(undefined);

export const ViewModeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isCompact, setIsCompact] = useState(false);

  const toggleViewMode = () => {
    setIsCompact(prev => !prev);
  };

  return (
    <ViewModeContext.Provider value={{ isCompact, setIsCompact, toggleViewMode }}>
      {children}
    </ViewModeContext.Provider>
  );
};

export const useViewMode = () => {
  const context = useContext(ViewModeContext);
  if (context === undefined) {
    throw new Error('useViewMode must be used within a ViewModeProvider');
  }
  return context;
};