import React, { useState } from 'react';
import { useFamily } from '../../contexts/FamilyContext';
import { useAuth } from '../../contexts/AuthContext';
import { DollarSign, Calendar, FileText, Tag, AlertCircle } from 'lucide-react';

const ExpenseForm = () => {
  const { addExpense } = useFamily();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'weekly',
    subcategory: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [message, setMessage] = useState('');

  const categories = [
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'yearly', label: 'Yearly' }
  ];

  const subcategories = {
    weekly: ['Groceries', 'Transportation', 'Entertainment', 'Dining Out', 'Other'],
    monthly: ['Rent/Mortgage', 'Utilities', 'Insurance', 'Subscriptions', 'Other'],
    yearly: ['Vacation', 'Medical', 'Education', 'Major Purchases', 'Other']
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'category' && { subcategory: '' })
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.description.trim() || !formData.amount || !formData.subcategory) {
      setMessage('Please fill in all fields');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      setMessage('Please enter a valid amount');
      return;
    }

    const expense = {
      description: formData.description.trim(),
      amount,
      category: formData.category,
      subcategory: formData.subcategory,
      date: new Date(formData.date)
    };

    addExpense(expense);
    
    setFormData({
      description: '',
      amount: '',
      category: 'weekly',
      subcategory: '',
      date: new Date().toISOString().split('T')[0]
    });
    
    setMessage('Expense added successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="expense-form-container">
      <h3>Add New Expense</h3>
      
      {message && (
        <div className={`form-message ${message.includes('successfully') ? 'success' : 'error'}`}>
          <AlertCircle size={16} />
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="description">
              <FileText size={18} />
              Description
            </label>
            <input
              type="text"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="What did you spend on?"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">
              <DollarSign size={18} />
              Amount
            </label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">
              <Tag size={18} />
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="subcategory">
              <Tag size={18} />
              Subcategory
            </label>
            <select
              id="subcategory"
              name="subcategory"
              value={formData.subcategory}
              onChange={handleChange}
              required
            >
              <option value="">Select subcategory</option>
              {subcategories[formData.category].map(subcat => (
                <option key={subcat} value={subcat}>
                  {subcat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">
              <Calendar size={18} />
              Date
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit" className="submit-btn">
          <DollarSign size={18} />
          Add Expense
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;