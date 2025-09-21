import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useFamily } from '../../contexts/FamilyContext';
import ExpenseManager from '../Expenses/ExpenseManager';
import ChatBox from '../Chat/ChatBox';
import PollManager from '../Polls/PollManager';
import { Users, Mail, Plus, DollarSign, MessageCircle, Vote, AlertCircle } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { inviteMember, expenses, polls } = useFamily();
  const [activeTab, setActiveTab] = useState('overview');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteLoading, setInviteLoading] = useState(false);
  const [inviteMessage, setInviteMessage] = useState('');

  const handleInviteMember = async (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    setInviteLoading(true);
    const result = await inviteMember(inviteEmail);
    
    if (result.success) {
      setInviteMessage('Invitation sent successfully!');
      setInviteEmail('');
    } else {
      setInviteMessage(result.error);
    }
    
    setInviteLoading(false);
    setTimeout(() => setInviteMessage(''), 3000);
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const weeklyExpenses = expenses.filter(e => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return new Date(e.date) > weekAgo;
  }).reduce((sum, expense) => sum + expense.amount, 0);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Users },
    { id: 'expenses', name: 'Expenses', icon: DollarSign },
    { id: 'polls', name: 'Polls', icon: Vote },
    { id: 'chat', name: 'Chat', icon: MessageCircle }
  ];

  return (
    <div className="admin-dashboard">
      <div className="dashboard-nav">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            >
              <Icon size={20} />
              {tab.name}
            </button>
          );
        })}
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            <div className="stats-grid">
              <div className="stat-card">
                <DollarSign className="stat-icon" />
                <div className="stat-info">
                  <h3>Total Expenses</h3>
                  <p>${totalExpenses.toFixed(2)}</p>
                </div>
              </div>
              <div className="stat-card">
                <DollarSign className="stat-icon" />
                <div className="stat-info">
                  <h3>This Week</h3>
                  <p>${weeklyExpenses.toFixed(2)}</p>
                </div>
              </div>
              <div className="stat-card">
                <Vote className="stat-icon" />
                <div className="stat-info">
                  <h3>Active Polls</h3>
                  <p>{polls.length}</p>
                </div>
              </div>
            </div>

            <div className="invite-section">
              <h3>
                <Mail size={20} />
                Invite Family Members
              </h3>
              <form onSubmit={handleInviteMember} className="invite-form">
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="Enter email address"
                  required
                />
                <button type="submit" disabled={inviteLoading}>
                  <Plus size={16} />
                  {inviteLoading ? 'Sending...' : 'Send Invite'}
                </button>
              </form>
              {inviteMessage && (
                <div className={`message ${inviteMessage.includes('successfully') ? 'success' : 'error'}`}>
                  <AlertCircle size={16} />
                  {inviteMessage}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'expenses' && <ExpenseManager />}
        {activeTab === 'polls' && <PollManager />}
        {activeTab === 'chat' && <ChatBox />}
      </div>
    </div>
  );
};

export default AdminDashboard;