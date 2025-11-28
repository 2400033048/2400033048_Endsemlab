import React from 'react';
import { Menu, Bell, Search, User } from 'lucide-react';

const TopBar = ({ onMenuClick }) => {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <div className="search-bar">
          <Search size={20} />
          <input type="text" placeholder="Search courses, assignments..." />
        </div>
      </div>
      
      <div className="topbar-right">
        <button className="icon-btn">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>
        <div className="user-profile">
          <div className="avatar">
            <User size={20} />
          </div>
          <span className="user-name">John Student</span>
        </div>
      </div>
    </header>
  );
};

export default TopBar;