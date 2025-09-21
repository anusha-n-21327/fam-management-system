import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useFamily } from '../../contexts/FamilyContext';
import { Users, Plus, AlertCircle } from 'lucide-react';
import './Family.css';

const FamilySetup = () => {
  const [familyName, setFamilyName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { user } = useAuth();
  const { createFamily } = useFamily();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!familyName.trim()) {
      setError('Please enter a family name');
      return;
    }

    setLoading(true);
    setError('');

    const result = await createFamily(familyName);
    
    if (!result.success) {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="family-setup-container">
      <div className="family-setup-card">
        <div className="setup-header">
          <Users className="setup-icon" />
          <h1>Create Your Family</h1>
          <p>Start by creating a family group to manage expenses, chat, and plan trips together.</p>
        </div>

        <form onSubmit={handleSubmit} className="setup-form">
          {error && (
            <div className="error-message">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="familyName">
              <Users size={18} />
              Family Name
            </label>
            <input
              type="text"
              id="familyName"
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
              placeholder="Enter your family name (e.g., Smith Family)"
              required
            />
          </div>

          <button type="submit" className="create-family-btn" disabled={loading}>
            <Plus size={18} />
            {loading ? 'Creating Family...' : 'Create Family'}
          </button>
        </form>

        <div className="setup-info">
          <h3>What you can do as a family admin:</h3>
          <ul>
            <li>Invite family members by email</li>
            <li>Create polls for trips and events</li>
            <li>Manage family expenses and view reports</li>
            <li>Chat with all family members</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FamilySetup;