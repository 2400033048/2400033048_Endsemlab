import React from 'react';

const CourseProgress = () => {
  const courses = [
    {
      name: 'Mathematics',
      progress: 85,
      color: '#3B82F6',
      assignments: 2,
      nextDeadline: 'Tomorrow'
    },
    {
      name: 'Physics',
      progress: 70,
      color: '#10B981',
      assignments: 1,
      nextDeadline: 'In 3 days'
    },
    {
      name: 'Chemistry',
      progress: 60,
      color: '#8B5CF6',
      assignments: 3,
      nextDeadline: 'Next week'
    },
    {
      name: 'Biology',
      progress: 90,
      color: '#F59E0B',
      assignments: 0,
      nextDeadline: 'No pending'
    }
  ];

  return (
    <div className="progress-card">
      <div className="card-header">
        <h3>Course Progress</h3>
      </div>
      
      <div className="progress-list">
        {courses.map((course, index) => (
          <div key={index} className="progress-item">
            <div className="progress-info">
              <div className="course-name">
                <h4>{course.name}</h4>
                <span>{course.progress}%</span>
              </div>
              <div className="course-details">
                <span>{course.assignments} assignments • Due: {course.nextDeadline}</span>
              </div>
            </div>
            
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{
                  width: `${course.progress}%`,
                  backgroundColor: course.color
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseProgress;