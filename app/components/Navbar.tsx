'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Menu, X, User, LogOut, Home, Info, FileText, Mail, Shield, Crosshair,
} from 'lucide-react';
import { useAuth } from '../Context/Authcontext';

interface NavbarProps {
  onAuthOpen?: () => void;
}

export default function Navbar({ onAuthOpen }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const router = useRouter();

  const [locationInput, setLocationInput] = useState('');
  const [detecting, setDetecting] = useState(false);
  const [filters, setFilters] = useState({ location: '' });
  const [filteredExhibitions, setFilteredExhibitions] = useState<any[]>([]);
  const [exhibitions, setExhibitions] = useState<any[]>([]);

  useEffect(() => {
    applyFilters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const applyFilters = () => {
    let filtered = [...exhibitions];
    if (filters.location) {
      filtered = filtered.filter(exh =>
        exh.address?.city?.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    setFilteredExhibitions(filtered);
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported in your browser');
      return;
    }
    setDetecting(true);

    navigator.geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        const detectedCity = `Lat:${latitude.toFixed(2)}, Lng:${longitude.toFixed(2)}`;
        setFilters({ ...filters, location: detectedCity });
        setLocationInput(detectedCity);
        setDetecting(false);
      },
      error => {
        console.error(error);
        alert('Failed to fetch location. Please enter manually.');
        setDetecting(false);
      }
    );
  };

  const handleLogout = () => {
    logout();
    router.push('/');
    setIsOpen(false);
  };

  const handleAuthClick = () => {
    if (onAuthOpen) onAuthOpen();
    setIsOpen(false);
  };

  const getDashboardRoute = () => {
    switch (user?.userType) {
      case 'organizer': return '/organizer-dashboard';
      case 'admin': return '/admin-dashboard';
      default: return '/dashboard';
    }
  };

  const getDashboardLabel = () => {
    switch (user?.userType) {
      case 'organizer': return 'Dashboard';
      case 'admin': return 'Admin Panel';
      default: return 'Dashboard';
    }
  };

  const getUserTypeColor = () => {
    switch (user?.userType) {
      case 'organizer': return 'bg-purple-100 text-purple-700';
      case 'admin': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getDashboardButtonColor = () => {
    switch (user?.userType) {
      case 'organizer': return 'bg-purple-600 hover:bg-purple-700';
      case 'admin': return 'bg-red-600 hover:bg-red-700';
      default: return 'bg-blue-600 hover:bg-blue-700';
    }
  };

  const displayUserType = (raw?: string | null | undefined) => {
    if (!raw) return '';
    switch (raw) {
      case 'organizer': return 'organiser';
      case 'admin': return 'admin';
      default: return raw;
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow-md">
              <img src="/icon-removebg-preview.png" alt="JBExhibitionHub Logo" className="w-7 h-7 object-contain" />
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-gray-900">JBExhibitionHub</span>
              <div className="text-xs text-gray-600">Find Your Perfect Exhibition</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-3">
            <Link href="/" className="flex items-center text-gray-700 hover:text-blue-600 px-2 py-1 text-sm">
              <Home className="w-3.5 h-3.5 mr-1" /> Home
            </Link>
            <Link href="/gallery" className="flex items-center text-gray-700 hover:text-blue-600 px-2 py-1 text-sm">
              <FileText className="w-3.5 h-3.5 mr-1" /> Gallery
            </Link>
            <Link href="/about" className="flex items-center text-gray-700 hover:text-blue-600 px-2 py-1 text-sm">
              <Info className="w-3.5 h-3.5 mr-1" /> About Us
            </Link>
            <Link href="/contact" className="flex items-center text-gray-700 hover:text-blue-600 px-2 py-1 text-sm">
              <Mail className="w-3.5 h-3.5 mr-1" /> Contact
            </Link>

            <button
              onClick={handleDetectLocation}
              className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-md hover:bg-gray-200 text-xs transition text-black"
            >
              <Crosshair className="w-3.5 h-3.5" />
              {detecting ? 'Detecting...' : 'Use my location'}
            </button>
          </div>

          {/* Auth Section */}
          <div className="hidden md:flex items-center space-x-3">
            {isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded-md">
                  {user?.userType === 'admin'
                    ? <Shield className="w-4 h-4 text-red-600" />
                    : <User className="w-4 h-4 text-gray-600" />}
                  <span className="text-xs font-medium text-gray-700">{user?.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getUserTypeColor()}`}>
                    {displayUserType(user?.userType)}
                  </span>
                </div>

                <Link
                  href={getDashboardRoute()}
                  className={`text-white px-3 py-1.5 rounded-md text-sm transition-colors ${getDashboardButtonColor()}`}
                >
                  {getDashboardLabel()}
                </Link>

                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-red-600 transition-colors p-1"
                  title="Logout"
                  aria-label="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleAuthClick}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1.5 rounded-md text-sm hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              <div className="border-t border-gray-200 pt-2">
                {isAuthenticated ? (
                  <>
                    <div className="px-2 py-1">
                      <div className="text-sm font-medium text-gray-700">{user?.name}</div>
                      <div className="text-xs text-gray-500 capitalize">{displayUserType(user?.userType)}</div>
                    </div>
                    <Link
                      href={getDashboardRoute()}
                      className="block px-2 py-1 rounded-md text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {getDashboardLabel()}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-2 py-1 rounded-md text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4 mr-1 inline" />
                      Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => { if (onAuthOpen) onAuthOpen(); setIsOpen(false); }}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1.5 rounded-md text-sm hover:from-blue-700 hover:to-purple-700 transition-all"
                  >
                    Sign In
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
