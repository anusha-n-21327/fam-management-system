import React, { useMemo } from 'react';
import { useFamily } from '../../contexts/FamilyContext';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  ArcElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import { BarChart3, PieChart, TrendingUp, Users } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const ExpenseCharts = () => {
  const { expenses } = useFamily();

  // Group expenses by category
  const expensesByCategory = useMemo(() => {
    const grouped = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {});
    return grouped;
  }, [expenses]);

  // Group expenses by user
  const expensesByUser = useMemo(() => {
    const grouped = expenses.reduce((acc, expense) => {
      acc[expense.userName] = (acc[expense.userName] || 0) + expense.amount;
      return acc;
    }, {});
    return grouped;
  }, [expenses]);

  // Group expenses by subcategory
  const expensesBySubcategory = useMemo(() => {
    const grouped = expenses.reduce((acc, expense) => {
      acc[expense.subcategory] = (acc[expense.subcategory] || 0) + expense.amount;
      return acc;
    }, {});
    return grouped;
  }, [expenses]);

  const categoryChartData = {
    labels: Object.keys(expensesByCategory),
    datasets: [
      {
        label: 'Amount Spent',
        data: Object.values(expensesByCategory),
        backgroundColor: [
          '#4CAF50',
          '#2196F3',
          '#FF9800',
          '#9C27B0',
          '#F44336'
        ],
        borderColor: [
          '#45a049',
          '#1976D2',
          '#F57C00',
          '#7B1FA2',
          '#D32F2F'
        ],
        borderWidth: 2
      }
    ]
  };

  const userChartData = {
    labels: Object.keys(expensesByUser),
    datasets: [
      {
        label: 'Total Expenses',
        data: Object.values(expensesByUser),
        backgroundColor: [
          '#667eea',
          '#764ba2',
          '#f093fb',
          '#f5576c',
          '#4facfe'
        ],
        borderColor: [
          '#5a67d8',
          '#6b46c1',
          '#e879f9',
          '#ef4444',
          '#3b82f6'
        ],
        borderWidth: 2
      }
    ]
  };

  const subcategoryChartData = {
    labels: Object.keys(expensesBySubcategory).slice(0, 8), // Top 8 subcategories
    datasets: [
      {
        label: 'Amount Spent',
        data: Object.values(expensesBySubcategory).slice(0, 8),
        backgroundColor: 'rgba(102, 126, 234, 0.8)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 2
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Family Expenses Analysis'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '$' + value.toFixed(2);
          }
        }
      }
    }
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return `${context.label}: $${context.parsed.toFixed(2)} (${percentage}%)`;
          }
        }
      }
    }
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const averageExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;

  return (
    <div className="expense-charts-container">
      <div className="charts-header">
        <h3>Expense Analytics</h3>
        <div className="summary-stats">
          <div className="stat-item">
            <TrendingUp className="stat-icon" />
            <div>
              <span className="stat-label">Total Expenses</span>
              <span className="stat-value">${totalExpenses.toFixed(2)}</span>
            </div>
          </div>
          <div className="stat-item">
            <BarChart3 className="stat-icon" />
            <div>
              <span className="stat-label">Average</span>
              <span className="stat-value">${averageExpense.toFixed(2)}</span>
            </div>
          </div>
          <div className="stat-item">
            <Users className="stat-icon" />
            <div>
              <span className="stat-label">Total Records</span>
              <span className="stat-value">{expenses.length}</span>
            </div>
          </div>
        </div>
      </div>

      {expenses.length === 0 ? (
        <div className="no-data-charts">
          <PieChart size={64} />
          <h4>No Data Available</h4>
          <p>Add some expenses to see analytics and charts</p>
        </div>
      ) : (
        <div className="charts-grid">
          <div className="chart-section">
            <h4>
              <BarChart3 size={20} />
              Expenses by Category
            </h4>
            <div className="chart-container">
              <Bar data={categoryChartData} options={chartOptions} />
            </div>
          </div>

          <div className="chart-section">
            <h4>
              <PieChart size={20} />
              Contribution by Member
            </h4>
            <div className="chart-container">
              <Pie data={userChartData} options={pieOptions} />
            </div>
          </div>

          <div className="chart-section full-width">
            <h4>
              <BarChart3 size={20} />
              Top Spending Categories
            </h4>
            <div className="chart-container">
              <Bar data={subcategoryChartData} options={chartOptions} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseCharts;