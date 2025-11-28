import React from 'react';
import { BookOpen, Award, Clock, TrendingUp } from 'lucide-react';

const StatsCards = () => {
  const stats = [
    {
      icon: BookOpen,
      value: '6',
      label: 'Enrolled Courses',
      change: '+1 this semester',
      trend: 'up'
    },
    {
      icon: Award,
      value: '3.8',
      label: 'Current GPA',
      change: '+0.2 from last term',
      trend: 'up'
    },
    {
      icon: Clock,
      value: '5',
      label: 'Pending Assignments',
      change: '2 due this week',
      trend: 'warning'
    },
    {
      icon: TrendingUp,
      value: '78%',
      label: 'Overall Progress',
      change: '8% increase',
      trend: 'up'
    }
  ];

  return (
    <div className="stats-cards">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <div className="stat-icon">
            <stat.icon size={24} />
          </div>
          <div className="stat-content">
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
            <span className={`stat-change ${stat.trend}`}>
              {stat.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;