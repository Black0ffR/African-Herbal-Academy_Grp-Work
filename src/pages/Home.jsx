import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import CourseCard from '../components/CourseCard';
import { herbalCourses, categories } from '../data/herbalCourses';
import './Home.css';

const Home = () => {
  const { enrollCourse, isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('All Courses');
  const [searchTerm, setSearchTerm] = useState('');

  const handleEnroll = (courseId) => {
    const result = enrollCourse(courseId);
    if (result.success) {
      alert('Successfully enrolled in course!');
    } else {
      alert(result.error || 'Failed to enroll');
    }
  };

  const filteredCourses = herbalCourses.filter(course => {
    const matchesCategory = selectedCategory === 'All Courses' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="hero-title">
            Discover the Ancient Wisdom of
            <span className="highlight"> African Herbal Medicine</span>
          </h1>
          <p className="hero-subtitle">
            Learn traditional healing practices, rare medicinal herbs, and holistic wellness from expert practitioners
          </p>
          <div className="hero-cta">
            <a href="#courses" className="btn btn-primary btn-lg">
              Explore Courses
            </a>
            {!isAuthenticated && (
              <a href="/signup" className="btn btn-outline btn-lg">
                Start Learning Free
              </a>
            )}
          </div>
          <div className="hero-stats">
            <div className="stat">
              <strong>12+</strong>
              <span>Expert Courses</span>
            </div>
            <div className="stat">
              <strong>100+</strong>
              <span>Herbal Remedies</span>
            </div>
            <div className="stat">
              <strong>50+</strong>
              <span>Lessons</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose African Herbal Academy</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3>Expert Instructors</h3>
              <p>Learn from experienced herbalists, traditional healers, and medical professionals</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <h3>Traditional Knowledge</h3>
              <p>Authentic African herbal wisdom passed down through generations</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h3>Learn at Your Pace</h3>
              <p>Self-paced courses with lifetime access to all materials</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10 9 9 9 8 9"/>
                </svg>
              </div>
              <h3>Comprehensive Content</h3>
              <p>Detailed lessons, practical guides, and downloadable resources</p>
            </div>
          </div>
        </div>
      </section>

      <section className="courses-section" id="courses">
        <div className="container">
          <h2 className="section-title">Explore Our Courses</h2>
          
          <div className="course-controls">
            <div className="search-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="category-filter">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredCourses.length > 0 ? (
            <div className="courses-grid">
              {filteredCourses.map(course => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onEnroll={handleEnroll}
                />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <p>No courses found matching your criteria</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
