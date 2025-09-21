import React, { useState } from 'react';
import { useFamily } from '../../contexts/FamilyContext';
import { useAuth } from '../../contexts/AuthContext';
import { format } from 'date-fns';
import { 
  Vote, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Users, 
  CheckCircle, 
  XCircle, 
  Clock,
  AlertCircle 
} from 'lucide-react';

const PollsList = () => {
  const { polls, votePoll } = useFamily();
  const { user } = useAuth();
  const [budgetInputs, setBudgetInputs] = useState({});

  const handleVote = (pollId, vote) => {
    const budget = vote === 'interested' ? budgetInputs[pollId] || null : null;
    votePoll(pollId, vote, budget);
    
    // Clear budget input after voting
    setBudgetInputs(prev => ({
      ...prev,
      [pollId]: ''
    }));
  };

  const handleBudgetChange = (pollId, value) => {
    setBudgetInputs(prev => ({
      ...prev,
      [pollId]: value
    }));
  };

  const getUserVote = (poll) => {
    return poll.votes.find(v => v.userId === user.id)?.vote || null;
  };

  const getInterestedCount = (poll) => {
    return poll.votes.filter(v => v.vote === 'interested').length;
  };

  const getNotInterestedCount = (poll) => {
    return poll.votes.filter(v => v.vote === 'not_interested').length;
  };

  const getTotalBudget = (poll) => {
    return poll.budgets.reduce((total, budget) => total + budget.amount, 0);
  };

  const isPollExpired = (poll) => {
    return poll.deadline && new Date() > new Date(poll.deadline);
  };

  const getPollTypeIcon = (type) => {
    switch (type) {
      case 'trip': return <MapPin size={18} />;
      case 'event': return <Calendar size={18} />;
      default: return <Vote size={18} />;
    }
  };

  const getPollTypeColor = (type) => {
    switch (type) {
      case 'trip': return '#4CAF50';
      case 'event': return '#2196F3';
      default: return '#667eea';
    }
  };

  if (polls.length === 0) {
    return (
      <div className="no-polls">
        <Vote size={48} />
        <h4>No polls available</h4>
        <p>Check back later for family polls and trip announcements</p>
      </div>
    );
  }

  return (
    <div className="polls-list-container">
      <h3>Family Polls & Announcements</h3>
      
      <div className="polls-list">
        {polls.map(poll => {
          const userVote = getUserVote(poll);
          const interestedCount = getInterestedCount(poll);
          const notInterestedCount = getNotInterestedCount(poll);
          const totalBudget = getTotalBudget(poll);
          const isExpired = isPollExpired(poll);
          
          return (
            <div key={poll.id} className={`poll-card ${isExpired ? 'expired' : ''}`}>
              <div className="poll-header">
                <div className="poll-title-section">
                  <div className="poll-type-badge" style={{ backgroundColor: getPollTypeColor(poll.type) }}>
                    {getPollTypeIcon(poll.type)}
                    {poll.type}
                  </div>
                  <h4>{poll.title}</h4>
                </div>
                {isExpired && (
                  <div className="expired-badge">
                    <Clock size={14} />
                    Expired
                  </div>
                )}
              </div>

              <p className="poll-description">{poll.description}</p>

              {poll.type === 'trip' && (
                <div className="trip-details">
                  {poll.destination && (
                    <div className="trip-detail">
                      <MapPin size={16} />
                      <span>{poll.destination}</span>
                    </div>
                  )}
                  {poll.date && (
                    <div className="trip-detail">
                      <Calendar size={16} />
                      <span>{format(new Date(poll.date), 'MMM dd, yyyy')}</span>
                    </div>
                  )}
                  {poll.estimatedCost && (
                    <div className="trip-detail">
                      <DollarSign size={16} />
                      <span>Estimated: ${poll.estimatedCost}/person</span>
                    </div>
                  )}
                </div>
              )}

              <div className="poll-stats">
                <div className="stat-item interested">
                  <CheckCircle size={16} />
                  <span>{interestedCount} Interested</span>
                </div>
                <div className="stat-item not-interested">
                  <XCircle size={16} />
                  <span>{notInterestedCount} Not Interested</span>
                </div>
                {totalBudget > 0 && (
                  <div className="stat-item budget">
                    <DollarSign size={16} />
                    <span>Total Budget: ${totalBudget.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {poll.deadline && (
                <div className="poll-deadline">
                  <Clock size={14} />
                  <span>
                    Deadline: {format(new Date(poll.deadline), 'MMM dd, yyyy HH:mm')}
                  </span>
                </div>
              )}

              {!isExpired && (
                <div className="voting-section">
                  {userVote ? (
                    <div className="user-vote-status">
                      <AlertCircle size={16} />
                      <span>
                        You voted: <strong>{userVote === 'interested' ? 'Interested' : 'Not Interested'}</strong>
                      </span>
                    </div>
                  ) : (
                    <div className="voting-controls">
                      <div className="vote-buttons">
                        <button
                          onClick={() => handleVote(poll.id, 'interested')}
                          className="vote-btn interested-btn"
                        >
                          <CheckCircle size={16} />
                          Interested
                        </button>
                        <button
                          onClick={() => handleVote(poll.id, 'not_interested')}
                          className="vote-btn not-interested-btn"
                        >
                          <XCircle size={16} />
                          Not Interested
                        </button>
                      </div>

                      {poll.type === 'trip' && (
                        <div className="budget-input">
                          <label>
                            <DollarSign size={14} />
                            Your budget (if interested):
                          </label>
                          <input
                            type="number"
                            placeholder="0.00"
                            step="0.01"
                            min="0"
                            value={budgetInputs[poll.id] || ''}
                            onChange={(e) => handleBudgetChange(poll.id, e.target.value)}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {poll.budgets.length > 0 && (
                <div className="budget-breakdown">
                  <h5>Budget Contributions:</h5>
                  <div className="budget-list">
                    {poll.budgets.map((budget, index) => (
                      <div key={index} className="budget-item">
                        <span className="budget-user">{budget.userName}</span>
                        <span className="budget-amount">${budget.amount.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="poll-meta">
                <span>Created {format(new Date(poll.createdAt), 'MMM dd, yyyy')}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PollsList;