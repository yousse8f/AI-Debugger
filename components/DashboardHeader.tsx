import { User } from '@/types';
import { Calendar, Sparkles, TrendingUp } from 'lucide-react';

interface DashboardHeaderProps {
  user: User | null;
  remainingCalories: number;
  dailyTarget: number;
}

export default function DashboardHeader({ user, remainingCalories, dailyTarget }: DashboardHeaderProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getMotivationalMessage = () => {
    const percentage = ((dailyTarget - remainingCalories) / dailyTarget) * 100;
    
    if (remainingCalories < 0) {
      return "🎯 You've reached your daily goal! Great job!";
    } else if (percentage < 25) {
      return "🚀 Great start! Keep the momentum going!";
    } else if (percentage < 75) {
      return "💪 You're making good progress!";
    } else if (percentage < 100) {
      return "🔥 Almost there! You've got this!";
    } else {
      return "⚡ Perfect day! You're crushing your goals!";
    }
  };

  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-6 rounded-2xl mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">
            {getGreeting()}, {user?.email?.split('@')[0] || 'User'}! 👋
          </h1>
          <div className="flex items-center text-primary-100 text-sm">
            <Calendar className="w-4 h-4 mr-1" />
            {today}
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl mb-1">
            {remainingCalories > 0 ? Math.round(remainingCalories) : 0}
          </div>
          <div className="text-primary-100 text-sm">calories remaining</div>
        </div>
      </div>
      
      <div className="bg-white/10 backdrop-blur rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <p className="text-primary-100 font-medium">
            {getMotivationalMessage()}
          </p>
        </div>
      </div>
    </div>
  );
}
