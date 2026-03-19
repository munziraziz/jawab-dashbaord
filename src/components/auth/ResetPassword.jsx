// src/components/auth/ResetPassword.jsx
import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Lock, Loader2, CheckCircle, XCircle, Key, Eye, EyeOff } from 'lucide-react';
import authApi from '../../api/authApi';

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get email from location state (if coming from forgot password)
  const emailFromState = location.state?.email || '';
  
  const [formData, setFormData] = useState({
    email: emailFromState,
    reset_code: '',
    new_password: '',
    confirm_password: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const validateForm = () => {
    if (!formData.email.trim()) {
      setError('Email is required');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }

    if (!formData.reset_code.trim()) {
      setError('Reset code is required');
      return false;
    }

    if (formData.reset_code.length !== 6) {
      setError('Reset code must be 6 digits');
      return false;
    }

    if (!formData.new_password) {
      setError('New password is required');
      return false;
    }

    if (formData.new_password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }

    if (formData.new_password !== formData.confirm_password) {
      setError('Passwords do not match');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const resetData = {
        email: formData.email,
        reset_code: formData.reset_code,
        new_password: formData.new_password
      };

      const response = await authApi.resetPassword(resetData);
      console.log('Reset password response:', response);
      
      if (response.status >= 200 && response.status < 300) {
        setSuccess(true);
        
        // Auto redirect to login after 3 seconds
        setTimeout(() => {
          navigate('/login', { 
            state: { message: 'Password reset successfully! Please login with your new password.' }
          });
        }, 3000);
      } else {
        throw new Error('Failed to reset password');
      }
      
    } catch (err) {
      console.error('Reset password error:', err);
      
      let errorMessage = 'Failed to reset password. Please try again.';
      
      if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.response?.data?.error) {
        errorMessage = err.response.data.error;
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/login');
  };

  const resetForm = () => {
    setFormData({
      email: emailFromState,
      reset_code: '',
      new_password: '',
      confirm_password: ''
    });
    setError('');
    setSuccess(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden border border-purple-100 shadow-xl relative">
        {/* Back Button */}
        <button 
          onClick={handleBack}
          className="absolute top-4 left-4 p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors z-10"
          disabled={loading}
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="p-8 pt-12">
          {/* Success State */}
          {success ? (
            <div className="text-center animate-in fade-in duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-6 text-green-600">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Password Reset Successful!</h2>
              <p className="text-gray-500 mt-2 mb-6">
                Your password has been reset successfully.
              </p>
              <div className="space-y-4">
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                  You can now login with your new password. Redirecting to login...
                </p>
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Redirecting to login...</span>
                </div>
                <button
                  onClick={handleBack}
                  className="w-full mt-4 px-4 py-3 border border-purple-200 text-purple-600 font-medium rounded-lg hover:bg-purple-50 transition-colors"
                >
                  Go to Login Now
                </button>
              </div>
            </div>
          ) : (
            /* Reset Password Form */
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 mb-6 text-purple-600">
                <Key className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Reset Password</h2>
              <p className="text-gray-500 mt-2 mb-8">
                Enter the reset code from your email and set a new password.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm animate-in slide-in-from-top duration-200 flex items-start gap-2">
                    <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all disabled:opacity-50"
                    placeholder="admin@social.com"
                    required
                    disabled={loading || !!emailFromState}
                  />
                </div>

                {/* Reset Code */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    6-Digit Reset Code
                  </label>
                  <input 
                    type="text" 
                    name="reset_code"
                    value={formData.reset_code}
                    onChange={handleInputChange}
                    maxLength="6"
                    className="w-full px-4 py-3 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all disabled:opacity-50 text-center text-2xl tracking-widest"
                    placeholder="123456"
                    required
                    disabled={loading}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Enter the 6-digit code sent to your email.
                  </p>
                </div>

                {/* New Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"}
                      name="new_password"
                      value={formData.new_password}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all disabled:opacity-50 pr-10"
                      placeholder="••••••••"
                      required
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      disabled={loading}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Password must be at least 6 characters long.
                  </p>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input 
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirm_password"
                      value={formData.confirm_password}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all disabled:opacity-50 pr-10"
                      placeholder="••••••••"
                      required
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      disabled={loading}
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full mt-6 purple-gradient hover:bg-gradient-to-r hover:from-purple-700 hover:to-purple-900 text-white font-semibold py-3 rounded-lg transition-all shadow-purple-glow hover:shadow-purple-glow disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Resetting Password...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      Reset Password
                    </>
                  )}
                </button>

                <div className="text-center pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-600">
                    Don't have a reset code?{' '}
                    <Link 
                      to="/forgot-password" 
                      className="text-purple-600 hover:text-purple-700 font-medium hover:underline"
                    >
                      Request Reset Code
                    </Link>
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Remember your password?{' '}
                    <Link 
                      to="/login" 
                      className="text-purple-600 hover:text-purple-700 font-medium hover:underline"
                    >
                      Back to Login
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-8 py-4 border-t border-purple-100 bg-gray-50">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>© {new Date().getFullYear()} SocialAdmin</span>
            <div className="flex items-center gap-4">
              <Link to="/login" className="hover:text-purple-600 hover:underline">
                Login
              </Link>
              <a href="#" className="hover:text-purple-600 hover:underline">
                Privacy
              </a>
              <a href="#" className="hover:text-purple-600 hover:underline">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;