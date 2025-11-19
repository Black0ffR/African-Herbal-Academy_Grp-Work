import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { herbalCourses } from '../data/herbalCourses';
import CourseCard from '../components/CourseCard';
import CheckoutModal from '../components/CheckoutModal';
import './Dashboard.css';

const Dashboard = () => {
  const { user, enrolledCourses } = useAuth();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const enrolledCoursesData = herbalCourses.filter(course =>
    enrolledCourses.includes(course.id)
  );

  const proCourses = herbalCourses.filter(course => course.isPro);

  const courseProgress = enrolledCourses.reduce((acc, courseId) => {
    acc[courseId] = Math.floor(Math.random() * 100);
    return acc;
  }, {});

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <div className="welcome-section">
            <h1>Welcome back, {user?.firstName}!</h1>
            <p>Continue your journey into traditional African herbal medicine</p>
          </div>
          
          {!user?.isPro && (
            <button 
              className="btn btn-primary upgrade-btn"
              onClick={() => setIsCheckoutOpen(true)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              Upgrade to Pro
            </button>
          )}
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
              </svg>
            </div>
            <div className="stat-content">
              <h3>{enrolledCourses.length}</h3>
              <p>Enrolled Courses</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="stat-content">
              <h3>
                {Object.values(courseProgress).length > 0
                  ? Math.round(Object.values(courseProgress).reduce((a, b) => a + b, 0) / Object.values(courseProgress).length)
                  : 0}%
              </h3>
              <p>Average Progress</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>
            <div className="stat-content">
              <h3>{user?.isPro ? 'Pro' : 'Free'}</h3>
              <p>Membership</p>
            </div>
          </div>
        </div>

        {enrolledCoursesData.length > 0 ? (
          <section className="dashboard-section">
            <h2 className="section-title">My Courses</h2>
            <div className="courses-grid">
              {enrolledCoursesData.map(course => (
                <div key={course.id} className="enrolled-course-wrapper">
                  <CourseCard course={course} showActions={false} />
                  <div className="course-progress-bar">
                    <div className="progress-info">
                      <span>Progress</span>
                      <span>{courseProgress[course.id]}%</span>
                    </div>
                    <div className="progress-track">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${courseProgress[course.id]}%` }}
                      ></div>
                    </div>
                  </div>
                  <Link to={`/course/${course.id}`} className="btn btn-primary continue-btn">
                    Continue Learning
                  </Link>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <div className="empty-state">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
            <h3>No Enrolled Courses Yet</h3>
            <p>Start your herbal medicine journey by enrolling in a course below</p>
            <Link to="/" className="btn btn-primary">
              Browse Courses
            </Link>
          </div>
        )}

        {!user?.isPro && (
          <section className="dashboard-section">
            <div className="section-header-with-cta">
              <h2 className="section-title">Unlock Pro Courses</h2>
              <button 
                className="btn btn-outline"
                onClick={() => setIsCheckoutOpen(true)}
              >
                View All Pro Features
              </button>
            </div>
            <div className="pro-courses-preview">
              {proCourses.slice(0, 3).map(course => (
                <div key={course.id} className="pro-course-card">
                  <div className="pro-course-image">
                    <img src={course.image} alt={course.title} />
                    <div className="pro-overlay">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      </svg>
                    </div>
                  </div>
                  <div className="pro-course-info">
                    <h4>{course.title}</h4>
                    <p className="instructor">{course.instructor}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pro-cta">
              <button 
                className="btn btn-primary btn-lg"
                onClick={() => setIsCheckoutOpen(true)}
              >
                Upgrade to Pro - $49/month
              </button>
            </div>
          </section>
        )}
      </div>

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />
    </div>
  );
};

export default Dashboard;
