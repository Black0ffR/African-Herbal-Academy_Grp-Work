import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  useEffect(() => {
    console.log('AuthContext: Loading user from localStorage...');
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    const storedCourses = localStorage.getItem('enrolledCourses');
    
    console.log('AuthContext: Token exists:', !!token);
    console.log('AuthContext: UserData exists:', !!userData);
    
    if (token && userData) {
      try {
        const parsedUserData = JSON.parse(userData);
        console.log('AuthContext: Parsed user data:', parsedUserData);
        setUser(parsedUserData);
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
      }
    } else {
      console.log('AuthContext: No user data in localStorage');
    }
    
    if (storedCourses) {
      try {
        setEnrolledCourses(JSON.parse(storedCourses));
      } catch (error) {
        console.error('Failed to parse enrolled courses:', error);
        localStorage.removeItem('enrolledCourses');
      }
    }
    
    setLoading(false);
    console.log('AuthContext: Loading complete');
  }, []);

  useEffect(() => {
    console.log('AuthContext: User state changed:', user);
    console.log('AuthContext: isAuthenticated:', !!user);
  }, [user]);

  const login = async (email, password) => {
    console.log('AuthContext: Attempting login for:', email);
    try {
      const response = await fetch('https://students-learning-api.onrender.com/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      console.log('AuthContext: API Response:', { status: response.status, data });
      
      if (response.ok) {
        const token = data.token || 'temp-token-' + Date.now();
        const userData = data.user || data;
        
        console.log('AuthContext: Extracted token:', !!token);
        console.log('AuthContext: Extracted userData:', userData);
        console.log('AuthContext: Storing user data in localStorage');
        
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(userData));
        
        const stored = localStorage.getItem('userData');
        console.log('AuthContext: Verified stored data:', !!stored);
        
        console.log('AuthContext: Setting user state with:', userData);
        setUser(userData);
        
        console.log('AuthContext: Login successful');
        return { success: true, data: userData };
      } else {
        throw new Error(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    }
  };

  const signup = async (userData) => {
    console.log('AuthContext: Attempting signup for:', userData.email);
    try {
      const response = await fetch('https://students-learning-api.onrender.com/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      
      const data = await response.json();
      console.log('AuthContext: Signup API Response:', { status: response.status, data });
      
      if (response.ok) {
        const token = data.token || 'temp-token-' + Date.now();
        const user = data.user || data;
        
        console.log('AuthContext: Signup successful, storing user data');
        
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(user));
        
        setUser(user);
        
        return { success: true, data: user };
      } else {
        throw new Error(data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    console.log('AuthContext: Logging out user');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setUser(null);
  };

  const enrollCourse = (courseId) => {
    console.log('AuthContext: Attempting to enroll in course:', courseId);
    console.log('AuthContext: Current user:', user);
    
    if (!user) {
      console.log('AuthContext: Enrollment failed - user not authenticated');
      return { success: false, error: 'Please login first' };
    }
    
    if (enrolledCourses.includes(courseId)) {
      return { success: false, error: 'Already enrolled in this course' };
    }

    const updated = [...enrolledCourses, courseId];
    setEnrolledCourses(updated);
    localStorage.setItem('enrolledCourses', JSON.stringify(updated));
    
    console.log('AuthContext: Successfully enrolled in course');
    return { success: true };
  };

  const upgradeToPro = () => {
    if (!user) return { success: false };
    
    const updatedUser = { ...user, isPro: true };
    setUser(updatedUser);
    localStorage.setItem('userData', JSON.stringify(updatedUser));
    
    return { success: true };
  };

  const updateProfile = async (profileData) => {
    if (!user) return { success: false, error: 'Not authenticated' };
    
    try {
      const updatedUser = { ...user, ...profileData };
      setUser(updatedUser);
      localStorage.setItem('userData', JSON.stringify(updatedUser));
      
      return { success: true, data: updatedUser };
    } catch (error) {
      console.error('Update profile error:', error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    loading,
    enrolledCourses,
    login,
    signup,
    logout,
    enrollCourse,
    upgradeToPro,
    updateProfile,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
