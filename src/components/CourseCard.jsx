import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './CourseCard.css';

const CourseCard = ({ course, onEnroll, showActions = true }) => {
  const { isAuthenticated, enrolledCourses, user } = useAuth();
  const isEnrolled = enrolledCourses.includes(course.id);
  const canAccess = !course.isPro || (user?.isPro);

  const handleEnrollClick = () => {
    if (onEnroll) {
      onEnroll(course.id);
    }
  };

  return (
    <div className="course-card">
      <div className="course-image">
        <img src={course.image} alt={course.title} loading="lazy" />
        {course.isPro && (
          <span className="pro-badge">PRO</span>
        )}
        <span className={`level-badge level-${course.level.toLowerCase()}`}>
          {course.level}
        </span>
      </div>
      
      <div className="course-content">
        <div className="course-category">{course.category}</div>
        <h3 className="course-title">{course.title}</h3>
        <p className="course-instructor">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          {course.instructor}
        </p>
        <p className="course-description">{course.description}</p>
        
        <div className="course-meta">
          <span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            {course.duration}
          </span>
          <span>{course.lessons.length} Lessons</span>
        </div>
        
        {showActions && (
          <div className="course-actions">
            {isAuthenticated ? (
              <>
                {isEnrolled ? (
                  <Link to={`/course/${course.id}`} className="btn btn-primary">
                    Continue Learning
                  </Link>
                ) : canAccess ? (
                  <button onClick={handleEnrollClick} className="btn btn-primary">
                    Enroll Now
                  </button>
                ) : (
                  <Link to="/dashboard" className="btn btn-outline">
                    Upgrade to Pro
                  </Link>
                )}
                <Link to={`/course/${course.id}`} className="btn btn-secondary">
                  View Details
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary" title="Login to enroll">
                  Enroll Now
                </Link>
                <Link to={`/course/${course.id}`} className="btn btn-secondary">
                  Preview
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCard;
