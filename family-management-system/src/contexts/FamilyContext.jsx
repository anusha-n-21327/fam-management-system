import React, { createContext, useContext, useState } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const FamilyContext = createContext();

export const useFamily = () => {
  const context = useContext(FamilyContext);
  if (!context) {
    throw new Error('useFamily must be used within a FamilyProvider');
  }
  return context;
};

const API_BASE_URL = 'http://localhost:3001/api';

export const FamilyProvider = ({ children }) => {
  const [family, setFamily] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [polls, setPolls] = useState([]);
  const { user, updateUser } = useAuth();

  const createFamily = async (familyName) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/families`, {
        name: familyName,
        adminId: user.id
      });

      const familyData = response.data;
      setFamily(familyData);
      
      // Update user role
      updateUser({ ...user, role: 'admin', familyId: familyData.id });
      
      return { success: true, family: familyData };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || 'Failed to create family' 
      };
    }
  };

  const inviteMember = async (email) => {
    try {
      await axios.post(`${API_BASE_URL}/invitations`, {
        email,
        familyId: user.familyId
      });

      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || 'Failed to send invitation' 
      };
    }
  };

  const addExpense = (expense) => {
    const newExpense = {
      id: Date.now(),
      ...expense,
      userId: user.id,
      userName: user.name,
      date: new Date(),
      familyId: user.familyId
    };
    setExpenses(prev => [...prev, newExpense]);
    return newExpense;
  };

  const createPoll = (poll) => {
    const newPoll = {
      id: Date.now(),
      ...poll,
      createdBy: user.id,
      createdAt: new Date(),
      familyId: user.familyId,
      votes: [],
      budgets: []
    };
    setPolls(prev => [...prev, newPoll]);
    return newPoll;
  };

  const votePoll = (pollId, vote, budget = null) => {
    setPolls(prev => prev.map(poll => {
      if (poll.id === pollId) {
        const updatedVotes = poll.votes.filter(v => v.userId !== user.id);
        updatedVotes.push({ userId: user.id, userName: user.name, vote });
        
        let updatedBudgets = poll.budgets;
        if (budget !== null && vote === 'interested') {
          updatedBudgets = poll.budgets.filter(b => b.userId !== user.id);
          updatedBudgets.push({ userId: user.id, userName: user.name, amount: budget });
        }
        
        return {
          ...poll,
          votes: updatedVotes,
          budgets: updatedBudgets
        };
      }
      return poll;
    }));
  };

  const value = {
    family,
    setFamily,
    expenses,
    setExpenses,
    polls,
    setPolls,
    createFamily,
    inviteMember,
    addExpense,
    createPoll,
    votePoll
  };

  return (
    <FamilyContext.Provider value={value}>
      {children}
    </FamilyContext.Provider>
  );
};