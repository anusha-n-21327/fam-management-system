import React, { useState } from 'react';
import { useFamily } from '../../contexts/FamilyContext';
import { useAuth } from '../../contexts/AuthContext';
import { format } from 'date-fns';
import { Calendar, DollarSign, User, Tag, Filter } from 'lucide-react';

const ExpenseList = () => {
  const { expenses } = useFamily();
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredExpenses = expenses.filter(expense => {
    const matchesUser = filter === 'all' || 
                       (filter === 'mine' && expense.userId === user.id) ||
                       (filter === 'others' && expense.userId !== user.id);
    
    const matchesCategory = categoryFilter === 'all' || expense.category === categoryFilter;
    
    return matchesUser && matchesCategory;
  }).sort((a, b) => new Date(b.date) - new Date(a.date));

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const filters = [
    { value: 'all', label: 'All Expenses' },
    { value: 'mine', label: 'My Expenses' },
    { value: 'others', label: 'Family Expenses' }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'yearly', label: 'Yearly' }
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case 'weekly': return '#4CAF50';
      case 'monthly': return '#2196F3';
      case 'yearly': return '#FF9800';
      default: return '#666';
    }
  };

  return (
    <div className="expense-list-container">
      <div className="list-header">
        <h3>Expense History</h3>
        <div className="total-display">
          Total: <span className="total-amount">${totalAmount.toFixed(2)}</span>
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-group">
          <Filter size={18} />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {filters.map(f => (
              <option key={f.value} value={f.value}>{f.label}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <Tag size={18} />
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            {categories.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="expense-list">
        {filteredExpenses.length === 0 ? (
          <div className="no-expenses">
            <DollarSign size={48} />
            <p>No expenses found</p>
            <span>Try adjusting your filters or add some expenses</span>
          </div>
        ) : (
          filteredExpenses.map(expense => (
            <div key={expense.id} className="expense-item">
              <div className="expense-main">
                <div className="expense-info">
                  <h4>{expense.description}</h4>
                  <div className="expense-meta">
                    <span className="expense-user">
                      <User size={14} />
                      {expense.userName}
                    </span>
                    <span className="expense-date">
                      <Calendar size={14} />
                      {format(new Date(expense.date), 'MMM dd, yyyy')}
                    </span>
                  </div>
                </div>
                <div className="expense-amount">
                  ${expense.amount.toFixed(2)}
                </div>
              </div>
              <div className="expense-categories">
                <span 
                  className="category-badge"
                  style={{ backgroundColor: getCategoryColor(expense.category) }}
                >
                  {expense.category}
                </span>
                <span className="subcategory-badge">
                  {expense.subcategory}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ExpenseList;