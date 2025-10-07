'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { X, Mail, Lock, Eye, EyeOff, User } from 'lucide-react';
import { useAuth } from '../Context/Authcontext';
import LoadingSpinner from '../components/common/LoadSpinner';

export default function AdminAuth() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fromPath = searchParams.get('from') || undefined;

  const auth = useAuth();
  const { login, register, loading } = auth;

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: searchParams.get('email') || '',
    password: '',
    name: '',
    phone: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMessage, setSuccessMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const decideTargetAfterAuth = (returnedUser?: any) => {
    const targetFrom = fromPath ?? '';
    const isFromAdminRoute =
      targetFrom.startsWith('/admin') ||
      targetFrom.includes('admin-dashboard') ||
      targetFrom.includes('/admin/');

    if (targetFrom) {
      if (isFromAdminRoute) {
        if (returnedUser?.userType === 'admin') return targetFrom;
        return '/auth';
      }
      return targetFrom;
    }

    if (returnedUser?.userType === 'admin') return '/admin-dashboard';
    return '/';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (isLogin) {
      if (!formData.email || !formData.password) {
        setErrors({ general: 'Email and password are required' });
        return;
      }
      try {
        const user = await login(formData.email, formData.password, 'admin');
        const target = decideTargetAfterAuth(user);

        if (target === '/auth') {
          try {
            localStorage.removeItem('exhibition_user');
            localStorage.removeItem('exhibition_token');
          } catch {}
          setErrors({ general: 'Please sign in with an admin account to continue.' });
          return;
        }
        router.replace(target);
      } catch {
        setErrors({ general: 'Login failed. Please try again.' });
      }
    } else {
      if (!formData.email || !formData.password || !formData.name || !formData.phone) {
        setErrors({ general: 'All fields are required' });
        return;
      }
      try {
        const user = await register({ ...formData, userType: 'admin' });
        const target = decideTargetAfterAuth(user);
        router.replace(target);
      } catch {
        setErrors({ general: 'Registration failed. Please try again.' });
      }
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      setErrors({ email: 'Email is required' });
      return;
    }
    setForgotLoading(true);
    setErrors({});
    try {
      await new Promise(res => setTimeout(res, 2000));
      setSuccessMessage(`Password reset link sent to ${forgotEmail}`);
      setTimeout(() => {
        setShowForgotPassword(false);
        setForgotEmail('');
        setSuccessMessage('');
      }, 4000);
    } catch {
      setErrors({ email: 'Failed to send reset email. Try again.' });
    } finally {
      setForgotLoading(false);
    }
  };

  // ---------------- RENDER ----------------

  if (showForgotPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center p-2 relative">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg"
            className="w-full h-full object-cover filter blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-purple-900/85 to-pink-900/90" />
        </div>
        <div className="relative z-10 w-full max-w-md">
          <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl p-4 border border-white/20">
            <button
              onClick={() => setShowForgotPassword(false)}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl mb-2">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-lg font-bold">Forgot Password?</h1>
              <p className="text-gray-600 text-xs">Enter your email to receive a reset link</p>
            </div>
            <form onSubmit={handleForgotPassword} className="space-y-2">
              <div className="relative">
                <Mail className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={e => setForgotEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full pl-8 pr-2 py-2 border rounded-lg text-sm focus:ring-1 focus:ring-blue-500"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm flex justify-center">
                {forgotLoading ? <LoadingSpinner size="sm" /> : 'Send Link'}
              </button>
              <button
                type="button"
                onClick={() => setShowForgotPassword(false)}
                className="w-full text-gray-600 text-xs"
              >
                Back to Sign In
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-2 relative">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-purple-900/85 to-pink-900/90" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl p-4 border border-white/20">
          <button
            onClick={() => router.push('/')}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center mb-4">
            <h1 className="text-xl text-black font-bold">{isLogin ? 'Admin Sign In' : 'Admin Register'}</h1>
            <p className="text-gray-600  text black text-xs">
              {isLogin ? 'Welcome back!' : 'Create your admin account'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2">
            {!isLogin && (
              <div className="relative">
                <User className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full pl-8 pr-2 py-2 border rounded-lg text-sm focus:ring-1 text-black focus:ring-blue-500"
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full pl-8 pr-2 py-2 border rounded-lg text-sm focus:ring-1 text-black focus:ring-blue-500"
              />
            </div>

            {!isLogin && (
              <div className="relative">
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full pl-2 pr-2 py-2 border rounded-lg text-sm focus:ring-1   text-black focus:ring-blue-500"
                />
              </div>
            )}

            <div className="relative">
              <Lock className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full pl-8 pr-8 py-2 border rounded-lg text-sm focus:ring-1 text-black focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {isLogin && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-blue-600 hover:text-blue-800 text-xs font-medium"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {errors.general && (
              <div className="text-red-500 text-xs text-center">{errors.general}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm flex justify-center"
            >
              {loading ? <LoadingSpinner size="sm" /> : isLogin ? 'Sign In' : 'Register'}
            </button>

            <p className="text-center text-xs text-gray-600">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="ml-1 text-blue-600 hover:text-blue-800 font-medium"
              >
                {isLogin ? 'Register' : 'Sign In'}
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
