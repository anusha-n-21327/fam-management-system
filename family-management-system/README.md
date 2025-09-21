# Family Management System

A comprehensive web application for family expense tracking, real-time chat, polls/trip planning, and member management.

## 🚀 Features

### 👤 User Roles

**Admin (Head of Family):**
- Create family groups
- Invite members by email
- Approve/reject join requests
- Create polls/trip announcements
- Manage expenses (weekly, monthly, yearly)
- Access family chat
- View comprehensive reports and analytics

**Family Members:**
- Accept/reject invitations via email
- Add and track personal expenses
- Participate in family chat
- Vote in polls and contribute trip budgets
- View expense reports and analytics

### 💰 Expense Management
- **Categories**: Weekly, Monthly, Yearly expenses
- **Subcategories**: Groceries, Transportation, Rent, Utilities, Vacation, etc.
- **Visual Reports**: Interactive charts and graphs
- **Analytics**: Total family expenses, individual contributions, performance insights

### 💬 Real-time Chat
- WhatsApp-style group chat for all family members
- Socket.io powered real-time messaging
- Message timestamps and user avatars
- Connection status indicators

### 🗳️ Polls & Trip Planning
- Create polls for family trips and events
- Members can vote: Interested ✅ / Not Interested ❌
- Budget collection from interested members
- Trip destination, date, and cost estimation
- Response deadlines and status tracking

### 📊 Dashboard Features
- **Admin Dashboard**: Member management, expense summaries, poll results
- **Member Dashboard**: Personal expense tracking, poll participation, chat access
- **Analytics**: Charts showing spending patterns, family contributions

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Chart.js & React-Chartjs-2** - Data visualization
- **Lucide React** - Modern icon library
- **Socket.io Client** - Real-time communication
- **Axios** - HTTP client
- **Date-fns** - Date manipulation

### Backend
- **Node.js & Express** - Server runtime and framework
- **Socket.io** - Real-time bidirectional communication
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **UUID** - Unique identifier generation

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone/Navigate to the project directory**
   ```bash
   cd family-management-system
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   node server.js
   ```
   The backend will run on `http://localhost:3001`

2. **Start the Frontend Development Server**
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

3. **Access the Application**
   Open your browser and navigate to `http://localhost:5173`

## 📖 Usage Guide

### Getting Started
1. **Create Account**: Sign up with your name, email, and password
2. **Create Family**: As the first user, you'll be prompted to create a family group
3. **Invite Members**: Use email addresses to invite family members
4. **Start Managing**: Begin adding expenses, creating polls, and chatting!

### For Family Admins
- **Create Family**: Set up your family group name
- **Send Invitations**: Enter email addresses to invite family members
- **Create Polls**: Set up trip announcements and family events
- **View Reports**: Access comprehensive expense analytics
- **Manage Chat**: Participate in family group conversations

### For Family Members
- **Accept Invitations**: Click the email link to join a family
- **Track Expenses**: Add weekly, monthly, and yearly expenses
- **Participate in Polls**: Vote on trips and contribute budget amounts
- **Family Chat**: Real-time messaging with all family members
- **View Analytics**: See your contribution to family expenses

## 🎯 Key Features Walkthrough

### Expense Tracking
1. Navigate to the \"Expenses\" tab
2. Choose \"Add Expense\" 
3. Fill in description, amount, category, and subcategory
4. View expenses in the \"View Expenses\" tab with filtering options
5. Check \"Reports\" tab for visual analytics

### Poll Creation (Admin Only)
1. Go to \"Polls\" tab and click \"Create Poll\"
2. Choose poll type (Trip, Event, or General)
3. For trips: Add destination, date, and estimated cost
4. Set optional response deadline
5. Members can then vote and contribute budgets

### Real-time Chat
1. Access the \"Chat\" tab
2. Type messages in the input field
3. See real-time delivery and connection status
4. View message history with timestamps

## 🔧 Configuration

### Email Settings (Optional)
To enable email invitations, configure the backend server with your email service:

1. Set environment variables:
   ```bash
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

2. For Gmail, you'll need to:
   - Enable 2-factor authentication
   - Generate an app-specific password
   - Use the app password in EMAIL_PASS

### Security Settings
- Change the JWT_SECRET in the backend for production use
- Configure CORS settings for your domain
- Enable HTTPS in production

## 📱 Responsive Design
The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Touch devices with optimized button sizes

## 🎨 UI/UX Features
- **Modern Design**: Clean, gradient-based interface
- **Accessibility**: Screen reader support, keyboard navigation
- **Dark Mode**: Automatic dark mode support
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Touch Friendly**: Optimized for mobile devices

## 🔒 Security Features
- **Password Hashing**: bcrypt for secure password storage
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Client and server-side validation
- **CORS Protection**: Configured cross-origin policies

## 📊 Data Storage
Currently uses in-memory storage for demonstration. For production:
- Implement MongoDB or PostgreSQL
- Add data persistence
- Configure backup strategies
- Implement data migration scripts

## 🤝 Contributing
This is a demonstration project. For enhancements:
1. Fork the repository
2. Create feature branches
3. Add tests for new features
4. Submit pull requests

## 📄 License
This project is for educational/demonstration purposes.

## 🆘 Support
For issues or questions:
- Check the browser console for error messages
- Ensure both frontend and backend servers are running
- Verify network connectivity between services
- Check CORS settings if requests fail

---

**Built with ❤️ for modern family management needs**