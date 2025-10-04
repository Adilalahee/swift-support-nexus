import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Issue, User } from '../types';
import { mockIssues, mockUsers } from '../data/mockData';

interface AppContextType {
  issues: Issue[];
  setIssues: React.Dispatch<React.SetStateAction<Issue[]>>;
  currentUser: User | null;
  setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
  addIssue: (issue: Issue) => void;
  updateIssue: (id: string, updates: Partial<Issue>) => void;
  forwardIssue: (id: string, nextPhase: string, assignedTo: string, comment: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [issues, setIssues] = useState<Issue[]>(mockIssues);
  const [currentUser, setCurrentUser] = useState<User | null>(mockUsers[0]); // Default to admin

  const addIssue = (issue: Issue) => {
    setIssues(prev => [...prev, issue]);
  };

  const updateIssue = (id: string, updates: Partial<Issue>) => {
    setIssues(prev => prev.map(issue => 
      issue.id === id ? { ...issue, ...updates, lastUpdated: new Date().toISOString().split('T')[0] } : issue
    ));
  };

  const forwardIssue = (id: string, nextPhase: string, assignedTo: string, comment: string) => {
    const newComment = {
      id: Date.now().toString(),
      author: currentUser?.name || 'System',
      role: currentUser?.role || 'system',
      message: comment,
      timestamp: new Date().toLocaleString(),
      phase: nextPhase
    };

    updateIssue(id, {
      currentPhase: nextPhase,
      assignedTo,
      comments: [...(issues.find(i => i.id === id)?.comments || []), newComment],
      status: nextPhase === 'Resolved' ? 'Resolved' : 'In Progress'
    });
  };

  return (
    <AppContext.Provider value={{
      issues,
      setIssues,
      currentUser,
      setCurrentUser,
      addIssue,
      updateIssue,
      forwardIssue
    }}>
      {children}
    </AppContext.Provider>
  );
};