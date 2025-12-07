import React, { useState } from 'react';
import '../App.css';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    username: '',
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Common validations
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin) {
      // Register specific validations
      if (!formData.firstName) {
        newErrors.firstName = 'First name is required';
      }
      
      if (!formData.lastName) {
        newErrors.lastName = 'Last name is required';
      }
      
      if (!formData.username) {
        newErrors.username = 'Username is required';
      } else if (formData.username.length < 3) {
        newErrors.username = 'Username must be at least 3 characters';
      }
      
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
      
      if (!formData.agreeToTerms) {
        newErrors.agreeToTerms = 'You must agree to the terms and conditions';
      }
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real app, you would make an API call here
      console.log(isLogin ? 'Login Data:' : 'Register Data:', formData);
      
      // Reset form on success
      if (isLogin) {
        // Handle login success
        alert('Login successful!');
      } else {
        // Handle registration success
        alert('Registration successful! Please check your email to verify your account.');
        setIsLogin(true); // Switch to login after successful registration
        setFormData({
          email: '',
          password: '',
          confirmPassword: '',
          firstName: '',
          lastName: '',
          username: '',
          agreeToTerms: false
        });
      }
    } catch (error) {
      console.error('Auth error:', error);
      setErrors({ submit: isLogin ? 'Login failed. Please check your credentials.' : 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`${provider} login clicked`);
    // Implement social login logic here
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side - Branding */}
        <div className="auth-branding">
          <div className="brand-content">
            <div className="brand-logo">
              <span className="logo-icon">🏹</span>
              <h1>Sportshun</h1>
            </div>
            <h2 className="brand-title">
              {isLogin ? 'Welcome Back, Hunter!' : 'Join the Sportshun Community'}
            </h2>
            <p className="brand-subtitle">
              {isLogin 
                ? 'Sign in to access exclusive gear, tournaments, and community features.'
                : 'Create your account to start your journey with professional hunting gear and community.'
              }
            </p>
            <div className="brand-features">
              <div className="feature">
                <span className="feature-icon">🎯</span>
                <span>Exclusive Gear Access</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🏆</span>
                <span>Tournament Registration</span>
              </div>
              <div className="feature">
                <span className="feature-icon">👥</span>
                <span>Community Features</span>
              </div>
              <div className="feature">
                <span className="feature-icon">📊</span>
                <span>Progress Tracking</span>
              </div>
            </div>
            <div className="brand-stats">
              <div className="stat">
                <h3>15K+</h3>
                <p>Active Members</p>
              </div>
              <div className="stat">
                <h3>92%</h3>
                <p>Success Rate</p>
              </div>
              <div className="stat">
                <h3>245+</h3>
                <p>Events</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth-form-section">
          <div className={`form-container ${isLogin ? 'login-mode' : 'register-mode'}`}>
            {/* Toggle Switch */}
            <div className="auth-toggle">
              <button
                className={`toggle-btn ${isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(true)}
              >
                Sign In
              </button>
              <button
                className={`toggle-btn ${!isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(false)}
              >
                Create Account
              </button>
              <div className="toggle-slider" style={{ transform: isLogin ? 'translateX(0)' : 'translateX(100%)' }} />
            </div>

            {/* Social Login */}
            <div className="social-login">
              <p className="social-title">Or continue with</p>
              <div className="social-buttons">
                <button 
                  className="social-btn google"
                  onClick={() => handleSocialLogin('google')}
                >
                  <span className="social-icon">G</span>
                  Google
                </button>
                <button 
                  className="social-btn facebook"
                  onClick={() => handleSocialLogin('facebook')}
                >
                  <span className="social-icon">f</span>
                  Facebook
                </button>
                <button 
                  className="social-btn twitter"
                  onClick={() => handleSocialLogin('twitter')}
                >
                  <span className="social-icon">𝕏</span>
                  Twitter
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="divider">
              <span>or</span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="auth-form">
              {errors.submit && (
                <div className="error-message submit-error">
                  ⚠️ {errors.submit}
                </div>
              )}

              {!isLogin && (
                <div className="name-fields">
                  <div className="form-group">
                    <label htmlFor="firstName">
                      First Name <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={errors.firstName ? 'error' : ''}
                      placeholder="John"
                    />
                    {errors.firstName && <span className="error-text">{errors.firstName}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">
                      Last Name <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={errors.lastName ? 'error' : ''}
                      placeholder="Doe"
                    />
                    {errors.lastName && <span className="error-text">{errors.lastName}</span>}
                  </div>
                </div>
              )}

              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="username">
                    Username <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    className={errors.username ? 'error' : ''}
                    placeholder="hunter_pro"
                  />
                  {errors.username && <span className="error-text">{errors.username}</span>}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">
                  Email Address <span className="required">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={errors.email ? 'error' : ''}
                  placeholder="you@example.com"
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="password">
                  Password <span className="required">*</span>
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={errors.password ? 'error' : ''}
                  placeholder="••••••••"
                />
                {errors.password && <span className="error-text">{errors.password}</span>}
                {isLogin && (
                  <div className="forgot-password">
                    <a href="/forgot-password">Forgot password?</a>
                  </div>
                )}
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="confirmPassword">
                    Confirm Password <span className="required">*</span>
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={errors.confirmPassword ? 'error' : ''}
                    placeholder="••••••••"
                  />
                  {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                </div>
              )}

              {isLogin && (
                <div className="form-options">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={() => setRememberMe(!rememberMe)}
                    />
                    <span className="checkbox-custom"></span>
                    Remember me
                  </label>
                </div>
              )}

              {!isLogin && (
                <div className="form-group checkbox-group">
                  <label className="checkbox-label terms">
                    <input
                      type="checkbox"
                      name="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={handleInputChange}
                    />
                    <span className="checkbox-custom"></span>
                    I agree to the <a href="/terms">Terms & Conditions</a> and <a href="/privacy">Privacy Policy</a>
                  </label>
                  {errors.agreeToTerms && <span className="error-text">{errors.agreeToTerms}</span>}
                </div>
              )}

              <button 
                type="submit" 
                className="submit-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="loading-spinner"></span>
                ) : (
                  isLogin ? 'Sign In' : 'Create Account'
                )}
                {!isLoading && <span className="btn-arrow">→</span>}
              </button>
            </form>

            {/* Switch Prompt */}
            <div className="switch-prompt">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                className="switch-btn"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? 'Create one now' : 'Sign in here'}
              </button>
            </div>

            {/* Additional Links */}
            <div className="additional-links">
              <a href="/help">Need help?</a>
              <a href="/contact">Contact Support</a>
              <a href="/demo">Request Demo</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;