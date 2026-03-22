'use client';

import { useState, useEffect } from 'react';
import { Wifi, WifiOff, RefreshCw } from 'lucide-react';

export default function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true);
  const [showOfflineMessage, setShowOfflineMessage] = useState(false);

  useEffect(() => {
    // Initial state
    setIsOnline(navigator.onLine);

    const handleOnline = () => {
      setIsOnline(true);
      setShowOfflineMessage(false);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowOfflineMessage(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleRefresh = () => {
    window.location.reload();
  };

  if (isOnline && !showOfflineMessage) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className={`${
        isOnline ? 'bg-green-500' : 'bg-orange-500'
      } text-white px-4 py-3 flex items-center justify-between animate-in slide-in-from-top duration-300`}>
        <div className="flex items-center">
          {isOnline ? (
            <Wifi className="w-5 h-5 mr-2" />
          ) : (
            <WifiOff className="w-5 h-5 mr-2" />
          )}
          <span className="text-sm font-medium">
            {isOnline ? 'Back online' : 'You\'re offline'}
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          <span className="text-xs opacity-90">
            {isOnline ? 'All features available' : 'Limited functionality available'}
          </span>
          
          {!isOnline && (
            <button
              onClick={handleRefresh}
              className="flex items-center text-xs bg-white/20 px-2 py-1 rounded hover:bg-white/30 transition-colors"
            >
              <RefreshCw className="w-3 h-3 mr-1" />
              Refresh
            </button>
          )}
        </div>
      </div>
      
      {/* Add padding to body to account for fixed header */}
      {!isOnline && (
        <div className="h-12" />
      )}
    </div>
  );
}
