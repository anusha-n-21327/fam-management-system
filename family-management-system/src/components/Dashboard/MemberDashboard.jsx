import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useFamily } from '../../contexts/FamilyContext';
import ExpenseManager from '../Expenses/ExpenseManager';
import ChatBox from '../Chat/ChatBox';
import PollsList from '../Polls/PollsList';
import { DollarSign, MessageCircle, Vote, TrendingUp } from 'lucide-react';

const MemberDashboard = () => {
  const { user } = useAuth();
  const { expenses, polls } = useFamily();
  const [activeTab, setActiveTab] = useState('overview');

  const userExpenses = expenses.filter(e => e.userId === user.id);
  const totalUserExpenses = userExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const totalFamilyExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const userContribution = totalFamilyExpenses > 0 ? (totalUserExpenses / totalFamilyExpenses * 100) : 0;

  const tabs = [
    { id: 'overview', name: 'Overview', icon: TrendingUp },
    { id: 'expenses', name: 'My Expenses', icon: DollarSign },
    { id: 'polls', name: 'Polls', icon: Vote },
    { id: 'chat', name: 'Chat', icon: MessageCircle }
  ];

  return (
    <div className="member-dashboard">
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
                  <h3>My Expenses</h3>
                  <p>${totalUserExpenses.toFixed(2)}</p>
                </div>
              </div>
              <div className="stat-card">
                <TrendingUp className="stat-icon" />
                <div className="stat-info">
                  <h3>My Contribution</h3>
                  <p>{userContribution.toFixed(1)}%</p>
                </div>
              </div>
              <div className="stat-card">
                <Vote className="stat-icon" />
                <div className="stat-info">
                  <h3>Available Polls</h3>
                  <p>{polls.length}</p>
                </div>
              </div>
            </div>

            <div className="recent-activity">
              <h3>Recent Expenses</h3>
              <div className="activity-list">
                {userExpenses.slice(0, 5).map(expense => (
                  <div key={expense.id} className="activity-item">
                    <div className="activity-info">
                      <span className="activity-title">{expense.description}</span>
                      <span className="activity-category">{expense.category}</span>
                    </div>
                    <span className="activity-amount">${expense.amount.toFixed(2)}</span>
                  </div>
                ))}
                {userExpenses.length === 0 && (
                  <p className="no-data">No expenses added yet</p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'expenses' && <ExpenseManager />}
        {activeTab === 'polls' && <PollsList />}
        {activeTab === 'chat' && <ChatBox />}
      </div>
    </div>
  );
};

export default MemberDashboard;