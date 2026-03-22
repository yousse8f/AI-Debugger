import { User } from '@/types';
import { User as UserIcon, TrendingUp } from 'lucide-react';

interface ProfileHeaderProps {
  user: User | null;
}

export default function ProfileHeader({ user }: ProfileHeaderProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getGoalEmoji = (goal?: string) => {
    switch (goal) {
      case 'lose': return '🎯';
      case 'gain': return '💪';
      case 'maintain': return '⚖️';
      default: return '🏃';
    }
  };

  return (
    <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-6 rounded-2xl mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <UserIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">
              {user?.email?.split('@')[0] || 'User'} {getGoalEmoji(user?.goal)}
            </h1>
            <p className="text-primary-100">
              {getGreeting()}! Welcome back to your fitness profile
            </p>
          </div>
        </div>
        <TrendingUp className="w-6 h-6 text-primary-200" />
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="bg-white/10 rounded-lg p-3">
          <div className="text-primary-200 text-xs mb-1">Current Goal</div>
          <div className="font-semibold capitalize">
            {user?.goal || 'Not set'}
          </div>
        </div>
        <div className="bg-white/10 rounded-lg p-3">
          <div className="text-primary-200 text-xs mb-1">Activity Level</div>
          <div className="font-semibold capitalize">
            {user?.activity_level?.replace('_', ' ') || 'Not set'}
          </div>
        </div>
      </div>
    </div>
  );
}
