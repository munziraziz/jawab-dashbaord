// src/components/auth/ForgotPassword.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Loader2, CheckCircle, XCircle } from 'lucide-react';
import authApi from '../../api/authApi';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await authApi.forgotPassword({ email });
      console.log('Forgot password response:', response);
      
      if (response.status >= 200 && response.status < 300) {
        setSuccess(true);
      } else {
        throw new Error('Failed to send reset code');
      }
      
    } catch (err) {
      console.error('Forgot password error:', err);
      
      let errorMessage = 'Failed to send reset code. Please try again.';
      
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

  const handleResetWithCode = () => {
    navigate('/reset-password', { state: { email } });
  };

  const resetForm = () => {
    setEmail('');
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
              <h2 className="text-2xl font-bold text-gray-800">Reset Code Sent!</h2>
              <p className="text-gray-500 mt-2 mb-6">
                We've sent a 6-digit reset code to <span className="font-semibold text-purple-600">{email}</span>
              </p>
              <div className="space-y-4">
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                  <strong>Next Steps:</strong> Check your email for the reset code, then use it to reset your password.
                </p>
                <button
                  onClick={handleResetWithCode}
                  className="w-full mt-4 px-4 py-3 purple-gradient text-white font-medium rounded-lg hover:opacity-90 transition-colors"
                >
                  Enter Reset Code
                </button>
                <button
                  onClick={handleBack}
                  className="w-full px-4 py-3 border border-purple-200 text-purple-600 font-medium rounded-lg hover:bg-purple-50 transition-colors"
                >
                  Back to Login
                </button>
              </div>
            </div>
          ) : (
            /* Forgot Password Form */
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 mb-6 text-purple-600">
                <Mail className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Forgot Password</h2>
              <p className="text-gray-500 mt-2 mb-8">
                Enter your email and we'll send you a reset code.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm animate-in slide-in-from-top duration-200 flex items-start gap-2">
                    <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-purple-500" />
                      <span>Email Address</span>
                    </div>
                  </label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    className="w-full px-4 py-3 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all disabled:opacity-50"
                    placeholder="admin@social.com"
                    required
                    disabled={loading}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Enter the email address associated with your account.
                  </p>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full purple-gradient hover:bg-gradient-to-r hover:from-purple-700 hover:to-purple-900 text-white font-semibold py-3 rounded-lg transition-all shadow-purple-glow hover:shadow-purple-glow disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending Reset Code...
                    </>
                  ) : (
                    'Send Reset Code'
                  )}
                </button>

                <div className="text-center pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-600">
                    Remember your password?{' '}
                    <Link 
                      to="/login" 
                      className="text-purple-600 hover:text-purple-700 font-medium hover:underline"
                    >
                      Back to Login
                    </Link>
                  </p>
                  <p className="text-xs text-gray-400 mt-3">
                    Already have a reset code?{' '}
                    <Link 
                      to="/reset-password" 
                      className="text-purple-600 hover:text-purple-700 font-medium hover:underline"
                    >
                      Reset Password Now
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

export default ForgotPassword;