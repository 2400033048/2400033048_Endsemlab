import React from 'react';
import StatsCards from './StatsCards';
import Notifications from './Notifications';
import RecentActivities from './RecentActivities';
import CourseProgress from './CourseProgress';

const MainContent = () => {
  return (
    <main className="main-content">
      <div className="content-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's your academic summary.</p>
      </div>
      
      <StatsCards />
      
      <div className="content-grid">
        <div className="grid-column">
          <CourseProgress />
          <RecentActivities />
        </div>
        <div className="grid-column">
          <Notifications />
        </div>
      </div>
    </main>
  );
};

export default MainContent;