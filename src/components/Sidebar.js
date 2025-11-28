import React from 'react';
import { BookOpen, BarChart3, Bell, Calendar, Settings, LogOut, X } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { icon: BookOpen, label: 'Courses', active: true },
    { icon: BarChart3, label: 'Grades' },
    { icon: Bell, label: 'Notifications' },
    { icon: Calendar, label: 'Schedule' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-header">
        <h2>Student Portal</h2>
        <button className="close-btn" onClick={onClose}>
          <X size={20} />
        </button>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <a key={index} href="#!" className={`nav-item ${item.active ? 'active' : ''}`}>
            <item.icon size={20} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <a href="#!" className="nav-item">
          <LogOut size={20} />
          <span>Logout</span>
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;