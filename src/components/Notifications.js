import React from 'react';
import { Bell, AlertCircle, CheckCircle, Info } from 'lucide-react';

const Notifications = () => {
  const notifications = [
    {
      id: 1,
      type: 'alert',
      icon: AlertCircle,
      title: 'Assignment Due',
      message: 'Math assignment due tomorrow',
      time: '2 hours ago',
      unread: true
    },
    {
      id: 2,
      type: 'success',
      icon: CheckCircle,
      title: 'Grade Updated',
      message: 'Physics midterm grade posted',
      time: '1 day ago',
      unread: true
    },
    {
      id: 3,
      type: 'info',
      icon: Info,
      title: 'New Material',
      message: 'New lecture notes available',
      time: '2 days ago',
      unread: false
    }
  ];

  return (
    <div className="notifications-card">
      <div className="card-header">
        <Bell size={20} />
        <h3>Notifications</h3>
        <span className="badge">2</span>
      </div>
      
      <div className="notifications-list">
        {notifications.map(notification => (
          <div key={notification.id} className={`notification-item ${notification.unread ? 'unread' : ''}`}>
            <div className={`notification-icon ${notification.type}`}>
              <notification.icon size={16} />
            </div>
            <div className="notification-content">
              <h4>{notification.title}</h4>
              <p>{notification.message}</p>
              <span className="notification-time">{notification.time}</span>
            </div>
          </div>
        ))}
      </div>
      
      <button className="view-all-btn">View All Notifications</button>
    </div>
  );
};

export default Notifications;