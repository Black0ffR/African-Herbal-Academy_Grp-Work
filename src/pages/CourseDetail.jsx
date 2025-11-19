import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { herbalCourses } from '../data/herbalCourses';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user, enrollCourse, enrolledCourses } = useAuth();
  
  const course = herbalCourses.find(c => c.id === id);
  const isEnrolled = enrolledCourses.includes(id);
  const canAccess = !course?.isPro || user?.isPro;

  if (!course) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2>Course Not Found</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>
          Back to Home
        </Link>
      </div>
    );
  }

  const handleEnroll = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!canAccess) {
      navigate('/dashboard');
      return;
    }

    const result = enrollCourse(course.id);
    if (result.success) {
      alert('Successfully enrolled! Check your dashboard.');
      navigate('/dashboard');
    } else {
      alert(result.error);
    }
  };

  return (
    <div className="course-detail-page">
      <div className="course-header">
        <div className="course-header-overlay"></div>
        <div className="container course-header-content">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{course.category}</span>
          </div>
          
          <h1 className="course-detail-title">{course.title}</h1>
          
          <div className="course-meta-info">
            <span className="meta-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              {course.instructor}
            </span>
            <span className="meta-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              {course.duration}
            </span>
            <span className="meta-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
              </svg>
              {course.lessons.length} Lessons
            </span>
            <span className={`meta-item level-${course.level.toLowerCase()}`}>
              {course.level}
            </span>
          </div>
        </div>
      </div>

      <div className="container course-detail-container">
        <div className="course-main">
          <div className="course-image-section">
            <img src={course.image} alt={course.title} />
            {course.isPro && <span className="pro-badge-large">PRO COURSE</span>}
          </div>

          <section className="course-section">
            <h2>About This Course</h2>
            {isAuthenticated ? (
              <p className="course-full-description">{course.fullDescription}</p>
            ) : (
              <>
                <p className="course-short-description">{course.description}</p>
                <div className="login-prompt">
                  <p>Sign in to view full course details and lesson content</p>
                  <Link to="/login" className="btn btn-primary">Login to Continue</Link>
                </div>
              </>
            )}
          </section>

          {isAuthenticated && (
            <section className="course-section">
              <h2>Course Curriculum</h2>
              <div className="lessons-list">
                {course.lessons.map((lesson, index) => (
                  <div key={index} className="lesson-item">
                    <span className="lesson-number">{index + 1}</span>
                    <span className="lesson-title">{lesson}</span>
                    {isEnrolled ? (
                      <svg className="lesson-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    ) : (
                      <svg className="lesson-icon locked" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {isAuthenticated && (
            <section className="course-section">
              <h2>Your Instructor</h2>
              <div className="instructor-card">
                <div className="instructor-avatar">
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <div className="instructor-info">
                  <h3>{course.instructor}</h3>
                  <p>Expert in {course.category}</p>
                </div>
              </div>
            </section>
          )}
        </div>

        <aside className="course-sidebar">
          <div className="enrollment-card">
            {course.isPro && (
              <div className="pro-banner">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                Premium Course
              </div>
            )}
            
            <div className="enrollment-actions">
              {isAuthenticated ? (
                <>
                  {isEnrolled ? (
                    <div className="enrolled-status">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                      </svg>
                      <p>You're enrolled!</p>
                      <button className="btn btn-primary" style={{ width: '100%' }}>
                        Continue Learning
                      </button>
                    </div>
                  ) : canAccess ? (
                    <button onClick={handleEnroll} className="btn btn-primary enroll-btn">
                      Enroll Now - Free
                    </button>
                  ) : (
                    <Link to="/dashboard" className="btn btn-primary enroll-btn">
                      Upgrade to Pro
                    </Link>
                  )}
                </>
              ) : (
                <Link to="/login" className="btn btn-primary enroll-btn">
                  Login to Enroll
                </Link>
              )}
            </div>

            <div className="course-includes">
              <h4>This course includes:</h4>
              <ul>
                <li>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {course.lessons.length} comprehensive lessons
                </li>
                <li>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Lifetime access
                </li>
                <li>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Self-paced learning
                </li>
                {user?.isPro && (
                  <>
                    <li>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Downloadable resources
                    </li>
                    <li>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Certificate of completion
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CourseDetail;
