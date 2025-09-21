import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import io from 'socket.io-client';
import { format } from 'date-fns';
import { Send, MessageCircle, Users } from 'lucide-react';
import './Chat.css';

const ChatBox = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io('http://localhost:3001');
    setSocket(newSocket);

    newSocket.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to chat server');
      
      // Join family chat room
      if (user.familyId) {
        newSocket.emit('join-family', user.familyId);
      }
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
      console.log('Disconnected from chat server');
    });

    newSocket.on('new-message', (message) => {
      setMessages(prev => [...prev, message]);
    });

    return () => {
      newSocket.close();
    };
  }, [user.familyId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !socket || !isConnected) {
      return;
    }

    const messageData = {
      familyId: user.familyId,
      userId: user.id,
      userName: user.name,
      message: newMessage.trim(),
      timestamp: new Date()
    };

    socket.emit('send-message', messageData);
    setNewMessage('');
  };

  const formatMessageTime = (timestamp) => {
    const messageDate = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - messageDate) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return format(messageDate, 'HH:mm');
    } else if (diffInHours < 48) {
      return 'Yesterday ' + format(messageDate, 'HH:mm');
    } else {
      return format(messageDate, 'MMM dd, HH:mm');
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-title">
          <MessageCircle size={20} />
          <span>Family Chat</span>
        </div>
        <div className="connection-status">
          <div className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}></div>
          <span>{isConnected ? 'Connected' : 'Connecting...'}</span>
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="no-messages">
            <Users size={48} />
            <h4>No messages yet</h4>
            <p>Start the conversation with your family!</p>
          </div>
        ) : (
          messages.map((message, index) => {
            const isOwnMessage = message.userId === user.id;
            const showAvatar = index === 0 || messages[index - 1].userId !== message.userId;
            
            return (
              <div
                key={message.id || index}
                className={`message ${isOwnMessage ? 'own-message' : 'other-message'}`}
              >
                {!isOwnMessage && showAvatar && (
                  <div className="message-avatar">
                    {message.userName?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="message-content">
                  {!isOwnMessage && showAvatar && (
                    <div className="message-sender">{message.userName}</div>
                  )}
                  <div className="message-bubble">
                    <p>{message.message}</p>
                    <span className="message-time">
                      {formatMessageTime(message.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="chat-input-form">
        <div className="chat-input-container">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            disabled={!isConnected}
            maxLength={500}
          />
          <button 
            type="submit" 
            disabled={!newMessage.trim() || !isConnected}
            className="send-button"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatBox;