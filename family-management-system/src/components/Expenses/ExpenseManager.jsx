import React, { useState } from 'react';
import { useFamily } from '../../contexts/FamilyContext';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import ExpenseCharts from './ExpenseCharts';
import { Plus, List, BarChart3 } from 'lucide-react';
import './Expenses.css';

const ExpenseManager = () => {
  const { expenses } = useFamily();
  const [activeView, setActiveView] = useState('form');

  const views = [
    { id: 'form', name: 'Add Expense', icon: Plus },
    { id: 'list', name: 'View Expenses', icon: List },
    { id: 'charts', name: 'Reports', icon: BarChart3 }
  ];

  return (
    <div className="expense-manager">
      <div className="expense-nav">
        {views.map(view => {
          const Icon = view.icon;
          return (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id)}
              className={`expense-nav-btn ${activeView === view.id ? 'active' : ''}`}
            >
              <Icon size={18} />
              {view.name}
            </button>
          );
        })}
      </div>

      <div className="expense-content">
        {activeView === 'form' && <ExpenseForm />}
        {activeView === 'list' && <ExpenseList />}
        {activeView === 'charts' && <ExpenseCharts />}
      </div>
    </div>
  );
};

export default ExpenseManager;