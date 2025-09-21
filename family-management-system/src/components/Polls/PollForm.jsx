import React, { useState } from 'react';
import { useFamily } from '../../contexts/FamilyContext';
import { useAuth } from '../../contexts/AuthContext';
import { MapPin, Calendar, DollarSign, FileText, AlertCircle } from 'lucide-react';

const PollForm = () => {
  const { createPoll } = useFamily();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'trip',
    destination: '',
    date: '',
    estimatedCost: '',
    deadline: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim()) {
      setMessage('Please fill in title and description');
      return;
    }

    if (formData.type === 'trip' && (!formData.destination.trim() || !formData.date)) {
      setMessage('Please fill in destination and date for trip polls');
      return;
    }

    const pollData = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      type: formData.type,
      ...(formData.type === 'trip' && {
        destination: formData.destination.trim(),
        date: formData.date,
        estimatedCost: formData.estimatedCost ? parseFloat(formData.estimatedCost) : null
      }),
      deadline: formData.deadline ? new Date(formData.deadline) : null
    };

    createPoll(pollData);
    
    setFormData({
      title: '',
      description: '',
      type: 'trip',
      destination: '',
      date: '',
      estimatedCost: '',
      deadline: ''
    });
    
    setMessage('Poll created successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="poll-form-container">
      <h3>Create New Poll</h3>
      
      {message && (
        <div className={`form-message ${message.includes('successfully') ? 'success' : 'error'}`}>
          <AlertCircle size={16} />
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="poll-form">
        <div className="form-group">
          <label htmlFor="title">
            <FileText size={18} />
            Poll Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Family Trip to Hawaii"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">
            <FileText size={18} />
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the event or trip details..."
            rows="3"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="type">
              Poll Type
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="trip">Trip/Vacation</option>
              <option value="event">Family Event</option>
              <option value="general">General Decision</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="deadline">
              <Calendar size={18} />
              Response Deadline (Optional)
            </label>
            <input
              type="datetime-local"
              id="deadline"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
            />
          </div>
        </div>

        {formData.type === 'trip' && (
          <div className="trip-specific-fields">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="destination">
                  <MapPin size={18} />
                  Destination
                </label>
                <input
                  type="text"
                  id="destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Where are we going?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="date">
                  <Calendar size={18} />
                  Trip Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="estimatedCost">
                <DollarSign size={18} />
                Estimated Cost per Person (Optional)
              </label>
              <input
                type="number"
                id="estimatedCost"
                name="estimatedCost"
                value={formData.estimatedCost}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>
          </div>
        )}

        <button type="submit" className="create-poll-btn">
          Create Poll
        </button>
      </form>
    </div>
  );
};

export default PollForm;