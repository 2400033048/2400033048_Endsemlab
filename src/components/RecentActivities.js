import React from 'react';
import { FileText, Video, Download, CheckCircle } from 'lucide-react';

const RecentActivities = () => {
  const activities = [
    {
      id: 1,
      icon: FileText,
      course: 'Mathematics',
      action: 'Submitted Assignment 3',
      time: '2 hours ago'
    },
    {
      id: 2,
      icon: Video,
      course: 'Physics',
      action: 'Watched Lecture 5',
      time: '5 hours ago'
    },
    {
      id: 3,
      icon: Download,
      course: 'Chemistry',
      action: 'Downloaded Lab Manual',
      time: '1 day ago'
    },
    {
      id: 4,
      icon: CheckCircle,
      course: 'Biology',
      action: 'Completed Quiz 2',
      time: '2 days ago'
    }
  ];

  return (
    <div className="activities-card">
      <div className="card-header">
        <CheckCircle size={20} />
        <h3>Recent Activities</h3>
      </div>
      
      <div className="activities-list">
        {activities.map(activity => (
          <div key={activity.id} className="activity-item">
            <div className="activity-icon">
              <activity.icon size={16} />
            </div>
            <div className="activity-content">
              <h4>{activity.course}</h4>
              <p>{activity.action}</p>
              <span className="activity-time">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivities;
