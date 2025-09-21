import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useFamily } from '../../contexts/FamilyContext';
import PollForm from './PollForm';
import PollsList from './PollsList';
import { Plus, List, Vote } from 'lucide-react';
import './Polls.css';

const PollManager = () => {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState('list');

  // Only admins can create polls
  const views = user.role === 'admin' 
    ? [
        { id: 'create', name: 'Create Poll', icon: Plus },
        { id: 'list', name: 'View Polls', icon: List }
      ]
    : [
        { id: 'list', name: 'View Polls', icon: Vote }
      ];

  return (
    <div className="poll-manager">
      <div className="poll-nav">
        {views.map(view => {
          const Icon = view.icon;
          return (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id)}
              className={`poll-nav-btn ${activeView === view.id ? 'active' : ''}`}
            >
              <Icon size={18} />
              {view.name}
            </button>
          );
        })}
      </div>

      <div className="poll-content">
        {activeView === 'create' && <PollForm />}
        {activeView === 'list' && <PollsList />}
      </div>
    </div>
  );
};

export default PollManager;