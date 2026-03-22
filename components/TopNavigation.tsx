'use client';

import { useState } from 'react';
import { LogOut, UserCircle, Home, Utensils, Dumbbell, BarChart3, Menu, X, Settings, HelpCircle, Bell } from 'lucide-react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useRouter } from 'next/navigation';
import { User } from '@/types';

interface TopNavigationProps {
  user: User | null;
}

export default function TopNavigation({ user }: TopNavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const router = useRouter();
  const supabase = createClientComponentClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/auth');
  };

  const navigateTo = (path: string) => {
    router.push(path);
    setIsMenuOpen(false);
  };

  // Mock notifications (in real app, these would come from backend)
  const notifications = [
    { id: 1, text: "You've reached your daily calorie goal!", type: 'success', time: '2h ago' },
    { id: 2, text: "Don't forget to log your workout today", type: 'reminder', time: '5h ago' },
    { id: 3, text: "New personal record on bench press!", type: 'achievement', time: '1d ago' }
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return '🎯';
      case 'reminder': return '⏰';
      case 'achievement': return '🏆';
      default: return '📢';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success': return 'bg-green-50 border-green-200 text-green-700';
      case 'reminder': return 'bg-blue-50 border-blue-200 text-blue-700';
      case 'achievement': return 'bg-yellow-50 border-yellow-200 text-yellow-700';
      default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  return (
    <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      {/* Mobile-first container */}
      <div className="w-full">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-3 py-2 sm:px-4 sm:py-3">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs sm:text-sm">CT</span>
            </div>
            <span className="font-semibold text-gray-900 text-sm sm:text-base hidden xs:block">Calorie Tracker</span>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 transition-colors relative"
              >
                <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
                <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Notifications Dropdown - Mobile optimized */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
                  <div className="p-2 sm:p-3 border-b border-gray-200">
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-900">Notifications</h3>
                  </div>
                  <div className="max-h-64 sm:max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-3 sm:p-4 text-center text-gray-500 text-xs sm:text-sm">
                        No new notifications
                      </div>
                    ) : (
                      notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-2 sm:p-3 border-b border-gray-100 ${getNotificationColor(notification.type)}`}
                        >
                          <div className="flex items-start space-x-2">
                            <span className="text-sm sm:text-base">{getNotificationIcon(notification.type)}</span>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs sm:text-sm font-medium truncate">{notification.text}</p>
                              <p className="text-xs opacity-75 mt-1">{notification.time}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="p-1 sm:p-2 border-t border-gray-200">
                    <button
                      onClick={() => navigateTo('/notifications')}
                      className="w-full text-center text-xs sm:text-sm text-blue-600 hover:text-blue-700 py-1"
                    >
                      View All Notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Button */}
            <button
              onClick={() => navigateTo('/profile')}
              className="flex items-center space-x-1 sm:space-x-2 px-2 py-1.5 sm:px-3 sm:py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <UserCircle className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
              <span className="text-xs sm:text-sm font-medium text-gray-700 hidden sm:block">
                {user?.email?.split('@')[0] || 'Profile'}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 transition-colors md:hidden"
            >
              {isMenuOpen ? (
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
              ) : (
                <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu - Full screen on mobile */}
        {isMenuOpen && (
          <div className="border-t border-gray-200 bg-white md:hidden">
            <div className="px-3 py-3 sm:px-4 sm:py-4 space-y-1 sm:space-y-2">
              {/* Navigation Items - Mobile optimized */}
              <button
                onClick={() => navigateTo('/dashboard')}
                className="w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-3 py-2 sm:py-2 text-left hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Home className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                <span className="text-sm sm:text-base text-gray-700">Dashboard</span>
              </button>

              <button
                onClick={() => navigateTo('/meals')}
                className="w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-3 py-2 sm:py-2 text-left hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Utensils className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                <span className="text-sm sm:text-base text-gray-700">Meals</span>
              </button>

              <button
                onClick={() => navigateTo('/workouts')}
                className="w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-3 py-2 sm:py-2 text-left hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Dumbbell className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                <span className="text-sm sm:text-base text-gray-700">Workouts</span>
              </button>

              <button
                onClick={() => navigateTo('/analytics')}
                className="w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-3 py-2 sm:py-2 text-left hover:bg-gray-100 rounded-lg transition-colors"
              >
                <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                <span className="text-sm sm:text-base text-gray-700">Analytics</span>
              </button>

              <button
                onClick={() => navigateTo('/profile')}
                className="w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-3 py-2 sm:py-2 text-left hover:bg-gray-100 rounded-lg transition-colors"
              >
                <UserCircle className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                <span className="text-sm sm:text-base text-gray-700">Profile</span>
              </button>

              <button
                onClick={() => navigateTo('/settings')}
                className="w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-3 py-2 sm:py-2 text-left hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                <span className="text-sm sm:text-base text-gray-700">Settings</span>
              </button>

              <button
                onClick={() => navigateTo('/help')}
                className="w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-3 py-2 sm:py-2 text-left hover:bg-gray-100 rounded-lg transition-colors"
              >
                <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                <span className="text-sm sm:text-base text-gray-700">Help & Support</span>
              </button>

              {/* Divider */}
              <div className="border-t border-gray-200 my-1 sm:my-2"></div>

              {/* Sign Out */}
              <button
                onClick={handleSignOut}
                className="w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-3 py-2 sm:py-2 text-left hover:bg-red-50 rounded-lg transition-colors text-red-600"
              >
                <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">Sign Out</span>
              </button>
            </div>
          </div>
        )}

        {/* Desktop Navigation - Hidden on mobile */}
        <div className="hidden md:block border-t border-gray-200">
          <div className="px-4 py-2">
            <div className="flex items-center space-x-2 lg:space-x-4 overflow-x-auto">
              <button
                onClick={() => navigateTo('/dashboard')}
                className="flex items-center space-x-1 lg:space-x-2 px-2 lg:px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap"
              >
                <Home className="w-4 h-4" />
                <span className="text-xs lg:text-sm">Dashboard</span>
              </button>

              <button
                onClick={() => navigateTo('/meals')}
                className="flex items-center space-x-1 lg:space-x-2 px-2 lg:px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap"
              >
                <Utensils className="w-4 h-4" />
                <span className="text-xs lg:text-sm">Meals</span>
              </button>

              <button
                onClick={() => navigateTo('/workouts')}
                className="flex items-center space-x-1 lg:space-x-2 px-2 lg:px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap"
              >
                <Dumbbell className="w-4 h-4" />
                <span className="text-xs lg:text-sm">Workouts</span>
              </button>

              <button
                onClick={() => navigateTo('/analytics')}
                className="flex items-center space-x-1 lg:space-x-2 px-2 lg:px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap"
              >
                <BarChart3 className="w-4 h-4" />
                <span className="text-xs lg:text-sm">Analytics</span>
              </button>

              <button
                onClick={() => navigateTo('/profile')}
                className="flex items-center space-x-1 lg:space-x-2 px-2 lg:px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap"
              >
                <UserCircle className="w-4 h-4" />
                <span className="text-xs lg:text-sm">Profile</span>
              </button>

              <button
                onClick={() => navigateTo('/settings')}
                className="flex items-center space-x-1 lg:space-x-2 px-2 lg:px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap"
              >
                <Settings className="w-4 h-4" />
                <span className="text-xs lg:text-sm">Settings</span>
              </button>

              <div className="flex-shrink-0"></div>

              <button
                onClick={() => navigateTo('/help')}
                className="flex items-center space-x-1 lg:space-x-2 px-2 lg:px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap"
              >
                <HelpCircle className="w-4 h-4" />
                <span className="text-xs lg:text-sm">Help</span>
              </button>

              <button
                onClick={handleSignOut}
                className="flex items-center space-x-1 lg:space-x-2 px-2 lg:px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors whitespace-nowrap"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-xs lg:text-sm">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
