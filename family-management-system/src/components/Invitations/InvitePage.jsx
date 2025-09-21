import React, { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';
import { Check, X, Users, AlertCircle } from 'lucide-react';
import './Invitations.css';

const InvitePage = () => {
  const { inviteId } = useParams();
  const { user } = useAuth();
  const [invitation, setInvitation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [responding, setResponding] = useState(false);
  const [responded, setResponded] = useState(false);

  useEffect(() => {
    fetchInvitation();
  }, [inviteId]);

  const fetchInvitation = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/api/invitations/${inviteId}`);
      setInvitation(response.data);
    } catch (error) {
      setError(error.response?.data?.error || 'Invitation not found');
    } finally {
      setLoading(false);
    }
  };

  const handleResponse = async (response) => {
    if (!user) {
      setError('You must be logged in to respond to invitations');
      return;
    }

    setResponding(true);
    try {
      await axios.post(`http://localhost:3001/api/invitations/${inviteId}/respond`, {
        response,
        userId: user.id
      });
      setResponded(true);
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to respond to invitation');
    } finally {
      setResponding(false);
    }
  };

  if (loading) {
    return (
      <div className="invite-container">
        <div className="loading-spinner"></div>
        <p>Loading invitation...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="invite-container">
        <div className="invite-card error">
          <AlertCircle className="error-icon" />
          <h2>Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (responded) {
    return (
      <div className="invite-container">
        <div className="invite-card success">
          <Check className="success-icon" />
          <h2>Response Submitted</h2>
          <p>Your response has been sent to the family admin.</p>
          <Navigate to="/dashboard" replace />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="invite-container">
        <div className="invite-card">
          <Users className="invite-icon" />
          <h2>Family Invitation</h2>
          <p>You've been invited to join <strong>{invitation.family.name}</strong>!</p>
          <p>Please log in or create an account to respond to this invitation.</p>
          <div className="invite-actions">
            <a href="/login" className="btn btn-primary">Login</a>
            <a href="/register" className="btn btn-secondary">Sign Up</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="invite-container">
      <div className="invite-card">
        <Users className="invite-icon" />
        <h2>Family Invitation</h2>
        <p>You've been invited to join <strong>{invitation.family.name}</strong>!</p>
        <p>Would you like to accept this invitation?</p>
        
        <div className="invite-actions">
          <button 
            onClick={() => handleResponse('accept')} 
            className="btn btn-accept"
            disabled={responding}
          >
            <Check size={18} />
            {responding ? 'Accepting...' : 'Accept'}
          </button>
          <button 
            onClick={() => handleResponse('reject')} 
            className="btn btn-reject"
            disabled={responding}
          >
            <X size={18} />
            {responding ? 'Rejecting...' : 'Reject'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvitePage;